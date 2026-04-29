import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Beaker, ArrowRight, CheckCircle2, Circle, Sparkles } from 'lucide-react';
import { getExperiments, getAnalytics } from '../utils/dataStore';

export default function Labs() {
  const navigate = useNavigate();
  const [groupedLabs, setGroupedLabs] = useState({});
  const [completedLabs, setCompletedLabs] = useState(new Set());

  useEffect(() => {
    const experiments = getExperiments();
    const analytics = getAnalytics();
    
    // Group by subject
    const grouped = {};
    experiments.forEach(exp => {
      const subj = exp.subject || 'Other';
      if (!grouped[subj]) grouped[subj] = [];
      grouped[subj].push(exp);
    });
    setGroupedLabs(grouped);

    // Get completed labs from analytics history
    const completed = new Set();
    if (analytics && analytics.history) {
      analytics.history.forEach(session => completed.add(session.experimentId));
    }
    setCompletedLabs(completed);
  }, []);

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div className="header" style={{ marginBottom: '3rem' }}>
        <div>
          <h2 style={{ margin: 0, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Beaker color="#818cf8" />
            Available Labs
          </h2>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Select an experiment to start simulating.</p>
        </div>
      </div>

      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {Object.entries(groupedLabs).map(([subject, labs]) => (
          <div key={subject}>
            <h3 style={{ color: '#06b6d4', marginBottom: '1.5rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border)' }}>
              {subject}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {labs.map(exp => {
                const isCompleted = completedLabs.has(exp.title);
                return (
                  <div 
                    key={exp.id}
                    className="glass-card" 
                    style={{ cursor: 'pointer', textAlign: 'left', display: 'flex', flexDirection: 'column' }}
                    onClick={() => navigate(`/lab/${exp.id}`)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <div>
                        <h2 style={{ fontSize: '1.25rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {exp.title}
                          {exp.isAIGenerated && <Sparkles size={16} color="#10b981" title="AI Generated" />}
                        </h2>
                      </div>
                      <div title={isCompleted ? "Completed" : "Not Completed"}>
                        {isCompleted ? <CheckCircle2 size={20} color="#10b981" /> : <Circle size={20} color="#94a3b8" />}
                      </div>
                    </div>
                    
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1, fontSize: '0.95rem' }}>
                      {exp.description}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', color: '#818cf8', fontWeight: '500', gap: '0.5rem', marginTop: 'auto' }}>
                      Start Experiment <ArrowRight size={18} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
