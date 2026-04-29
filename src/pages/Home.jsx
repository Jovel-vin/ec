import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowRight } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-layout container">
      <div className="animate-fade-in" style={{ maxWidth: '800px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{ background: 'rgba(79, 70, 229, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Activity size={48} color="#818cf8" />
          </div>
        </div>
        <h1 className="title">Interactive Lab Simulator</h1>
        <p className="subtitle">Learn engineering labs through simulation, prediction, and explanation</p>
        
        <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
          <div 
            className="glass-card" 
            style={{ maxWidth: '400px', cursor: 'pointer', textAlign: 'left' }}
            onClick={() => navigate('/lab/diode')}
          >
            <h3 style={{ fontSize: '1.25rem', color: '#818cf8', marginBottom: '0.5rem' }}>Basic Electronics Lab</h3>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Diode Characteristics</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Explore the behavior of a PN junction diode under forward bias conditions. Understand the threshold voltage and current flow.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', color: '#06b6d4', fontWeight: '500', gap: '0.5rem' }}>
              Start Experiment <ArrowRight size={18} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
