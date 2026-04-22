import React from 'react';
import { Cpu, RotateCcw } from 'lucide-react';

export default function PredictionAnalytics({ prediction, onHeal }) {
  if (!prediction) return null;

  const { lstm_rul, rf_rul, top_contributing_sensors } = prediction;
  const mae = Math.abs(lstm_rul - rf_rul).toFixed(2);

  return (
    <div className="bg-cyber-panel p-6 rounded-xl border border-cyber-cyan/20">
      <h2 className="text-xl font-orbitron text-cyber-cyan glow-text mb-4 border-b border-cyber-cyan/20 pb-2 flex items-center gap-2">
        <Cpu size={20} /> AI EXPLANATION PANEL
      </h2>
      
      <div className="space-y-6">
        {/* XAI: Top Sensors */}
        <div>
          <h3 className="text-sm text-gray-400 mb-2">CRITICAL SENSORS:</h3>
          <div className="flex flex-wrap gap-2">
            {top_contributing_sensors.map((sensor, idx) => (
              <button 
                key={idx} 
                onClick={onHeal}
                className="group flex items-center gap-2 bg-cyber-red/20 hover:bg-cyber-red/40 text-cyber-red border border-cyber-red/30 px-3 py-1.5 rounded text-sm uppercase transition-all"
              >
                {sensor}
                <RotateCcw size={12} className="group-hover:rotate-180 transition-transform duration-500" />
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-300 mt-2">
            System risk analysis indicates abnormal deviation in <span className="text-cyber-red font-bold">{top_contributing_sensors.join(" and ")}</span>.
          </p>
        </div>

        {/* Model Comparison */}
        <div className="bg-black/50 p-4 rounded border border-white/10">
          <h3 className="text-sm text-gray-400 mb-3 border-b border-white/10 pb-2">MODEL COMPARISON (RUL)</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-cyber-purple">Deep Learning (LSTM)</span>
                <span>{lstm_rul.toFixed(2)} cycles</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-1.5">
                <div className="bg-cyber-purple h-1.5 rounded-full" style={{ width: `${Math.min(100, (lstm_rul/130)*100)}%` }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-cyber-cyan">Classical ML (Random Forest)</span>
                <span>{rf_rul.toFixed(2)} cycles</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-1.5">
                <div className="bg-cyber-cyan h-1.5 rounded-full" style={{ width: `${Math.min(100, (rf_rul/130)*100)}%` }}></div>
              </div>
            </div>

            <div className="mt-4 pt-2 border-t border-white/5 text-xs text-gray-500">
              Mean Absolute Error (Deviation): {mae} cycles
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
