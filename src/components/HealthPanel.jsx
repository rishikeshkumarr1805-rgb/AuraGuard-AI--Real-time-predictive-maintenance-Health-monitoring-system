import React from 'react';
import { AlertTriangle, Activity } from 'lucide-react';

export default function HealthPanel({ prediction, onHeal }) {
  if (!prediction) {
    return (
      <div className="bg-cyber-panel p-6 rounded-xl border border-cyber-cyan/20 animate-pulse flex items-center justify-center h-48">
        <span className="text-cyber-cyan">AWAITING BUFFER...</span>
      </div>
    );
  }

  const { risk_level, health_score, lstm_rul } = prediction;

  let colorClass = "text-cyber-green glow-text";
  let borderClass = "glow-border";
  let bgClass = "bg-cyber-green/10";
  
  if (risk_level === "HIGH") {
    colorClass = "text-cyber-red glow-text";
    borderClass = "glow-border-red";
    bgClass = "bg-cyber-red/10 border-cyber-red/50 animate-pulse-fast";
  } else if (risk_level === "MEDIUM") {
    colorClass = "text-cyber-yellow glow-text";
    borderClass = "glow-border-yellow";
    bgClass = "bg-cyber-yellow/10 border-cyber-yellow/50";
  }

  // Calculate estimated time remaining
  const timeRemaining = new Date(Date.now() + (lstm_rul * 60000)); // Assuming RUL is in minutes

  return (
    <div className={`p-6 rounded-xl border ${bgClass} ${borderClass} transition-all duration-500`}>
      
      {risk_level === "HIGH" && (
        <div className="bg-cyber-red text-white p-2 rounded mb-4 font-bold flex items-center justify-center gap-2 animate-pulse">
          <AlertTriangle />
          SYSTEM RISK: HIGH — FAILURE EXPECTED SOON
        </div>
      )}

      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-sm text-gray-400 mb-1">ENGINE HEALTH SCORE</h2>
          <div className={`text-6xl font-orbitron font-bold ${colorClass}`}>
            {health_score.toFixed(1)}%
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-sm text-gray-400 mb-1">RISK LEVEL</h2>
          <div className={`text-2xl font-bold ${colorClass}`}>
            {risk_level}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/50 p-4 rounded border border-white/10">
          <div className="text-sm text-gray-400">RUL (Cycles)</div>
          <div className="text-2xl text-white font-orbitron">{lstm_rul.toFixed(2)}</div>
        </div>
        <div className="bg-black/50 p-4 rounded border border-white/10">
          <div className="text-sm text-gray-400">EST. FAILURE TIME</div>
          <div className="text-xl text-white mt-1">{timeRemaining.toLocaleTimeString([], { hour12: false })}</div>
        </div>
      </div>

      <button 
        onClick={onHeal}
        className={`w-full mt-4 p-3 rounded-lg border font-bold tracking-widest transition-all flex items-center justify-center gap-2
          ${risk_level === "HIGH" 
            ? "bg-cyber-red/20 border-cyber-red text-cyber-red hover:bg-cyber-red/40" 
            : risk_level === "MEDIUM"
              ? "bg-cyber-yellow/20 border-cyber-yellow text-cyber-yellow hover:bg-cyber-yellow/40"
              : "bg-cyber-green/20 border-cyber-green text-cyber-green hover:bg-cyber-green/40 opacity-50 hover:opacity-100"}`}
      >
        <Activity size={20} className={risk_level !== "LOW" ? "animate-pulse" : ""} />
        RESTART SENSOR ARRAY
      </button>
      
    </div>
  );
}
