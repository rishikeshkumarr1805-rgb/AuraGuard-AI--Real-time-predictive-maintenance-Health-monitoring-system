import React from 'react';
import { Play, Pause, AlertOctagon, RotateCcw, ShieldCheck, Waves } from 'lucide-react';

export default function Controls({ onInjectFault, onReset, onHeal }) {
  return (
    <div className="bg-cyber-panel p-6 rounded-xl border border-cyber-cyan/20">
      <h2 className="text-xl font-orbitron text-cyber-cyan glow-text mb-4 border-b border-cyber-cyan/20 pb-2">
        SIMULATION CONTROLS
      </h2>
      
      <div className="grid grid-cols-2 gap-4">
        
        <button 
          onClick={() => onInjectFault('overheat')}
          className="bg-cyber-red/20 hover:bg-cyber-red/40 text-cyber-red border border-cyber-red transition-colors p-3 rounded flex flex-col items-center gap-2"
        >
          <AlertOctagon size={24} />
          <span className="text-sm font-bold tracking-widest">INJECT OVERHEAT</span>
        </button>

        <button 
          onClick={() => onInjectFault('vibration')}
          className="bg-cyber-purple/20 hover:bg-cyber-purple/40 text-cyber-purple border border-cyber-purple transition-colors p-3 rounded flex flex-col items-center gap-2"
        >
          <AlertOctagon size={24} />
          <span className="text-sm font-bold tracking-widest">INJECT VIBRATION</span>
        </button>

        <button 
          onClick={() => onInjectFault('overpressure')}
          className="bg-cyber-cyan/20 hover:bg-cyber-cyan/40 text-cyber-cyan border border-cyber-cyan transition-colors p-3 rounded flex flex-col items-center gap-2"
        >
          <Waves size={24} />
          <span className="text-sm font-bold tracking-widest">INJECT OVERPRESSURE</span>
        </button>

        <button 
          onClick={onHeal}
          className="bg-cyber-green/20 hover:bg-cyber-green/40 text-cyber-green border border-cyber-green transition-colors p-3 rounded flex flex-col items-center gap-2"
        >
          <ShieldCheck size={24} />
          <span className="text-sm font-bold tracking-widest">RESTART SENSOR ARRAY</span>
        </button>

        <button 
          onClick={onReset}
          className="col-span-2 bg-black/50 hover:bg-white/10 text-white border border-white/30 transition-colors p-3 rounded flex items-center justify-center gap-2"
        >
          <RotateCcw size={20} />
          <span className="font-bold tracking-widest">RESET SYSTEM</span>
        </button>

      </div>
    </div>
  );
}
