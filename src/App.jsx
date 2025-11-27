/**
 * Main App component - AllocationJS Financial Allocation Visualizer
 * Orchestrates all components and manages application state
 */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InputPanel from './components/InputPanel';
import Jar from './components/Jar';
import Controls from './components/Controls';
import AllocationLegend from './components/AllocationLegend';
import { calculateAllocation, calculateEmergencyTarget, getJarOrder } from './utils/calcAllocation';
import { useAnimationController } from './hooks/useAnimationController';

function App() {
  // Theme state
  const [theme, setTheme] = useState('dark');

  // Input state
  const [currency, setCurrency] = useState('USD');
  const [monthlyOpex, setMonthlyOpex] = useState('');
  const [simulateEmergencyFull, setSimulateEmergencyFull] = useState(false);

  // Allocation state
  const [allocation, setAllocation] = useState(null);
  const [emergencyBalance, setEmergencyBalance] = useState(0);

  // Animation controller
  const { isAnimating, startAnimation, resetAnimation, completeAnimation } = useAnimationController();

  // Toast notification state
  const [toast, setToast] = useState(null);

  // Apply theme to body
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  /**
   * Handle allocation calculation and animation
   */
  const handleAllocate = (amount) => {
    try {
      // Calculate emergency target if monthly OPEX provided
      let isEmergencyFull = simulateEmergencyFull;
      
      if (monthlyOpex && !simulateEmergencyFull) {
        const target = calculateEmergencyTarget(Number(monthlyOpex));
        isEmergencyFull = emergencyBalance >= target;
      }

      // Calculate allocation
      const result = calculateAllocation(amount, isEmergencyFull);
      setAllocation(result);

      // Update emergency balance (cumulative)
      if (result.allocations.emergency.amount > 0) {
        setEmergencyBalance(prev => prev + result.allocations.emergency.amount);
      }

      // Start animation sequence
      startAnimation();

      // Show success toast
      showToast('✅ Allocation complete!', 'success');

      // Check for warnings
      if (monthlyOpex) {
        const opexAmount = Number(monthlyOpex);
        if (result.allocations.operating.amount < opexAmount) {
          setTimeout(() => {
            showToast('⚠️ Warning: Allocated Operating funds below monthly OPEX', 'warning');
          }, 500);
        }
      }
    } catch (error) {
      console.error('Allocation error:', error);
      showToast(`❌ Error: ${error.message}`, 'error');
    }
  };

  /**
   * Handle reset
   */
  const handleReset = () => {
    setAllocation(null);
    setEmergencyBalance(0);
    resetAnimation();
    showToast('🔄 Reset complete', 'info');
  };

  /**
   * Toggle theme
   */
  const handleThemeToggle = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  /**
   * Toggle emergency simulation
   */
  const handleEmergencyToggle = () => {
    setSimulateEmergencyFull(prev => !prev);
    
    // Recalculate if allocation exists
    if (allocation) {
      const result = calculateAllocation(allocation.total, !simulateEmergencyFull);
      setAllocation(result);
    }
  };

  /**
   * Show toast notification
   */
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text transition-colors duration-300">
      {/* Header */}
      <header className="border-b border-dark-border py-6">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-neon-cyan via-neon-teal to-neon-green bg-clip-text text-transparent">
                AllocationJS
              </h1>
              <p className="text-dark-textMuted mt-1">
                Interactive Financial Allocation Visualizer
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right text-sm">
                <p className="text-dark-textMuted">Emergency Balance</p>
                <p className="font-mono font-bold text-neon-orange">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency,
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  }).format(emergencyBalance)}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left sidebar - Input and Controls */}
          <div className="lg:col-span-1 space-y-6">
            <InputPanel
              onAllocate={handleAllocate}
              currency={currency}
              onCurrencyChange={setCurrency}
              isLoading={isAnimating}
              monthlyOpex={monthlyOpex}
              onMonthlyOpexChange={setMonthlyOpex}
            />

            <Controls
              theme={theme}
              onThemeToggle={handleThemeToggle}
              onReset={handleReset}
              simulateEmergencyFull={simulateEmergencyFull}
              onEmergencyToggle={handleEmergencyToggle}
              disabled={isAnimating}
            />
          </div>

          {/* Main canvas - Enhanced Jars Only */}
          <div className="lg:col-span-3 space-y-6">
            {allocation ? (
              <motion.div
                className="glass-panel p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="text-4xl">💰</div>
                  <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-neon-cyan to-neon-green bg-clip-text text-transparent">
                      Allocation Breakdown
                    </h2>
                    <p className="text-dark-textMuted text-sm">
                      Total: {new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(allocation.total)}
                    </p>
                  </div>
                </div>

                <div className="flex justify-center items-end gap-8 flex-wrap">
                  {getJarOrder().map((key, index) => {
                    const jarData = allocation.allocations[key];
                    const maxAmount = Math.max(...Object.values(allocation.allocations).map(a => a.amount));
                    return (
                      <Jar
                        key={key}
                        name={jarData.config.name}
                        amount={jarData.amount}
                        percent={jarData.percent}
                        color={jarData.config.color}
                        purpose={jarData.config.purpose}
                        examples={jarData.config.examples}
                        isFull={jarData.isFull}
                        hasSurplus={jarData.hasSurplus}
                        currency={currency}
                        maxAmount={maxAmount}
                        animationDelay={0.2 + (index * 0.15)}
                      />
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                className="glass-panel p-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="text-center text-dark-textMuted">
                  <div className="text-8xl mb-6">💰</div>
                  <h3 className="text-2xl font-bold mb-2">Ready to Allocate</h3>
                  <p className="text-lg">Enter your revenue amount to see the magic happen</p>
                </div>
              </motion.div>
            )}

            <AllocationLegend
              allocation={allocation}
              currency={currency}
              visible={!!allocation}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-border py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-dark-textMuted">
          <p>
            Built with Love by Mohammed Albajawee
          </p>
          <p className="mt-2">
            © 2025 AllocationJS - Open source financial visualization
          </p>
        </div>
      </footer>

      {/* Toast notifications */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className={`fixed bottom-6 right-6 px-6 py-4 rounded-xl shadow-2xl z-50 ${
              toast.type === 'success' ? 'bg-green-500/90' :
              toast.type === 'error' ? 'bg-red-500/90' :
              toast.type === 'warning' ? 'bg-orange-500/90' :
              'bg-blue-500/90'
            } text-white font-semibold backdrop-blur-lg`}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            role="alert"
            aria-live="polite"
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
