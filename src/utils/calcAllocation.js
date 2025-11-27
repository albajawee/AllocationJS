/**
 * Core allocation calculation logic for AllocationJS
 * Implements the 5-jar allocation system with emergency reserve rules
 */

/**
 * Single source of truth for allocation configuration
 * All percentages must sum to 100%
 */
export const ALLOCATION_CONFIG = {
  OPERATING: {
    name: 'Operating Account',
    basePercent: 40,
    color: '#00d9ff',
    purpose: 'Covers operational expenses (OPEX)',
    examples: ['Payroll & salaries', 'Office rent & utilities', 'Software licenses', 'Insurance', 'Administrative costs'],
    canPayDebts: true,
  },
  GROWTH: {
    name: 'Growth & R&D',
    basePercent: 25,
    color: '#00ff88',
    purpose: 'Product development, marketing, and expansion',
    examples: ['Product development', 'Marketing campaigns', 'New hires', 'Technology infrastructure', 'Market expansion'],
    canPayDebts: false,
  },
  EMERGENCY: {
    name: 'Emergency Reserve',
    basePercent: 15,
    color: '#ff9500',
    purpose: 'Build cash equal to 6 months OPEX',
    examples: ['Crisis response fund', 'Revenue disruption buffer', 'Requires unanimous vote to use'],
    targetMonths: 6,
    canPayDebts: false,
  },
  EXPOSURE: {
    name: 'Strategic Exposure',
    basePercent: 10,
    color: '#b794f6',
    purpose: 'Conferences, sponsorships, and brand visibility',
    examples: ['Conference attendance', 'Event sponsorships', 'Travel & accommodation', 'Brand partnerships', 'Community engagement'],
    canPayDebts: false,
  },
  PROFIT: {
    name: 'Net Profit (Partners)',
    basePercent: 10,
    color: '#ffd700',
    purpose: 'Distributed quarterly after taxes',
    examples: ['Quarterly partner distributions', 'Profit sharing', 'Legal reserves deducted', 'Post-tax dividends'],
    canPayDebts: false,
  },
};

/**
 * Calculate monthly OPEX target for emergency reserve
 * @param {number} monthlyOpex - Estimated monthly operating expenses
 * @returns {number} Target amount for 6 months reserve
 */
export function calculateEmergencyTarget(monthlyOpex) {
  return monthlyOpex * ALLOCATION_CONFIG.EMERGENCY.targetMonths;
}

/**
 * Check if emergency reserve has reached its target
 * @param {number} currentEmergencyBalance - Current balance in emergency reserve
 * @param {number} emergencyTarget - Target amount (6 months OPEX)
 * @returns {boolean} True if emergency reserve is full
 */
export function isEmergencyFull(currentEmergencyBalance, emergencyTarget) {
  return currentEmergencyBalance >= emergencyTarget;
}

/**
 * Calculate allocation amounts for all jars
 * Implements the emergency surplus redistribution rule:
 * - If emergency NOT full: allocate 15% to emergency, 10% to profit
 * - If emergency IS full: allocate 0% to emergency, 25% to profit (10% + 15% surplus)
 * 
 * @param {number} totalAmount - Total revenue to allocate
 * @param {boolean} emergencyFull - Whether emergency reserve has reached target
 * @returns {Object} Allocation breakdown with amounts and percentages
 */
export function calculateAllocation(totalAmount, emergencyFull = false) {
  // Validate input
  if (typeof totalAmount !== 'number' || isNaN(totalAmount) || totalAmount < 0) {
    throw new Error('Total amount must be a valid non-negative number');
  }

  // Base percentages
  const operatingPercent = ALLOCATION_CONFIG.OPERATING.basePercent;
  const growthPercent = ALLOCATION_CONFIG.GROWTH.basePercent;
  const exposurePercent = ALLOCATION_CONFIG.EXPOSURE.basePercent;
  
  // Emergency and Profit percentages depend on emergency status
  let emergencyPercent, profitPercent;
  
  if (emergencyFull) {
    // Emergency full: redirect 15% surplus to profit
    emergencyPercent = 0;
    profitPercent = ALLOCATION_CONFIG.PROFIT.basePercent + ALLOCATION_CONFIG.EMERGENCY.basePercent; // 10% + 15% = 25%
  } else {
    // Emergency not full: use base percentages
    emergencyPercent = ALLOCATION_CONFIG.EMERGENCY.basePercent;
    profitPercent = ALLOCATION_CONFIG.PROFIT.basePercent;
  }

  // Calculate amounts (avoiding floating point issues)
  const operating = Math.floor((totalAmount * operatingPercent) / 100 * 100) / 100;
  const growth = Math.floor((totalAmount * growthPercent) / 100 * 100) / 100;
  const emergency = Math.floor((totalAmount * emergencyPercent) / 100 * 100) / 100;
  const exposure = Math.floor((totalAmount * exposurePercent) / 100 * 100) / 100;
  
  // Calculate profit as remainder to ensure exact total (handles rounding)
  const profit = totalAmount - operating - growth - emergency - exposure;

  // Verify total equals input (within floating point tolerance)
  const calculatedTotal = operating + growth + emergency + exposure + profit;
  const tolerance = 0.01;
  if (Math.abs(calculatedTotal - totalAmount) > tolerance) {
    console.warn(`Allocation total mismatch: ${calculatedTotal} vs ${totalAmount}`);
  }

  return {
    total: totalAmount,
    emergencyFull,
    allocations: {
      operating: {
        amount: operating,
        percent: operatingPercent,
        config: ALLOCATION_CONFIG.OPERATING,
      },
      growth: {
        amount: growth,
        percent: growthPercent,
        config: ALLOCATION_CONFIG.GROWTH,
      },
      emergency: {
        amount: emergency,
        percent: emergencyPercent,
        config: ALLOCATION_CONFIG.EMERGENCY,
        isFull: emergencyFull,
      },
      exposure: {
        amount: exposure,
        percent: exposurePercent,
        config: ALLOCATION_CONFIG.EXPOSURE,
      },
      profit: {
        amount: profit,
        percent: profitPercent,
        config: ALLOCATION_CONFIG.PROFIT,
        hasSurplus: emergencyFull,
      },
    },
  };
}

/**
 * Format currency amount with locale-aware formatting
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: USD)
 * @param {string} locale - Locale string (default: en-US)
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount, currency = 'USD', locale = 'en-US') {
  // For very large numbers, use compact notation
  if (amount >= 1000000) {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(amount);
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Validate revenue input
 * @param {any} value - Value to validate
 * @returns {Object} Validation result with isValid flag and error message
 */
export function validateRevenueInput(value) {
  if (value === null || value === undefined || value === '') {
    return { isValid: false, error: 'Please enter an amount' };
  }

  const numValue = Number(value);

  if (isNaN(numValue)) {
    return { isValid: false, error: 'Please enter a valid number' };
  }

  if (numValue < 0) {
    return { isValid: false, error: 'Amount cannot be negative' };
  }

  if (numValue === 0) {
    return { isValid: false, error: 'Amount must be greater than zero' };
  }

  if (numValue > Number.MAX_SAFE_INTEGER) {
    return { isValid: false, error: 'Amount is too large' };
  }

  return { isValid: true, error: null };
}

/**
 * Get jar order for display (left to right or top to bottom)
 * @returns {Array<string>} Ordered jar keys
 */
export function getJarOrder() {
  return ['operating', 'growth', 'emergency', 'exposure', 'profit'];
}
