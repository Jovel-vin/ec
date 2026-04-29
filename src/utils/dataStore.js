export const INITIAL_EXPERIMENTS = [
  {
    id: 'diode',
    title: 'Diode Characteristics',
    subject: 'Basic Electronics',
    description: 'Explore the behavior of a PN junction diode under forward bias conditions. Understand the threshold voltage and current flow.',
    inputs: [
      { name: 'voltage', label: 'Voltage (V)', min: 0, max: 10, step: 0.1, default: 0 },
      { name: 'resistance', label: 'Resistance (Ω)', min: 100, max: 1000, step: 10, default: 500 }
    ],
    // simple JS expression string using input names
    formula: 'voltage >= 0.7 ? ((voltage - 0.7) / resistance) * 1000 : 0',
    yLabel: 'Current (mA)',
    xLabel: 'Voltage (V)',
    explanationRules: [
      { condition: 'voltage < 0.7', text: 'Diode is OFF. Threshold voltage (~0.7V for Silicon) is not reached. The depletion region acts as an insulator, preventing current flow.' },
      { condition: 'voltage >= 0.7', text: 'Diode is ON. Current increases rapidly. The applied voltage has overcome the potential barrier of the depletion region, allowing charge carriers to flow freely.' }
    ],
    vivaQuestions: [
      { q: "What is threshold voltage?", a: "The minimum forward voltage required for a diode to conduct significant current." },
      { q: "Why does diode not conduct in reverse bias?", a: "Because the depletion region widens, preventing charge carrier flow." },
      { q: "What happens after 0.7V?", a: "The potential barrier is overcome, and forward current increases exponentially." }
    ]
  }
];

export const getExperiments = () => {
  const stored = localStorage.getItem('labs_experiments');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('labs_experiments', JSON.stringify(INITIAL_EXPERIMENTS));
  return INITIAL_EXPERIMENTS;
};

export const saveExperiment = (exp) => {
  const exps = getExperiments();
  exps.push(exp);
  localStorage.setItem('labs_experiments', JSON.stringify(exps));
};

export const getAnalytics = () => {
  const stored = localStorage.getItem('labs_analytics');
  if (stored) {
    return JSON.parse(stored);
  }
  const initial = {
    totalTimeSpent: 0, // seconds
    completedExperiments: 0,
    predictions: { correct: 0, incorrect: 0 },
    vivaPerformance: { good: 0, improve: 0, revise: 0 },
    history: []
  };
  localStorage.setItem('labs_analytics', JSON.stringify(initial));
  return initial;
};

export const saveAnalyticsSession = (sessionData) => {
  const analytics = getAnalytics();
  analytics.totalTimeSpent += sessionData.timeSpent;
  analytics.completedExperiments += 1;
  analytics.predictions.correct += sessionData.predictions.correct;
  analytics.predictions.incorrect += sessionData.predictions.incorrect;
  
  sessionData.vivaGrades.forEach(g => {
    if (g === 'Good') analytics.vivaPerformance.good++;
    else if (g === 'Improve') analytics.vivaPerformance.improve++;
    else analytics.vivaPerformance.revise++;
  });

  analytics.history.push({
    date: new Date().toISOString(),
    experimentId: sessionData.experimentId,
    score: sessionData.vivaGrades.filter(g => g === 'Good').length,
    totalQuestions: sessionData.vivaGrades.length
  });

  localStorage.setItem('labs_analytics', JSON.stringify(analytics));
};
