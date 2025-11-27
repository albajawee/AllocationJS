/**
 * AllocationLegend component - displays allocation breakdown and OPEX categories
 */
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import { formatCurrency } from '../utils/calcAllocation';

const AllocationLegend = ({ allocation, currency, visible }) => {
  if (!visible || !allocation) return null;

  const { allocations, total, emergencyFull } = allocation;

  return (
    <motion.div
      className="glass-panel p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h3 className="text-lg font-bold mb-4">Allocation Breakdown</h3>

      {/* Summary table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-dark-border">
              <th className="text-left py-2 font-semibold">Account</th>
              <th className="text-right py-2 font-semibold">Percentage</th>
              <th className="text-right py-2 font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-border/50">
            {Object.entries(allocations).map(([key, data], index) => (
              <motion.tr
                key={key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="hover:bg-dark-surfaceLight/50 transition-colors"
              >
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: data.config.color }}
                    />
                    <span className="font-medium">{data.config.name}</span>
                    {data.isFull && (
                      <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded">
                        FULL
                      </span>
                    )}
                    {data.hasSurplus && (
                      <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">
                        +15%
                      </span>
                    )}
                  </div>
                </td>
                <td className="text-right py-3 font-mono">
                  {data.percent}%
                </td>
                <td className="text-right py-3 font-mono font-semibold">
                  {formatCurrency(data.amount, currency)}
                </td>
              </motion.tr>
            ))}
            <tr className="border-t-2 border-neon-cyan/30 font-bold">
              <td className="py-3">Total</td>
              <td className="text-right py-3">100%</td>
              <td className="text-right py-3 font-mono">
                {formatCurrency(total, currency)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Emergency status message */}
      {emergencyFull && (
        <motion.div
          className="mt-4 p-4 rounded-lg bg-orange-500/10 border border-orange-500/30"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <p className="text-sm">
            <span className="font-semibold text-orange-400">⚠️ Emergency Reserve Full:</span>
            <br />
            <span className="text-dark-textMuted">
              The 15% surplus has been redirected to Net Profit, bringing it to 25% total allocation.
            </span>
          </p>
        </motion.div>
      )}

      {/* Operating account OPEX categories */}
      <div className="mt-6 pt-6 border-t border-dark-border">
        <h4 className="text-sm font-semibold mb-3 text-neon-cyan">
          Operating Account (OPEX) Categories
        </h4>
        <div className="grid grid-cols-2 gap-3 text-xs">
          {[
            { icon: '👥', label: 'Payroll & Benefits', desc: 'Employee salaries, insurance' },
            { icon: '🏢', label: 'Facilities', desc: 'Rent, utilities, maintenance' },
            { icon: '💻', label: 'Software & Tools', desc: 'Licenses, subscriptions, SaaS' },
            { icon: '📋', label: 'Administrative', desc: 'Legal, accounting, compliance' },
            { icon: '🛡️', label: 'Insurance', desc: 'Business insurance policies' },
            { icon: '💳', label: 'Debt Service', desc: 'Only account that pays debts' },
          ].map((category, idx) => (
            <motion.div
              key={idx}
              className="p-3 rounded-lg bg-dark-surfaceLight/50 border border-dark-border/50"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + idx * 0.05 }}
            >
              <div className="flex items-start gap-2">
                <span className="text-base">{category.icon}</span>
                <div>
                  <p className="font-semibold text-dark-text">{category.label}</p>
                  <p className="text-dark-textMuted mt-0.5">{category.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Key notes */}
      <div className="mt-4 p-3 rounded-lg bg-dark-surfaceLight/30 border border-dark-border/30">
        <p className="text-xs text-dark-textMuted">
          <span className="font-semibold text-dark-text">💡 Note:</span> Only the Operating Account can be used to pay business debts. Emergency Reserve requires unanimous partner vote to access.
        </p>
      </div>
    </motion.div>
  );
};

AllocationLegend.propTypes = {
  allocation: PropTypes.shape({
    total: PropTypes.number.isRequired,
    emergencyFull: PropTypes.bool.isRequired,
    allocations: PropTypes.object.isRequired,
  }),
  currency: PropTypes.string,
  visible: PropTypes.bool,
};

AllocationLegend.defaultProps = {
  allocation: null,
  currency: 'USD',
  visible: false,
};

export default AllocationLegend;
