import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Sliders, Activity, BookOpen, ArrowLeft, CheckCircle2, XCircle, BrainCircuit, Mic, Volume2, Sparkles, PlayCircle, StopCircle } from 'lucide-react';
import { getExperiments, saveAnalyticsSession } from '../utils/dataStore';

export default function Lab() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [experiment, setExperiment] = useState(null);
  const [inputs, setInputs] = useState({});
  const [output, setOutput] = useState(0);
  const [graphData, setGraphData] = useState([]);
  
  const [predictionMade, setPredictionMade] = useState(false);
  const [predictionFeedback, setPredictionFeedback] = useState(null);
  
  const [vivaMode, setVivaMode] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [vivaInput, setVivaInput] = useState('');
  const [vivaFeedback, setVivaFeedback] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  
  const [explanationMode, setExplanationMode] = useState('standard'); // standard, story, exam, summary
  const [aiExplanationText, setAiExplanationText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isDemonstrating, setIsDemonstrating] = useState(false);
  const demoIntervalRef = useRef(null);

  // Analytics refs
  const timeSpentRef = useRef(0);
  const timerRef = useRef(null);
  const sessionStatsRef = useRef({ predictions: { correct: 0, incorrect: 0 }, vivaGrades: [] });

  useEffect(() => {
    const exps = getExperiments();
    const found = exps.find(e => e.id === id) || exps[0];
    setExperiment(found);
    
    const initialInputs = {};
    found.inputs.forEach(i => initialInputs[i.name] = i.default);
    setInputs(initialInputs);

    // Timer for analytics
    timerRef.current = setInterval(() => {
      timeSpentRef.current += 1;
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
      clearInterval(demoIntervalRef.current);
      // Save analytics on unmount
      saveAnalyticsSession({
        experimentId: found.title,
        timeSpent: timeSpentRef.current,
        predictions: sessionStatsRef.current.predictions,
        vivaGrades: sessionStatsRef.current.vivaGrades
      });
      window.speechSynthesis.cancel();
    };
  }, [id]);

  useEffect(() => {
    if (!experiment) return;
    
    try {
      // Evaluate formula
      // Create a function taking input keys as args
      const args = Object.keys(inputs);
      const vals = Object.values(inputs);
      const fn = new Function(...args, `return ${experiment.formula}`);
      const out = fn(...vals);
      setOutput(out.toFixed(2));

      // Build graph data using the first input as X-axis
      if (experiment.inputs.length > 0) {
        const xInput = experiment.inputs[0];
        const data = [];
        for (let v = xInput.min; v <= xInput.max; v += ((xInput.max - xInput.min) / 50)) {
          const tempVals = [...vals];
          tempVals[0] = v; // Vary first input
          const tempOut = fn(...tempVals);
          data.push({
            [xInput.name]: parseFloat(v.toFixed(1)),
            output: parseFloat(tempOut.toFixed(2))
          });
        }
        setGraphData(data);
      }
    } catch (e) {
      console.error("Formula error:", e);
    }
  }, [inputs, experiment]);

  const handlePredict = (answer) => {
    // Basic prediction check: 'Yes' usually means something happens
    if (answer === 'Yes') {
      setPredictionFeedback({ correct: true, msg: "Good prediction!" });
      sessionStatsRef.current.predictions.correct++;
    } else {
      setPredictionFeedback({ correct: false, msg: "Think again about the threshold." });
      sessionStatsRef.current.predictions.incorrect++;
    }
    setTimeout(() => {
      setPredictionMade(true);
    }, 2000);
  };

  const getExplanationText = () => {
    if (!experiment) return "";
    for (let rule of experiment.explanationRules) {
      try {
        const args = Object.keys(inputs);
        const vals = Object.values(inputs);
        const fn = new Function(...args, `return ${rule.condition}`);
        if (fn(...vals)) return rule.text;
      } catch (e) { console.error("Rule error:", e); }
    }
    return "Observe the output changes based on inputs.";
  };

  const currentExplanation = getExplanationText();

  const handleAIExplanation = (mode) => {
    setExplanationMode(mode);
    setAiExplanationText('Analyzing context and generating response...');
    // Mocking an AI call based on mode
    setTimeout(() => {
      const xVal = Object.values(inputs)[0];
      if (mode === 'story') {
        setAiExplanationText(`Imagine a gate that only opens after a certain push. Right now, the push is ${xVal}. The gatekeeper decides whether to let the flow pass. In this state, ${currentExplanation.toLowerCase()}`);
      } else if (mode === 'exam') {
        setAiExplanationText(`From a theoretical standpoint: Given the input variable is ${xVal}, the system exhibits the following characteristic: ${currentExplanation}. This demonstrates the nonlinear (or linear) properties as governed by the underlying formula.`);
      } else if (mode === 'summary') {
        setAiExplanationText(`TL;DR: Input is ${xVal}. ${currentExplanation}`);
      }
    }, 1500);
  };

  const toggleDemonstration = () => {
    if (isDemonstrating) {
      clearInterval(demoIntervalRef.current);
      setIsDemonstrating(false);
    } else {
      setIsDemonstrating(true);
      if (experiment.inputs.length === 0) return;
      
      const mainInput = experiment.inputs[0];
      let currentVal = mainInput.min;
      
      demoIntervalRef.current = setInterval(() => {
        currentVal += ((mainInput.max - mainInput.min) / 20); // 20 steps
        if (currentVal > mainInput.max) {
          clearInterval(demoIntervalRef.current);
          setIsDemonstrating(false);
          currentVal = mainInput.max;
        }
        setInputs(prev => ({ ...prev, [mainInput.name]: parseFloat(currentVal.toFixed(2)) }));
      }, 500);
    }
  };

  const playAudio = (text) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const startVoiceViva = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    
    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setVivaInput(transcript);
    };
    recognition.onerror = (event) => {
      console.error(event.error);
      setIsRecording(false);
    };
    recognition.onend = () => setIsRecording(false);
    
    recognition.start();
  };

  const handleVivaSubmit = () => {
    if (!vivaInput.trim()) return;
    
    const ans = vivaInput.toLowerCase();
    let grade = "Revise concept";
    if (ans.length > 20) grade = "Good";
    else if (ans.length > 10) grade = "Improve";
    
    setVivaFeedback(grade);
    sessionStatsRef.current.vivaGrades.push(grade);
  };

  const nextViva = () => {
    if (currentQuestionIdx < experiment.vivaQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setVivaInput('');
      setVivaFeedback(null);
    } else {
      setVivaMode(false);
      setCurrentQuestionIdx(0);
      setVivaInput('');
      setVivaFeedback(null);
    }
  };

  if (!experiment) return <div style={{ color: 'white', padding: '2rem' }}>Loading...</div>;

  const xInputName = experiment.inputs.length > 0 ? experiment.inputs[0].name : '';

  return (
    <div className="container" style={{ padding: '1rem 2rem' }}>
      <div className="header">
        <button className="btn btn-outline" onClick={() => navigate('/labs')} style={{ padding: '0.5rem 1rem' }}>
          <ArrowLeft size={18} /> Back to Labs
        </button>
        <h2 style={{ margin: 0, color: '#f8fafc' }}>{experiment.title}</h2>
        <div style={{ width: '135px' }}></div>
      </div>

      <div className="lab-layout animate-fade-in">
        
        {/* LEFT PANEL */}
        <div className="glass-card panel">
          <div className="panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Sliders size={24} color="#06b6d4" />
              Inputs
            </div>
            <button 
              className={`btn ${isDemonstrating ? 'btn-outline' : 'btn-primary'}`} 
              onClick={toggleDemonstration}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: isDemonstrating ? 'transparent' : '#06b6d4', borderColor: '#06b6d4', color: isDemonstrating ? '#06b6d4' : '#1e293b' }}
            >
              {isDemonstrating ? <StopCircle size={16} /> : <PlayCircle size={16} />}
              {isDemonstrating ? 'Stop Demo' : 'Demonstrate'}
            </button>
          </div>
          <div className="panel-content">
            {experiment.inputs.map((inp) => (
              <div className="input-group" key={inp.name}>
                <div className="input-label">
                  <span style={{ textTransform: 'capitalize' }}>{inp.label}</span>
                  <span>{inputs[inp.name]}</span>
                </div>
                <input 
                  type="range" 
                  min={inp.min} max={inp.max} step={inp.step} 
                  value={inputs[inp.name]} 
                  onChange={(e) => setInputs({...inputs, [inp.name]: parseFloat(e.target.value)})}
                />
              </div>
            ))}

            <div style={{ marginTop: 'auto' }}>
              <div className="input-label" style={{ marginBottom: '0.5rem' }}>{experiment.yLabel}</div>
              <div className="value-display">
                {output}
              </div>
            </div>
          </div>
        </div>

        {/* CENTER PANEL */}
        <div className="glass-card panel" style={{ padding: '1.5rem' }}>
          <div className="panel-header">
            <Activity size={24} color="#10b981" />
            Output Graph
          </div>
          
          <div className="graph-container">
            {!predictionMade ? (
              <div className="prediction-overlay">
                <BrainCircuit size={48} color="#818cf8" style={{ marginBottom: '1rem' }} />
                <h3 style={{ marginBottom: '1.5rem' }}>Predict Output</h3>
                <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
                  What do you think will happen to the output?
                </p>
                
                {!predictionFeedback ? (
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-primary" onClick={() => handlePredict('Yes')}>It will increase</button>
                    <button className="btn btn-outline" onClick={() => handlePredict('No')}>It will stay 0</button>
                  </div>
                ) : (
                  <div style={{ 
                    display: 'flex', alignItems: 'center', gap: '0.5rem', 
                    color: predictionFeedback.correct ? '#10b981' : '#ef4444',
                    fontSize: '1.1rem', fontWeight: '500'
                  }}>
                    {predictionFeedback.correct ? <CheckCircle2 /> : <XCircle />}
                    {predictionFeedback.msg}
                  </div>
                )}
              </div>
            ) : null}

            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={graphData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  dataKey={xInputName} 
                  stroke="#94a3b8" 
                  label={{ value: experiment.xLabel, position: 'insideBottom', offset: -10, fill: '#94a3b8' }} 
                />
                <YAxis 
                  stroke="#94a3b8" 
                  label={{ value: experiment.yLabel, angle: -90, position: 'insideLeft', fill: '#94a3b8' }} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#06b6d4' }}
                />
                <ReferenceLine x={inputs[xInputName]} stroke="#f59e0b" strokeDasharray="3 3" />
                <Line 
                  type="monotone" 
                  dataKey="output" 
                  stroke="#06b6d4" 
                  strokeWidth={3} 
                  dot={false}
                  activeDot={{ r: 8, fill: '#06b6d4', stroke: '#1e293b', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="glass-card panel">
          <div className="panel-header">
            <BookOpen size={24} color="#8b5cf6" />
            Explanation
          </div>
          <div className="panel-content" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button className={`btn ${explanationMode === 'standard' ? 'btn-primary' : 'btn-outline'}`} 
                onClick={() => setExplanationMode('standard')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                Standard
              </button>
              <button className={`btn ${explanationMode === 'story' ? 'btn-primary' : 'btn-outline'}`} 
                onClick={() => handleAIExplanation('story')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: explanationMode === 'story' ? '#8b5cf6' : '', borderColor: '#8b5cf6' }}>
                <Sparkles size={14} style={{ marginRight: '4px' }}/> Story
              </button>
              <button className={`btn ${explanationMode === 'exam' ? 'btn-primary' : 'btn-outline'}`} 
                onClick={() => handleAIExplanation('exam')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: explanationMode === 'exam' ? '#f59e0b' : '', borderColor: '#f59e0b' }}>
                Exam
              </button>
              <button className={`btn ${explanationMode === 'summary' ? 'btn-primary' : 'btn-outline'}`} 
                onClick={() => handleAIExplanation('summary')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: explanationMode === 'summary' ? '#10b981' : '', borderColor: '#10b981' }}>
                Summary
              </button>
            </div>

            <div className="explanation-box animate-fade-in" style={{ minHeight: '100px' }}>
              {explanationMode === 'standard' && currentExplanation}
              {explanationMode !== 'standard' && aiExplanationText}
            </div>

            <button className="btn btn-outline" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }} 
              onClick={() => playAudio(explanationMode === 'standard' ? currentExplanation : aiExplanationText)}>
              <Volume2 size={18} color={isSpeaking ? '#10b981' : 'currentColor'} /> 
              {isSpeaking ? 'Playing...' : 'Play Audio'}
            </button>

            {!vivaMode ? (
              <div style={{ marginTop: 'auto', textAlign: 'center' }}>
                <button className="btn btn-primary" style={{ width: '100%', background: '#f59e0b', color: '#1e293b' }} onClick={() => setVivaMode(true)}>
                  Start Viva Voice
                </button>
              </div>
            ) : (
              <div className="viva-box animate-fade-in" style={{ marginTop: 'auto' }}>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
                  Question {currentQuestionIdx + 1} of {experiment.vivaQuestions.length}
                </div>
                <div style={{ fontWeight: '500', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                  {experiment.vivaQuestions[currentQuestionIdx].q}
                  <button onClick={() => playAudio(experiment.vivaQuestions[currentQuestionIdx].q)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#06b6d4' }}>
                    <Volume2 size={16} />
                  </button>
                </div>
                
                {!vivaFeedback ? (
                  <>
                    <div style={{ position: 'relative' }}>
                      <textarea 
                        className="viva-input" 
                        rows="3" 
                        placeholder="Type or use microphone..."
                        value={vivaInput}
                        onChange={(e) => setVivaInput(e.target.value)}
                        style={{ paddingRight: '40px' }}
                      ></textarea>
                      <button 
                        onClick={startVoiceViva}
                        style={{ 
                          position: 'absolute', right: '10px', top: '10px', 
                          background: isRecording ? '#ef4444' : 'rgba(255,255,255,0.1)', 
                          border: 'none', borderRadius: '50%', padding: '0.5rem', cursor: 'pointer', color: 'white' 
                        }}
                      >
                        <Mic size={16} />
                      </button>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} onClick={handleVivaSubmit}>
                      Submit Answer
                    </button>
                  </>
                ) : (
                  <div className="animate-fade-in">
                    <div style={{ 
                      padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem',
                      background: vivaFeedback === 'Good' ? 'rgba(16, 185, 129, 0.2)' : 
                                  vivaFeedback === 'Improve' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: vivaFeedback === 'Good' ? '#10b981' : 
                             vivaFeedback === 'Improve' ? '#f59e0b' : '#ef4444'
                    }}>
                      <strong>Feedback: </strong> {vivaFeedback}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '1rem' }}>
                      <strong>Reference Answer: </strong> {experiment.vivaQuestions[currentQuestionIdx].a}
                    </div>
                    <button className="btn btn-outline" style={{ width: '100%', padding: '0.5rem' }} onClick={nextViva}>
                      {currentQuestionIdx < experiment.vivaQuestions.length - 1 ? 'Next Question' : 'Finish Viva'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
