import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Save, Plus, Trash2, Settings, Sparkles } from 'lucide-react';
import { saveExperiment, getExperiments } from '../utils/dataStore';

export default function CreateExperiment() {
  const navigate = useNavigate();
  const location = useLocation();
  const [experiments, setExperiments] = useState(getExperiments());
  
  const prefill = location.state?.prefill || null;
  const [formData, setFormData] = useState(prefill || {
    title: '',
    subject: '',
    description: '',
    inputs: [{ name: '', label: '', min: 0, max: 100, step: 1, default: 50 }],
    formula: '',
    yLabel: '',
    xLabel: '',
    explanationRules: [{ condition: '', text: '' }],
    vivaQuestions: [{ q: '', a: '' }],
    isAIGenerated: false
  });

  const handleAddInput = () => {
    setFormData({ ...formData, inputs: [...formData.inputs, { name: '', label: '', min: 0, max: 100, step: 1, default: 50 }] });
  };

  const handleAddRule = () => {
    setFormData({ ...formData, explanationRules: [...formData.explanationRules, { condition: '', text: '' }] });
  };

  const handleAddQuestion = () => {
    setFormData({ ...formData, vivaQuestions: [...formData.vivaQuestions, { q: '', a: '' }] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newExp = {
      ...formData,
      id: formData.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now()
    };
    saveExperiment(newExp);
    setExperiments(getExperiments());
    alert("Experiment Saved Successfully! You can now find it in the Labs page.");
    navigate('/labs');
  };

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div className="header" style={{ marginBottom: '3rem' }}>
        <div>
          <h2 style={{ margin: 0, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Settings color="#818cf8" />
            Create Experiment
          </h2>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Build a custom interactive lab environment.</p>
        </div>
      </div>

      {prefill && (
        <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid #10b981', padding: '1rem', borderRadius: '0.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Sparkles color="#10b981" />
          <div style={{ color: '#10b981' }}>
            <strong>AI Auto-Generated!</strong> Please review and edit the extracted details below before publishing.
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        <div className="glass-card panel" style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input className="viva-input" placeholder="Title" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} style={{ margin: 0 }} />
              <input className="viva-input" placeholder="Subject" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} style={{ margin: 0 }} />
            </div>
            
            <textarea className="viva-input" placeholder="Description" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{ margin: 0 }} />
            
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginTop: '1rem' }}>
              <h4 style={{ marginBottom: '1rem', color: '#06b6d4' }}>Inputs</h4>
              {formData.inputs.map((inp, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
                  <input className="viva-input" placeholder="Var Name (e.g. voltage)" value={inp.name} onChange={e => {
                    const newInputs = [...formData.inputs]; newInputs[idx].name = e.target.value; setFormData({...formData, inputs: newInputs});
                  }} style={{ margin: 0 }} />
                  <input className="viva-input" placeholder="Label Display" value={inp.label} onChange={e => {
                    const newInputs = [...formData.inputs]; newInputs[idx].label = e.target.value; setFormData({...formData, inputs: newInputs});
                  }} style={{ margin: 0 }} />
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input className="viva-input" type="number" placeholder="Min" value={inp.min} onChange={e => {
                      const newInputs = [...formData.inputs]; newInputs[idx].min = parseFloat(e.target.value); setFormData({...formData, inputs: newInputs});
                    }} style={{ margin: 0 }} />
                    <input className="viva-input" type="number" placeholder="Max" value={inp.max} onChange={e => {
                      const newInputs = [...formData.inputs]; newInputs[idx].max = parseFloat(e.target.value); setFormData({...formData, inputs: newInputs});
                    }} style={{ margin: 0 }} />
                  </div>
                </div>
              ))}
              <button type="button" className="btn btn-outline" onClick={handleAddInput}><Plus size={16}/> Add Input</button>
            </div>

            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginTop: '1rem' }}>
              <h4 style={{ marginBottom: '1rem', color: '#10b981' }}>Simulation Logic</h4>
              <input className="viva-input" placeholder="Formula Logic (e.g. input1 + input2)" required value={formData.formula} onChange={e => setFormData({...formData, formula: e.target.value})} style={{ margin: 0, marginBottom: '1rem' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <input className="viva-input" placeholder="X-Axis Label (e.g. Input)" required value={formData.xLabel} onChange={e => setFormData({...formData, xLabel: e.target.value})} style={{ margin: 0 }} />
                <input className="viva-input" placeholder="Y-Axis Label (e.g. Output)" required value={formData.yLabel} onChange={e => setFormData({...formData, yLabel: e.target.value})} style={{ margin: 0 }} />
              </div>
            </div>

            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginTop: '1rem' }}>
              <h4 style={{ marginBottom: '1rem', color: '#f59e0b' }}>Explanation Rules</h4>
              {formData.explanationRules.map((rule, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                  <input className="viva-input" placeholder="Condition (e.g. voltage > 5)" value={rule.condition} onChange={e => {
                    const newRules = [...formData.explanationRules]; newRules[idx].condition = e.target.value; setFormData({...formData, explanationRules: newRules});
                  }} style={{ margin: 0 }} />
                  <textarea className="viva-input" placeholder="Explanation Text" value={rule.text} onChange={e => {
                    const newRules = [...formData.explanationRules]; newRules[idx].text = e.target.value; setFormData({...formData, explanationRules: newRules});
                  }} style={{ margin: 0 }} />
                </div>
              ))}
              <button type="button" className="btn btn-outline" onClick={handleAddRule}><Plus size={16}/> Add Rule</button>
            </div>

            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginTop: '1rem' }}>
              <h4 style={{ marginBottom: '1rem', color: '#8b5cf6' }}>Viva Questions</h4>
              {formData.vivaQuestions.map((vq, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                  <input className="viva-input" placeholder="Question" value={vq.q} onChange={e => {
                    const newQ = [...formData.vivaQuestions]; newQ[idx].q = e.target.value; setFormData({...formData, vivaQuestions: newQ});
                  }} style={{ margin: 0 }} />
                  <input className="viva-input" placeholder="Answer" value={vq.a} onChange={e => {
                    const newQ = [...formData.vivaQuestions]; newQ[idx].a = e.target.value; setFormData({...formData, vivaQuestions: newQ});
                  }} style={{ margin: 0 }} />
                </div>
              ))}
              <button type="button" className="btn btn-outline" onClick={handleAddQuestion}><Plus size={16}/> Add Question</button>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '2rem', padding: '1rem' }}><Save size={18}/> Publish Experiment</button>
          </form>
        </div>

        <div className="glass-card panel" style={{ maxWidth: '800px', margin: '0 auto', width: '100%', marginTop: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem', color: '#f8fafc' }}>Manage Existing Experiments</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {experiments.map(exp => (
              <div key={exp.id} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ margin: 0, color: '#06b6d4', fontSize: '1.2rem', marginBottom: '0.25rem' }}>{exp.title}</h4>
                  <p style={{ color: '#94a3b8', margin: 0 }}>{exp.subject}</p>
                </div>
                <button className="btn btn-outline" style={{ color: '#ef4444', borderColor: '#ef4444' }} onClick={() => {
                  const filtered = experiments.filter(e => e.id !== exp.id);
                  localStorage.setItem('labs_experiments', JSON.stringify(filtered));
                  setExperiments(filtered);
                }}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
