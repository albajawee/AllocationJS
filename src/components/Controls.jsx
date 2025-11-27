/**
 * Controls component - theme toggle, reset, and emergency simulation controls
 */
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const Controls = ({ 
  theme, 
  onThemeToggle, 
  onReset, 
  simulateEmergencyFull,
  onEmergencyToggle,
  disabled,
}) => {
  return (
    <motion.div
      className="glass-panel p-4"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="text-sm font-semibold mb-4 text-dark-textMuted uppercase tracking-wider">
        Controls
      </h3>

      <div className="space-y-4">
        {/* Theme toggle */}
        <div className="flex items-center justify-between">
          <label htmlFor="theme-toggle" className="text-sm font-medium">
            {theme === 'dark' ? '🌙 Dark' : '☀️ Light'} Theme
          </label>
          <button
            id="theme-toggle"
            onClick={onThemeToggle}
            className={`
              relative w-14 h-7 rounded-full transition-colors duration-300
              ${theme === 'dark' ? 'bg-neon-cyan' : 'bg-gray-300'}
            `}
            disabled={disabled}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'dark'}
          >
            <motion.div
              className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md"
              animate={{
                x: theme === 'dark' ? 28 : 0,
              }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
        </div>

        {/* Emergency simulation toggle */}
        <div className="flex items-center justify-between">
          <div>
            <label htmlFor="emergency-toggle" className="text-sm font-medium block">
              Emergency Full
            </label>
            <p className="text-xs text-dark-textMuted mt-1">
              Simulate emergency reserve at capacity
            </p>
          </div>
          <button
            id="emergency-toggle"
            onClick={onEmergencyToggle}
            className={`
              relative w-14 h-7 rounded-full transition-colors duration-300
              ${simulateEmergencyFull ? 'bg-orange-500' : 'bg-dark-border'}
            `}
            disabled={disabled}
            aria-label="Toggle emergency reserve simulation"
            aria-pressed={simulateEmergencyFull}
          >
            <motion.div
              className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md"
              animate={{
                x: simulateEmergencyFull ? 28 : 0,
              }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
        </div>

        {simulateEmergencyFull && (
          <motion.div
            className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/30"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <p className="text-xs text-orange-400">
              <span className="font-semibold">⚠️ Emergency Mode:</span><br />
              15% surplus redirected to Net Profit (25% total)
            </p>
          </motion.div>
        )}

        {/* Reset button */}
        <motion.button
          onClick={onReset}
          className="w-full px-4 py-2 rounded-lg bg-dark-surfaceLight hover:bg-dark-border text-sm font-medium transition-colors duration-200"
          whileHover={{ scale: disabled ? 1 : 1.02 }}
          whileTap={{ scale: disabled ? 1 : 0.98 }}
          disabled={disabled}
          aria-label="Reset all allocations"
        >
          🔄 Reset All
        </motion.button>

        {/* Info section */}
        <div className="pt-4 border-t border-dark-border">
          <h4 className="text-xs font-semibold mb-2 text-dark-textMuted">
            Allocation Rules
          </h4>
          <ul className="space-y-1 text-xs text-dark-textMuted">
            <li>• Operating: 40% (OPEX only)</li>
            <li>• Growth: 25% (R&D, hiring)</li>
            <li>• Emergency: 15% (6mo target)</li>
            <li>• Exposure: 10% (conferences)</li>
            <li>• Net Profit: 10% (partners)</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

Controls.propTypes = {
  theme: PropTypes.oneOf(['dark', 'light']).isRequired,
  onThemeToggle: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  simulateEmergencyFull: PropTypes.bool,
  onEmergencyToggle: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

Controls.defaultProps = {
  simulateEmergencyFull: false,
  disabled: false,
};

export default Controls;
