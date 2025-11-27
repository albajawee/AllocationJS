/**
 * Single-file demo component for AllocationJS
 * Can be copy-pasted into CodeSandbox or similar for quick preview
 * 
 * To use:
 * 1. Create new React sandbox at codesandbox.io
 * 2. Install dependencies: framer-motion, gsap
 * 3. Replace App.js with this file
 * 4. Add Tailwind CDN to index.html: 
 *    <script src="https://cdn.tailwindcss.com"></script>
 */

import { useState } from 'react';
import { motion } from 'framer-motion';

// Simplified allocation calculation for demo
const calculateAllocation = (amount, emergencyFull = false) => {
  const operating = amount * 0.40;
  const growth = amount * 0.25;
  const emergency = emergencyFull ? 0 : amount * 0.15;
  const exposure = amount * 0.10;
  const profit = emergencyFull ? amount * 0.25 : amount * 0.10;

  return {
    total: amount,
    jars: [
      { name: 'Operating', amount: operating, percent: 40, color: '#00d9ff' },
      { name: 'Growth', amount: growth, percent: 25, color: '#00ff88' },
      { name: 'Emergency', amount: emergency, percent: emergencyFull ? 0 : 15, color: '#ff9500', full: emergencyFull },
      { name: 'Exposure', amount: exposure, percent: 10, color: '#b794f6' },
      { name: 'Net Profit', amount: profit, percent: emergencyFull ? 25 : 10, color: '#ffd700', surplus: emergencyFull },
    ],
  };
};

// Simple Jar component
const SimpleJar = ({ name, amount, percent, color, full, surplus }) => {
  const fillHeight = percent > 0 ? Math.min(100, (percent / 40) * 100) : 0;

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="relative w-24 h-32">
        <svg viewBox="0 0 100 150" className="w-full h-full">
          {/* Jar outline */}
          <rect
            x="15" y="30" width="70" height="110" rx="8"
            fill="rgba(255,255,255,0.05)"
            stroke={color}
            strokeWidth="2"
          />
          
          {/* Liquid fill */}
          <motion.rect
            x="15"
            y={140 - (fillHeight * 1.1)}
            width="70"
            height={fillHeight * 1.1}
            rx="8"
            fill={color}
            opacity="0.4"
            initial={{ height: 0, y: 140 }}
            animate={{ height: fillHeight * 1.1, y: 140 - (fillHeight * 1.1) }}
            transition={{ duration: 1, delay: 0.5 }}
          />
          
          {/* Lid */}
          <rect x="35" y="20" width="30" height="12" rx="4" fill={color} opacity="0.3" />
        </svg>
        
        {full && (
          <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">
            FULL
          </div>
        )}
        
        {surplus && (
          <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
            +15%
          </div>
        )}
      </div>
      
      <div className="text-center mt-3">
        <h3 className="text-sm font-semibold" style={{ color }}>{name}</h3>
        <p className="text-lg font-mono font-bold" style={{ color }}>
          ${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </p>
        <div
          className="inline-block px-2 py-1 rounded text-xs font-bold mt-1"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {percent}%
        </div>
      </div>
    </motion.div>
  );
};

// Main demo app
export default function AllocationJSDemo() {
  const [amount, setAmount] = useState('');
  const [allocation, setAllocation] = useState(null);
  const [emergencyFull, setEmergencyFull] = useState(false);

  const handleAllocate = (e) => {
    e.preventDefault();
    const value = parseFloat(amount);
    if (value > 0) {
      setAllocation(calculateAllocation(value, emergencyFull));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            AllocationJS Demo
          </h1>
          <p className="text-slate-400">Interactive Financial Allocation Visualizer</p>
        </motion.div>

        {/* Input Form */}
        <motion.div
          className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 mb-8 border border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <form onSubmit={handleAllocate} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">Total Revenue</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount..."
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                min="0"
                step="0.01"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="emergency"
                checked={emergencyFull}
                onChange={(e) => setEmergencyFull(e.target.checked)}
                className="w-5 h-5"
              />
              <label htmlFor="emergency" className="text-sm">Emergency Full</label>
            </div>

            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              💰 Allocate
            </button>
          </form>

          {/* Quick amounts */}
          <div className="flex gap-2 mt-4">
            <span className="text-sm text-slate-400">Quick:</span>
            {[1000, 5000, 10000, 50000].map((q) => (
              <button
                key={q}
                onClick={() => setAmount(q.toString())}
                className="px-3 py-1 text-sm bg-slate-700 hover:bg-slate-600 rounded transition-colors"
              >
                ${q.toLocaleString()}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Jars Display */}
        {allocation ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex justify-center gap-8 flex-wrap mb-8">
              {allocation.jars.map((jar) => (
                <SimpleJar key={jar.name} {...jar} />
              ))}
            </div>

            {/* Summary */}
            <div className="bg-white/5 backdrop-blur-xl rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-bold mb-4">Allocation Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {allocation.jars.map((jar) => (
                  <div key={jar.name} className="text-center">
                    <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: jar.color }} />
                    <p className="text-sm text-slate-400">{jar.name}</p>
                    <p className="font-bold">${jar.amount.toLocaleString()}</p>
                  </div>
                ))}
              </div>
              
              {emergencyFull && (
                <div className="mt-4 p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                  <p className="text-sm text-orange-400">
                    ⚠️ <strong>Emergency Full:</strong> 15% surplus redirected to Net Profit (now 25%)
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <div className="text-center text-slate-400 py-16">
            <div className="text-6xl mb-4">💰</div>
            <p>Enter an amount above to see the allocation</p>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-slate-500 text-sm">
          <p>5-Jar Allocation System: Operating (40%) • Growth (25%) • Emergency (15%) • Exposure (10%) • Profit (10%)</p>
          <p className="mt-2">Built with React + Framer Motion + Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}
