import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Labs from './pages/Labs';
import Lab from './pages/Lab';
import CreateExperiment from './pages/CreateExperiment';
import AIGenerator from './pages/AIGenerator';
import Analytics from './pages/Analytics';

function App() {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleMainClick = () => {
    if (isMobileOpen) setIsMobileOpen(false);
  };

  const isExpanded = isHovered || isMobileOpen;

  return (
    <Router>
      <div className={`app-layout ${isExpanded ? 'expanded' : 'collapsed'} ${isMobileOpen ? 'mobile-open' : ''}`}>
        
        {/* Mobile Overlay */}
        {isMobileOpen && (
          <div className="mobile-overlay" onClick={() => setIsMobileOpen(false)}></div>
        )}

        <Sidebar 
          isExpanded={isExpanded} 
          setIsHovered={setIsHovered}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />
        
        <main className="main-content" onClick={handleMainClick}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/lab/:id" element={<Lab />} />
            <Route path="/create" element={<CreateExperiment />} />
            <Route path="/generate" element={<AIGenerator />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
