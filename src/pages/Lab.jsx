import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Sliders, Activity, BookOpen, ArrowLeft, CheckCircle2, XCircle, BrainCircuit } from 'lucide-react';

const VIVA_QUESTIONS = [
  { q: "What is threshold voltage?", a: "The minimum forward voltage required for a diode to conduct significant current." },
  { q: "Why does diode not conduct in reverse bias?", a: "Because the depletion region widens, preventing charge carrier flow." },
  { q: "What happens after 0.7V?", a: "The potential barrier is overcome, and forward current increases exponentially." }
];

export default function Lab() {
  const navigate = useNavigate();
  const [voltage, setVoltage] = useState(0);
  const [resistance, setResistance] = useState(500);
  const [current, setCurrent] = useState(0);
  
  const [predictionMade, setPredictionMade] = useState(false);
  const [predictionFeedback, setPredictionFeedback] = useState(null);
  
  const [vivaMode, setVivaMode] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [vivaInput, setVivaInput] = useState('');
  const [vivaFeedback, setVivaFeedback] = useState(null);

  // Generate graph data dynamically
  const [graphData, setGraphData] = useState([]);

  useEffect(() => {
    // Current for the specific slider inputs
    const i = voltage >= 0.7 ? ((voltage - 0.7) / resistance) * 1000 : 0; // mA
    setCurrent(i.toFixed(2));

    // Generate full curve data for the graph (0 to 10V)
    const data = [];
    for (let v = 0; v <= 10; v += 0.1) {
      let iv = v >= 0.7 ? ((v - 0.7) / resistance) * 1000 : 0;
      data.push({
        voltage: parseFloat(v.toFixed(1)),
        current: parseFloat(iv.toFixed(2))
      });
    }
    setGraphData(data);
  }, [voltage, resistance]);

  const handlePredict = (answer) => {
    if (answer === 'Yes') {
      setPredictionFeedback({ correct: true, msg: "Correct! Diode conducts after threshold voltage (~0.7V)." });
    } else {
      setPredictionFeedback({ correct: false, msg: "Not quite. Current starts increasing rapidly after ~0.7V." });
    }
    setTimeout(() => {
      setPredictionMade(true);
    }, 2000);
  };

  const handleVivaSubmit = () => {
    if (!vivaInput.trim()) return;
    
    // Simple mock grading logic based on length/keywords
    const ans = vivaInput.toLowerCase();
    let grade = "Revise concept";
    if (ans.length > 10) grade = "Improve";
    if (ans.includes('voltage') || ans.includes('current') || ans.includes('barrier') || ans.includes('depletion')) grade = "Good";
    
    setVivaFeedback(grade);
  };

  const nextViva = () => {
    if (currentQuestionIdx < VIVA_QUESTIONS.length - 1) {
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

  return (
    <div className="container" style={{ padding: '1rem 2rem' }}>
      <div className="header">
        <button className="btn btn-outline" onClick={() => navigate('/')} style={{ padding: '0.5rem 1rem' }}>
          <ArrowLeft size={18} /> Back
        </button>
        <h2 style={{ margin: 0, color: '#f8fafc' }}>Diode Characteristics</h2>
        <div style={{ width: '85px' }}></div> {/* Spacer for centering */}
      </div>

      <div className="lab-layout animate-fade-in">
        
        {/* LEFT PANEL */}
        <div className="glass-card panel">
          <div className="panel-header">
            <Sliders size={24} color="#06b6d4" />
            Inputs
          </div>
          <div className="panel-content">
            <div className="input-group">
              <div className="input-label">
                <span>Voltage (V)</span>
                <span>{voltage} V</span>
              </div>
              <input 
                type="range" 
                min="0" max="10" step="0.1" 
                value={voltage} 
                onChange={(e) => setVoltage(parseFloat(e.target.value))}
              />
            </div>

            <div className="input-group">
              <div className="input-label">
                <span>Resistance (Ω)</span>
                <span>{resistance} Ω</span>
              </div>
              <input 
                type="range" 
                min="100" max="1000" step="10" 
                value={resistance} 
                onChange={(e) => setResistance(parseInt(e.target.value))}
              />
            </div>

            <div style={{ marginTop: 'auto' }}>
              <div className="input-label" style={{ marginBottom: '0.5rem' }}>Current (mA)</div>
              <div className="value-display">
                {current} mA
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
                  Will current increase sharply after a certain voltage?
                </p>
                
                {!predictionFeedback ? (
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-primary" onClick={() => handlePredict('Yes')}>Yes</button>
                    <button className="btn btn-outline" onClick={() => handlePredict('No')}>No</button>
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
                  dataKey="voltage" 
                  stroke="#94a3b8" 
                  label={{ value: 'Voltage (V)', position: 'insideBottom', offset: -10, fill: '#94a3b8' }} 
                />
                <YAxis 
                  stroke="#94a3b8" 
                  label={{ value: 'Current (mA)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#06b6d4' }}
                />
                <ReferenceLine x={voltage} stroke="#f59e0b" strokeDasharray="3 3" />
                <Line 
                  type="monotone" 
                  dataKey="current" 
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
          <div className="panel-content">
            <div className="explanation-box animate-fade-in" key={voltage >= 0.7 ? 'on' : 'off'}>
              {voltage < 0.7 ? (
                <>
                  <strong style={{ display: 'block', marginBottom: '0.5rem', color: '#ef4444' }}>Diode is OFF</strong>
                  Threshold voltage (~0.7V for Silicon) is not reached. The depletion region acts as an insulator, preventing current flow.
                </>
              ) : (
                <>
                  <strong style={{ display: 'block', marginBottom: '0.5rem', color: '#10b981' }}>Diode is ON</strong>
                  Current increases rapidly. The applied voltage has overcome the potential barrier of the depletion region, allowing charge carriers to flow freely.
                </>
              )}
            </div>

            {!vivaMode ? (
              <div style={{ marginTop: 'auto', textAlign: 'center' }}>
                <button className="btn btn-primary" style={{ width: '100%', background: '#8b5cf6' }} onClick={() => setVivaMode(true)}>
                  Start Viva
                </button>
              </div>
            ) : (
              <div className="viva-box animate-fade-in">
                <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
                  Question {currentQuestionIdx + 1} of {VIVA_QUESTIONS.length}
                </div>
                <div style={{ fontWeight: '500', marginBottom: '1rem' }}>
                  {VIVA_QUESTIONS[currentQuestionIdx].q}
                </div>
                
                {!vivaFeedback ? (
                  <>
                    <textarea 
                      className="viva-input" 
                      rows="3" 
                      placeholder="Type your answer here..."
                      value={vivaInput}
                      onChange={(e) => setVivaInput(e.target.value)}
                    ></textarea>
                    <button className="btn btn-primary" style={{ width: '100%', padding: '0.5rem' }} onClick={handleVivaSubmit}>
                      Submit Answer
                    </button>
                  </>
                ) : (
                  <div className="animate-fade-in">
                    <div style={{ 
                      padding: '0.75rem', 
                      borderRadius: '0.5rem', 
                      marginBottom: '1rem',
                      background: vivaFeedback === 'Good' ? 'rgba(16, 185, 129, 0.2)' : 
                                  vivaFeedback === 'Improve' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: vivaFeedback === 'Good' ? '#10b981' : 
                             vivaFeedback === 'Improve' ? '#f59e0b' : '#ef4444'
                    }}>
                      <strong>Feedback: </strong> {vivaFeedback}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '1rem' }}>
                      <strong>Reference Answer: </strong> {VIVA_QUESTIONS[currentQuestionIdx].a}
                    </div>
                    <button className="btn btn-outline" style={{ width: '100%', padding: '0.5rem' }} onClick={nextViva}>
                      {currentQuestionIdx < VIVA_QUESTIONS.length - 1 ? 'Next Question' : 'Finish Viva'}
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
