import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, Activity, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getAnalytics } from '../utils/dataStore';

export default function Analytics() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(getAnalytics());
  }, []);

  if (!data) return null;

  const totalPredictions = data.predictions.correct + data.predictions.incorrect;
  const predictionAccuracy = totalPredictions > 0 ? ((data.predictions.correct / totalPredictions) * 100).toFixed(1) : 0;

  const totalViva = data.vivaPerformance.good + data.vivaPerformance.improve + data.vivaPerformance.revise;
  const vivaAccuracy = totalViva > 0 ? (((data.vivaPerformance.good + data.vivaPerformance.improve*0.5) / totalViva) * 100).toFixed(1) : 0;

  const pieData = [
    { name: 'Good', value: data.vivaPerformance.good },
    { name: 'Improve', value: data.vivaPerformance.improve },
    { name: 'Revise', value: data.vivaPerformance.revise }
  ];
  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}m ${s}s`;
  };

  return (
    <div className="container" style={{ padding: '1rem 2rem' }}>
      <div className="header">
        <h2 style={{ margin: 0, color: '#f8fafc' }}>Personal Analytics</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Clock size={32} color="#8b5cf6" />
          </div>
          <div>
            <h4 style={{ margin: 0, color: '#94a3b8' }}>Total Time Spent</h4>
            <h2 style={{ margin: 0 }}>{formatTime(data.totalTimeSpent)}</h2>
          </div>
        </div>
        
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Activity size={32} color="#10b981" />
          </div>
          <div>
            <h4 style={{ margin: 0, color: '#94a3b8' }}>Experiments Completed</h4>
            <h2 style={{ margin: 0 }}>{data.completedExperiments}</h2>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(6, 182, 212, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <CheckCircle size={32} color="#06b6d4" />
          </div>
          <div>
            <h4 style={{ margin: 0, color: '#94a3b8' }}>Prediction Accuracy</h4>
            <h2 style={{ margin: 0 }}>{predictionAccuracy}%</h2>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Award size={32} color="#f59e0b" />
          </div>
          <div>
            <h4 style={{ margin: 0, color: '#94a3b8' }}>Viva Performance</h4>
            <h2 style={{ margin: 0 }}>{vivaAccuracy}%</h2>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <div className="glass-card">
          <h3 style={{ marginBottom: '1.5rem', color: '#f8fafc' }}>Viva Performance Breakdown</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
            {pieData.map((entry, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: COLORS[index] }}></div>
                <span style={{ color: '#94a3b8' }}>{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card">
          <h3 style={{ marginBottom: '1.5rem', color: '#f8fafc' }}>Recent Activity</h3>
          {data.history.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>No activity recorded yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.history.slice().reverse().slice(0, 5).map((session, idx) => (
                <div key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ margin: 0, color: '#06b6d4' }}>{session.experimentId}</h4>
                    <small style={{ color: '#94a3b8' }}>{new Date(session.date).toLocaleString()}</small>
                  </div>
                  <div style={{ fontWeight: '500', color: '#10b981' }}>
                    Score: {session.score}/{session.totalQuestions}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
