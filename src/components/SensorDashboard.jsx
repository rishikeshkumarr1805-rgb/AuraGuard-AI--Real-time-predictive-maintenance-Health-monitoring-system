import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function SensorDashboard({ data }) {
  const formatTime = (ts) => new Date(ts * 1000).toLocaleTimeString([], { hour12: false });

  return (
    <div className="bg-cyber-panel p-4 rounded-xl border border-cyber-cyan/20 h-full flex flex-col gap-4">
      <h2 className="text-xl font-orbitron text-cyber-cyan glow-text uppercase border-b border-cyber-cyan/20 pb-2">
        Real-Time Sensor Telemetry
      </h2>
      
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Temperature Chart */}
        <div className="bg-black/40 p-3 rounded-lg border border-white/5">
          <h3 className="text-sm text-cyber-cyan/70 mb-2">ENGINE TEMPERATURE (C)</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" tickFormatter={formatTime} stroke="#666" fontSize={12} />
                <YAxis domain={['dataMin - 10', 'dataMax + 10']} stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#00f3ff' }} labelFormatter={formatTime} />
                <Line type="monotone" dataKey="temperature" stroke="#ff003c" strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vibration Chart */}
        <div className="bg-black/40 p-3 rounded-lg border border-white/5">
          <h3 className="text-sm text-cyber-cyan/70 mb-2">VIBRATION (Hz)</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" tickFormatter={formatTime} stroke="#666" fontSize={12} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#00f3ff' }} labelFormatter={formatTime} />
                <Line type="monotone" dataKey="vibration" stroke="#bc13fe" strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pressure Chart */}
        <div className="bg-black/40 p-3 rounded-lg border border-white/5">
          <h3 className="text-sm text-cyber-cyan/70 mb-2">PRESSURE (PSI)</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" tickFormatter={formatTime} stroke="#666" fontSize={12} />
                <YAxis domain={['auto', 'auto']} stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#00f3ff' }} labelFormatter={formatTime} />
                <Line type="monotone" dataKey="pressure" stroke="#00f3ff" strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RPM Chart */}
        <div className="bg-black/40 p-3 rounded-lg border border-white/5">
          <h3 className="text-sm text-cyber-cyan/70 mb-2">RPM</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="timestamp" tickFormatter={formatTime} stroke="#666" fontSize={12} />
                <YAxis domain={['auto', 'auto']} stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#00f3ff' }} labelFormatter={formatTime} />
                <Line type="monotone" dataKey="rpm" stroke="#00ff66" strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
