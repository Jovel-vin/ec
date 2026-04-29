import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowRight, Beaker, PlusSquare, BrainCircuit, Mic, Presentation, Sparkles } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ padding: '2rem 4rem', maxWidth: '1200px' }}>
      <div className="animate-fade-in">
        
        {/* HERO SECTION */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'inline-flex', background: 'rgba(79, 70, 229, 0.2)', padding: '1rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
            <Activity size={48} color="#818cf8" />
          </div>
          <h1 className="title animate-slide-up" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Welcome to LabSim
          </h1>
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <p className="subtitle" style={{ fontSize: '1.2rem', marginBottom: '1rem', maxWidth: '800px', lineHeight: 1.6, color: '#f8fafc' }}>
              LabSim is an interactive engineering lab platform where you can simulate experiments, understand concepts visually, and learn through real-time feedback.
            </p>
            <p className="subtitle" style={{ fontSize: '1.2rem', maxWidth: '800px', lineHeight: 1.6 }}>
              Instead of memorizing lab procedures, you can explore how inputs affect outputs, predict results, and build strong conceptual understanding.
            </p>
          </div>
        </div>
        
        {/* WHAT YOU CAN DO HERE */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', color: '#f8fafc' }}>
            What You Can Do Here
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            
            <div className="glass-card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.5rem' }}>
              <div style={{ background: 'rgba(6, 182, 212, 0.2)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                <Presentation size={24} color="#06b6d4" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#f8fafc' }}>Interactive Simulations</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem' }}>
                  Run experiments with dynamic inputs and real-time graphs.
                </p>
              </div>
            </div>

            <div className="glass-card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.5rem' }}>
              <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                <BrainCircuit size={24} color="#8b5cf6" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#f8fafc' }}>Predict & Learn</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem' }}>
                  Test your understanding by predicting outputs before simulation.
                </p>
              </div>
            </div>

            <div className="glass-card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.5rem' }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                <Sparkles size={24} color="#10b981" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#f8fafc' }}>AI-Powered Explanations</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem' }}>
                  Get simplified explanations, stories, and summaries of concepts.
                </p>
              </div>
            </div>

            <div className="glass-card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.5rem' }}>
              <div style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                <Mic size={24} color="#f59e0b" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#f8fafc' }}>Viva Practice</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem' }}>
                  Practice lab viva questions with instant feedback.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* PRIMARY ACTIONS */}
        <div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', color: '#f8fafc' }}>
            Get Started
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="glass-card" style={{ cursor: 'pointer', textAlign: 'left', transition: 'transform 0.2s', border: '1px solid rgba(6, 182, 212, 0.3)' }} onClick={() => navigate('/labs')}>
              <Beaker size={36} color="#06b6d4" style={{ marginBottom: '1.5rem' }} />
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: '#f8fafc' }}>Explore Labs</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem' }}>
                Jump into available simulations, tweak variables, and start learning right away.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', color: '#06b6d4', fontWeight: '600', gap: '0.5rem', marginTop: 'auto' }}>
                View Labs <ArrowRight size={18} />
              </div>
            </div>

            <div className="glass-card" style={{ cursor: 'pointer', textAlign: 'left', transition: 'transform 0.2s', border: '1px solid rgba(16, 185, 129, 0.3)' }} onClick={() => navigate('/create')}>
              <PlusSquare size={36} color="#10b981" style={{ marginBottom: '1.5rem' }} />
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: '#f8fafc' }}>Create Experiment</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem' }}>
                Design your own interactive lab by defining custom variables and rules.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', color: '#10b981', fontWeight: '600', gap: '0.5rem', marginTop: 'auto' }}>
                Start Creating <ArrowRight size={18} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
