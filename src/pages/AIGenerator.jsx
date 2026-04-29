import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Link as LinkIcon, FileText, Sparkles, ArrowRight, Loader2 } from 'lucide-react';

export default function AIGenerator() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [statusText, setStatusText] = useState('');

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!url && !file) {
      alert('Please provide a URL or upload a file.');
      return;
    }

    setIsAnalyzing(true);
    setStatusText('Extracting text from document...');

    // Mock AI Analysis Flow
    setTimeout(() => {
      setStatusText('Analyzing content with AI...');
      
      setTimeout(() => {
        setStatusText('Generating experiment logic...');
        
        setTimeout(() => {
          setIsAnalyzing(false);
          
          // Mock Generated Data
          const aiGeneratedData = {
            title: 'Ohm\'s Law Analysis (AI)',
            subject: 'Basic Physics',
            description: 'This experiment verifies Ohm\'s Law by studying the relationship between voltage, current, and resistance in a simple circuit.',
            inputs: [
              { name: 'voltage', label: 'Voltage (V)', min: 0, max: 20, step: 0.5, default: 5 },
              { name: 'resistance', label: 'Resistance (Ω)', min: 10, max: 100, step: 5, default: 20 }
            ],
            formula: 'voltage / resistance', // Current = V/R
            xLabel: 'Voltage (V)',
            yLabel: 'Current (A)',
            explanationRules: [
              { condition: 'voltage === 0', text: 'When voltage is zero, no current flows through the circuit.' },
              { condition: 'voltage > 0', text: 'As voltage increases, the current increases proportionally, assuming resistance is constant. This is Ohm\'s Law (I = V/R).' }
            ],
            vivaQuestions: [
              { q: 'What is Ohm\'s Law?', a: 'Ohm\'s Law states that the current through a conductor is proportional to the voltage across it.' },
              { q: 'What happens to current if resistance doubles?', a: 'The current is halved if the voltage remains constant.' }
            ],
            isAIGenerated: true
          };

          // Navigate to create page with prefilled data
          navigate('/create', { state: { prefill: aiGeneratedData } });

        }, 2000);
      }, 2000);
    }, 1500);
  };

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div className="header" style={{ marginBottom: '3rem' }}>
        <div>
          <h2 style={{ margin: 0, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Sparkles color="#10b981" />
            AI Document Analyzer
          </h2>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Upload a lab manual (PDF/DOC) or paste a link to auto-generate an interactive experiment.</p>
        </div>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {!isAnalyzing ? (
          <form onSubmit={handleGenerate} className="glass-card panel" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            <div>
              <h3 style={{ color: '#f8fafc', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <LinkIcon size={18} color="#06b6d4" /> Paste Link
              </h3>
              <input 
                className="viva-input" 
                style={{ margin: 0 }} 
                placeholder="https://example.com/lab-manual.pdf" 
                value={url}
                onChange={(e) => { setUrl(e.target.value); setFile(null); }}
              />
            </div>

            <div style={{ textAlign: 'center', color: '#94a3b8' }}>OR</div>

            <div>
              <h3 style={{ color: '#f8fafc', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Upload size={18} color="#8b5cf6" /> Upload File
              </h3>
              <div style={{ 
                border: '2px dashed var(--border)', 
                borderRadius: '0.5rem', 
                padding: '3rem', 
                textAlign: 'center',
                cursor: 'pointer',
                background: 'rgba(255,255,255,0.02)'
              }}>
                <input 
                  type="file" 
                  accept=".pdf,.doc,.docx" 
                  id="file-upload" 
                  style={{ display: 'none' }}
                  onChange={(e) => { setFile(e.target.files[0]); setUrl(''); }}
                />
                <label htmlFor="file-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                  <FileText size={48} color="#94a3b8" />
                  <span style={{ color: '#f8fafc', fontWeight: '500' }}>
                    {file ? file.name : 'Click to browse or drag & drop'}
                  </span>
                  <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Supports PDF, DOC, DOCX</span>
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ background: '#10b981', color: 'white', padding: '1rem', fontSize: '1.1rem' }}>
              <Sparkles size={20} /> Generate Interactive Lab
            </button>
          </form>
        ) : (
          <div className="glass-card panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4rem 2rem', textAlign: 'center' }}>
            <Loader2 size={64} color="#10b981" className="animate-spin" style={{ marginBottom: '2rem', animation: 'spin 2s linear infinite' }} />
            <h2 style={{ color: '#f8fafc', marginBottom: '1rem' }}>{statusText}</h2>
            <p style={{ color: '#94a3b8' }}>Our AI is parsing the document, extracting the variables, and writing the simulation logic...</p>
          </div>
        )}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
}
