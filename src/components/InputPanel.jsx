/**
 * InputPanel component - handles user input for revenue allocation
 */
import { useState } from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import { validateRevenueInput } from '../utils/calcAllocation';

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
];

const InputPanel = ({ 
  onAllocate, 
  currency, 
  onCurrencyChange, 
  isLoading,
  monthlyOpex,
  onMonthlyOpexChange,
}) => {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState(null);
  const [touched, setTouched] = useState(false);

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    setTouched(true);

    // Real-time validation
    if (value) {
      const validation = validateRevenueInput(value);
      setError(validation.isValid ? null : validation.error);
    } else {
      setError(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);

    const validation = validateRevenueInput(amount);
    
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    setError(null);
    onAllocate(Number(amount));
  };

  const handleReset = () => {
    setAmount('');
    setError(null);
    setTouched(false);
  };

  const selectedCurrency = CURRENCIES.find(c => c.code === currency) || CURRENCIES[0];

  return (
    <motion.div
      className="glass-panel p-6 space-y-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-neon-cyan to-neon-teal bg-clip-text text-transparent">
          Revenue Allocation
        </h2>
        <p className="text-dark-textMuted text-sm">
          Enter your total revenue to see how it flows through the 5-jar system
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Revenue input */}
        <div>
          <label 
            htmlFor="revenue-input" 
            className="block text-sm font-medium mb-2"
          >
            Total Revenue
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-textMuted text-lg">
              {selectedCurrency.symbol}
            </span>
            <input
              id="revenue-input"
              type="number"
              value={amount}
              onChange={handleAmountChange}
              placeholder="0.00"
              className={`input-dark w-full pl-12 pr-4 text-lg ${
                error && touched ? 'border-red-500 focus:ring-red-500' : ''
              }`}
              disabled={isLoading}
              min="0"
              step="0.01"
              aria-invalid={error && touched ? 'true' : 'false'}
              aria-describedby={error && touched ? 'revenue-error' : undefined}
            />
          </div>
          {error && touched && (
            <motion.p
              id="revenue-error"
              className="text-red-400 text-sm mt-2 flex items-center gap-2"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              role="alert"
            >
              <span>⚠️</span>
              {error}
            </motion.p>
          )}
        </div>

        {/* Currency selector */}
        <div>
          <label 
            htmlFor="currency-select" 
            className="block text-sm font-medium mb-2"
          >
            Currency
          </label>
          <select
            id="currency-select"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value)}
            className="input-dark w-full cursor-pointer"
            disabled={isLoading}
          >
            {CURRENCIES.map((curr) => (
              <option key={curr.code} value={curr.code}>
                {curr.symbol} {curr.code} - {curr.name}
              </option>
            ))}
          </select>
        </div>

        {/* Monthly OPEX (optional, for emergency calculations) */}
        <div>
          <label 
            htmlFor="monthly-opex" 
            className="block text-sm font-medium mb-2"
          >
            Monthly OPEX <span className="text-dark-textMuted text-xs">(optional)</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-textMuted text-lg">
              {selectedCurrency.symbol}
            </span>
            <input
              id="monthly-opex"
              type="number"
              value={monthlyOpex}
              onChange={(e) => onMonthlyOpexChange(e.target.value)}
              placeholder="0.00"
              className="input-dark w-full pl-12 pr-4"
              disabled={isLoading}
              min="0"
              step="0.01"
            />
          </div>
          <p className="text-dark-textMuted text-xs mt-1">
            Used to calculate 6-month emergency reserve target
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 pt-2">
          <motion.button
            type="submit"
            className="btn-neon flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading || !!error}
            whileHover={{ scale: isLoading ? 1 : 1.02 }}
            whileTap={{ scale: isLoading ? 1 : 0.98 }}
            aria-label="Allocate revenue across jars"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle 
                    className="opacity-25" 
                    cx="12" 
                    cy="12" 
                    r="10" 
                    stroke="currentColor" 
                    strokeWidth="4"
                    fill="none"
                  />
                  <path 
                    className="opacity-75" 
                    fill="currentColor" 
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Allocating...
              </span>
            ) : (
              '💰 Allocate Funds'
            )}
          </motion.button>

          <motion.button
            type="button"
            onClick={handleReset}
            className="px-6 py-3 rounded-xl font-semibold bg-dark-surfaceLight hover:bg-dark-border transition-colors duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            aria-label="Reset form"
          >
            Reset
          </motion.button>
        </div>
      </form>

      {/* Quick amount buttons */}
      <div>
        <p className="text-sm text-dark-textMuted mb-2">Quick amounts:</p>
        <div className="flex flex-wrap gap-2">
          {[1000, 5000, 10000, 50000, 100000].map((quickAmount) => (
            <motion.button
              key={quickAmount}
              type="button"
              onClick={() => setAmount(quickAmount.toString())}
              className="px-3 py-1 text-sm rounded-lg bg-dark-surfaceLight hover:bg-dark-border transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={isLoading}
            >
              {selectedCurrency.symbol}
              {quickAmount.toLocaleString()}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

InputPanel.propTypes = {
  onAllocate: PropTypes.func.isRequired,
  currency: PropTypes.string,
  onCurrencyChange: PropTypes.func,
  isLoading: PropTypes.bool,
  monthlyOpex: PropTypes.string,
  onMonthlyOpexChange: PropTypes.func,
};

InputPanel.defaultProps = {
  currency: 'USD',
  onCurrencyChange: () => {},
  isLoading: false,
  monthlyOpex: '',
  onMonthlyOpexChange: () => {},
};

export default InputPanel;
