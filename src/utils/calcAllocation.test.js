/**
 * Unit tests for calcAllocation utility functions
 */
import {
  ALLOCATION_CONFIG,
  calculateAllocation,
  calculateEmergencyTarget,
  isEmergencyFull,
  formatCurrency,
  validateRevenueInput,
  getJarOrder,
} from '../utils/calcAllocation';

describe('calcAllocation', () => {
  describe('ALLOCATION_CONFIG', () => {
    it('should have all required accounts', () => {
      expect(ALLOCATION_CONFIG).toHaveProperty('OPERATING');
      expect(ALLOCATION_CONFIG).toHaveProperty('GROWTH');
      expect(ALLOCATION_CONFIG).toHaveProperty('EMERGENCY');
      expect(ALLOCATION_CONFIG).toHaveProperty('EXPOSURE');
      expect(ALLOCATION_CONFIG).toHaveProperty('PROFIT');
    });

    it('should have base percentages summing to 100', () => {
      const total = Object.values(ALLOCATION_CONFIG).reduce(
        (sum, config) => sum + config.basePercent,
        0
      );
      expect(total).toBe(100);
    });
  });

  describe('calculateEmergencyTarget', () => {
    it('should calculate 6 months of OPEX', () => {
      expect(calculateEmergencyTarget(10000)).toBe(60000);
      expect(calculateEmergencyTarget(5000)).toBe(30000);
    });

    it('should handle zero OPEX', () => {
      expect(calculateEmergencyTarget(0)).toBe(0);
    });
  });

  describe('isEmergencyFull', () => {
    it('should return true when balance meets or exceeds target', () => {
      expect(isEmergencyFull(60000, 60000)).toBe(true);
      expect(isEmergencyFull(70000, 60000)).toBe(true);
    });

    it('should return false when balance is below target', () => {
      expect(isEmergencyFull(50000, 60000)).toBe(false);
      expect(isEmergencyFull(0, 60000)).toBe(false);
    });
  });

  describe('calculateAllocation', () => {
    it('should allocate with emergency NOT full (base case)', () => {
      const result = calculateAllocation(10000, false);

      expect(result.total).toBe(10000);
      expect(result.emergencyFull).toBe(false);
      expect(result.allocations.operating.percent).toBe(40);
      expect(result.allocations.operating.amount).toBe(4000);
      expect(result.allocations.growth.percent).toBe(25);
      expect(result.allocations.growth.amount).toBe(2500);
      expect(result.allocations.emergency.percent).toBe(15);
      expect(result.allocations.emergency.amount).toBe(1500);
      expect(result.allocations.exposure.percent).toBe(10);
      expect(result.allocations.exposure.amount).toBe(1000);
      expect(result.allocations.profit.percent).toBe(10);
      // Profit is remainder, so may be 1000 or close due to rounding
      expect(result.allocations.profit.amount).toBeCloseTo(1000, 1);
    });

    it('should redirect emergency surplus to profit when emergency is full', () => {
      const result = calculateAllocation(10000, true);

      expect(result.total).toBe(10000);
      expect(result.emergencyFull).toBe(true);
      expect(result.allocations.emergency.percent).toBe(0);
      expect(result.allocations.emergency.amount).toBe(0);
      expect(result.allocations.profit.percent).toBe(25); // 10% + 15% surplus
      expect(result.allocations.profit.hasSurplus).toBe(true);
    });

    it('should ensure total equals input (no rounding errors)', () => {
      const amounts = [100, 1234.56, 50000, 999.99];

      amounts.forEach(amount => {
        const result = calculateAllocation(amount, false);
        const sum = Object.values(result.allocations).reduce(
          (total, jar) => total + jar.amount,
          0
        );
        expect(sum).toBeCloseTo(amount, 2);
      });
    });

    it('should handle zero amount', () => {
      const result = calculateAllocation(0, false);
      expect(result.total).toBe(0);
      Object.values(result.allocations).forEach(jar => {
        expect(jar.amount).toBe(0);
      });
    });

    it('should throw error for negative amounts', () => {
      expect(() => calculateAllocation(-100, false)).toThrow();
    });

    it('should throw error for invalid inputs', () => {
      expect(() => calculateAllocation(NaN, false)).toThrow();
      expect(() => calculateAllocation('abc', false)).toThrow();
      expect(() => calculateAllocation(null, false)).toThrow();
    });

    it('should include config data in allocation results', () => {
      const result = calculateAllocation(10000, false);
      
      Object.values(result.allocations).forEach(jar => {
        expect(jar.config).toBeDefined();
        expect(jar.config).toHaveProperty('name');
        expect(jar.config).toHaveProperty('color');
        expect(jar.config).toHaveProperty('purpose');
      });
    });

    it('should handle large amounts without overflow', () => {
      const largeAmount = 1000000000; // 1 billion
      const result = calculateAllocation(largeAmount, false);
      
      expect(result.total).toBe(largeAmount);
      expect(result.allocations.operating.amount).toBe(400000000);
      expect(result.allocations.growth.amount).toBe(250000000);
    });
  });

  describe('formatCurrency', () => {
    it('should format USD correctly', () => {
      expect(formatCurrency(1234.56, 'USD')).toMatch(/1,234.56/);
      expect(formatCurrency(1000000, 'USD')).toMatch(/1M/); // Compact notation
    });

    it('should handle zero', () => {
      expect(formatCurrency(0, 'USD')).toMatch(/0/);
    });

    it('should handle different currencies', () => {
      const eurFormat = formatCurrency(1234.56, 'EUR');
      expect(eurFormat).toBeTruthy();
      
      const gbpFormat = formatCurrency(1234.56, 'GBP');
      expect(gbpFormat).toBeTruthy();
    });

    it('should use compact notation for large numbers', () => {
      const formatted = formatCurrency(1500000, 'USD');
      expect(formatted).toMatch(/1\.5M/);
    });
  });

  describe('validateRevenueInput', () => {
    it('should accept valid positive numbers', () => {
      const result = validateRevenueInput(1000);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('should accept valid string numbers', () => {
      const result = validateRevenueInput('1000.50');
      expect(result.isValid).toBe(true);
    });

    it('should reject negative numbers', () => {
      const result = validateRevenueInput(-100);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('negative');
    });

    it('should reject zero', () => {
      const result = validateRevenueInput(0);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('greater than zero');
    });

    it('should reject NaN', () => {
      const result = validateRevenueInput('abc');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('valid number');
    });

    it('should reject empty values', () => {
      expect(validateRevenueInput('').isValid).toBe(false);
      expect(validateRevenueInput(null).isValid).toBe(false);
      expect(validateRevenueInput(undefined).isValid).toBe(false);
    });

    it('should reject very large numbers', () => {
      const result = validateRevenueInput(Number.MAX_SAFE_INTEGER + 1);
      expect(result.isValid).toBe(false);
    });
  });

  describe('getJarOrder', () => {
    it('should return jars in correct display order', () => {
      const order = getJarOrder();
      expect(order).toEqual(['operating', 'growth', 'emergency', 'exposure', 'profit']);
    });

    it('should return all 5 jars', () => {
      const order = getJarOrder();
      expect(order).toHaveLength(5);
    });
  });
});
