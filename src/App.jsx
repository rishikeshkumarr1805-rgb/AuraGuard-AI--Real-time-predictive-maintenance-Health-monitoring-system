import React, { useState, useEffect, Component } from 'react';

import SensorDashboard from './components/SensorDashboard';
import HealthPanel from './components/HealthPanel';
import PredictionAnalytics from './components/PredictionAnalytics';
import Controls from './components/Controls';
import { Activity } from 'lucide-react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: 'red', padding: '20px' }}>
          <h2>Something went wrong.</h2>
          <pre>{this.state.error.toString()}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

const SOCKET_URL = 'ws://localhost:8000/ws/stream';

function App() {
  const [sensorHistory, setSensorHistory] = useState([]);
  const [currentPrediction, setCurrentPrediction] = useState(null);

  useEffect(() => {
    const ws = new WebSocket(SOCKET_URL);
    
    ws.onmessage = (event) => {
      try {
        const lastJsonMessage = JSON.parse(event.data);
        if (lastJsonMessage.sensor_data) {
          setSensorHistory(prev => {
            const newHistory = [...prev, lastJsonMessage.sensor_data];
            if (newHistory.length > 50) newHistory.shift();
            return newHistory;
          });
        }
        if (lastJsonMessage.prediction) {
          setCurrentPrediction(lastJsonMessage.prediction);
        }
      } catch (err) {
        console.error("Error parsing message", err);
      }
    };

    return () => ws.close();
  }, []);



  const handleInjectFault = async (faultType) => {
    try {
      await fetch('http://localhost:8000/inject-fault', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fault_type: faultType })
      });
    } catch (e) { console.error(e); }
  };

  const handleReset = async () => {
    try {
      await fetch('http://localhost:8000/reset', { method: 'POST' });
      setSensorHistory([]);
      setCurrentPrediction(null);
    } catch (e) { console.error(e); }
  };
  
  const handleHeal = async () => {
    try {
      await fetch('http://localhost:8000/heal', { method: 'POST' });
    } catch (e) { console.error(e); }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen p-6 flex flex-col gap-6">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-cyber-cyan/30 pb-4">
        <div className="flex items-center gap-3">
          <Activity className="text-cyber-cyan animate-pulse" size={32} />
          <h1 className="text-3xl font-orbitron font-bold text-cyber-cyan glow-text tracking-wider">
            AURAGUARD AI
          </h1>
        </div>
        <div className="text-sm text-cyber-cyan/70 font-mono">
          SYSTEM STATUS: <span className="text-cyber-green glow-text">ONLINE</span>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Real-time Sensors (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <SensorDashboard data={sensorHistory} />
        </div>

        {/* Right Column: AI Predictions & Health (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <HealthPanel prediction={currentPrediction} onHeal={handleHeal} />
          <PredictionAnalytics prediction={currentPrediction} onHeal={handleHeal} />
          <Controls onInjectFault={handleInjectFault} onReset={handleReset} onHeal={handleHeal} />
        </div>

      </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;
