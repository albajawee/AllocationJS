/**
 * Enhanced Jar Component - Beautiful liquid-filled jar with animations
 */
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const Jar = ({ 
  name, 
  amount, 
  percent, 
  color, 
  purpose, 
  examples, 
  isFull, 
  hasSurplus,
  currency,
  maxAmount,
  animationDelay = 0,
}) => {
  const [liquidFillPercent, setLiquidFillPercent] = useState(0);
  const [counter, setCounter] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);
  
  const formattedAmount = new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  
  // Calculate visual fill percentage (70% max for aesthetics)
  const targetFillPercent = amount > 0 ? 70 : 0;
  
  // Calculate height based on proportion to max
  const heightRatio = maxAmount > 0 ? amount / maxAmount : 0;
  const baseHeight = 180;
  const jarHeight = 100 + (heightRatio * baseHeight);
  
  // Trigger liquid fill animation
  useEffect(() => {
    if (amount > 0) {
      const timer = setTimeout(() => {
        setLiquidFillPercent(targetFillPercent);
      }, animationDelay * 1000);
      return () => clearTimeout(timer);
    } else {
      setLiquidFillPercent(0);
    }
  }, [amount, animationDelay, targetFillPercent]);

  // Animate counter
  useEffect(() => {
    if (amount === 0) {
      setCounter(0);
      return;
    }

    const duration = 1500;
    const steps = 60;
    const increment = amount / steps;
    const stepDuration = duration / steps;
    const startDelay = animationDelay * 1000;

    const startTimer = setTimeout(() => {
      let currentStep = 0;
      const counterInterval = setInterval(() => {
        currentStep++;
        if (currentStep >= steps) {
          setCounter(amount);
          clearInterval(counterInterval);
        } else {
          setCounter(increment * currentStep);
        }
      }, stepDuration);

      return () => clearInterval(counterInterval);
    }, startDelay);

    return () => clearTimeout(startTimer);
  }, [amount, animationDelay]);

  const slugify = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, '-');
  const clipPathId = `jar-clip-${slugify(name)}`;
  const liquidHeight = (jarHeight * liquidFillPercent) / 100;

  return (
    <motion.div 
      className="flex flex-col items-center group relative"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: animationDelay, ease: "easeOut" }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      tabIndex={0}
      role="article"
      aria-label={`${name}: ${formattedAmount} (${percent}%)`}
    >
      {/* Tooltip */}
      {showTooltip && (
        <motion.div
          className="absolute -top-20 left-1/2 -translate-x-1/2 bg-dark-surface border-2 border-gray-700 rounded-lg p-3 min-w-[200px] z-50"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          style={{ boxShadow: `0 0 20px ${color}40` }}
        >
          <div className="text-sm">
            <div className="font-bold mb-1" style={{ color }}>{purpose}</div>
            <div className="text-dark-textMuted text-xs">{examples.join(', ')}</div>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-gray-700"></div>
        </motion.div>
      )}

      {/* SVG Jar with enhanced effects */}
      <motion.svg 
        width="160" 
        height={jarHeight + 60} 
        viewBox={`0 0 160 ${jarHeight + 60}`} 
        className="mb-4"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        <defs>
          {/* Define jar shape as a clip path */}
          <clipPath id={clipPathId}>
            <path d={`M 40,20 L 40,${jarHeight + 10} Q 40,${jarHeight + 20} 50,${jarHeight + 20} L 110,${jarHeight + 20} Q 120,${jarHeight + 20} 120,${jarHeight + 10} L 120,20 Q 120,10 110,10 L 50,10 Q 40,10 40,20 Z`} />
          </clipPath>
          
          {/* Liquid gradient with color stops */}
          <linearGradient id={`liquid-gradient-${slugify(name)}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="50%" stopColor={color} stopOpacity="0.85" />
            <stop offset="100%" stopColor={color} stopOpacity="0.7" />
          </linearGradient>

          {/* Enhanced glow filter */}
          <filter id={`glow-${slugify(name)}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          {/* Shine gradient for glass effect */}
          <linearGradient id={`shine-${slugify(name)}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.4" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer glow effect */}
        <motion.path
          d={`M 40,20 L 40,${jarHeight + 10} Q 40,${jarHeight + 20} 50,${jarHeight + 20} L 110,${jarHeight + 20} Q 120,${jarHeight + 20} 120,${jarHeight + 10} L 120,20 Q 120,10 110,10 L 50,10 Q 40,10 40,20 Z`}
          fill="none"
          stroke={color}
          strokeWidth="6"
          opacity="0.2"
          filter="blur(12px)"
          animate={{ 
            opacity: liquidFillPercent > 0 ? [0.2, 0.4, 0.2] : 0.1,
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />

        {/* Jar glass outline */}
        <path
          d={`M 40,20 L 40,${jarHeight + 10} Q 40,${jarHeight + 20} 50,${jarHeight + 20} L 110,${jarHeight + 20} Q 120,${jarHeight + 20} 120,${jarHeight + 10} L 120,20 Q 120,10 110,10 L 50,10 Q 40,10 40,20 Z`}
          fill="rgba(30, 30, 40, 0.3)"
          stroke={color}
          strokeWidth="3"
          filter={`url(#glow-${slugify(name)})`}
        />

        {/* Liquid fill with clipping and animation */}
        <g clipPath={`url(#${clipPathId})`}>
          <motion.rect
            x="40"
            y={jarHeight + 20}
            width="80"
            height={liquidHeight}
            fill={`url(#liquid-gradient-${slugify(name)})`}
            initial={{ height: 0 }}
            animate={{ 
              height: liquidHeight,
              y: jarHeight + 20 - liquidHeight
            }}
            transition={{
              duration: 1.8,
              delay: animationDelay,
              ease: [0.34, 1.56, 0.64, 1]
            }}
          />
          
          {/* Liquid surface shimmer */}
          {liquidFillPercent > 0 && (
            <>
              <motion.ellipse
                cx="80"
                cy={jarHeight + 20 - liquidHeight}
                rx="38"
                ry="12"
                fill="rgba(255,255,255,0.5)"
                animate={{ 
                  opacity: [0.3, 0.7, 0.3],
                  ry: [10, 14, 10]
                }}
                transition={{
                  duration: 2.5,
                  delay: animationDelay + 1.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Secondary shimmer for depth */}
              <motion.ellipse
                cx="80"
                cy={jarHeight + 20 - liquidHeight + 5}
                rx="30"
                ry="8"
                fill="rgba(255,255,255,0.3)"
                animate={{ 
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 3,
                  delay: animationDelay + 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </>
          )}

          {/* Rising bubbles */}
          {liquidFillPercent > 0 && [0, 1, 2].map((i) => (
            <motion.circle
              key={`bubble-${i}`}
              cx={55 + i * 20}
              cy={jarHeight + 20 - liquidHeight}
              r="4"
              fill="rgba(255,255,255,0.6)"
              initial={{ cy: jarHeight + 20 - liquidHeight + 10, opacity: 0 }}
              animate={{ 
                cy: jarHeight + 20 - liquidHeight - 60,
                opacity: [0, 0.8, 0],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: 2.5,
                delay: animationDelay + 1.8 + (i * 0.4),
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          ))}
        </g>

        {/* Top rim with 3D effect */}
        <ellipse 
          cx="80" 
          cy="20" 
          rx="42" 
          ry="12" 
          fill="rgba(255,255,255,0.1)" 
        />
        <ellipse 
          cx="80" 
          cy="18" 
          rx="42" 
          ry="10" 
          fill={color}
          opacity="0.2"
        />
        
        {/* Glass reflection/shine */}
        <motion.path
          d={`M 45,25 Q 48,${jarHeight / 2} 46,${jarHeight - 10}`}
          stroke={`url(#shine-${slugify(name)})`}
          strokeWidth="4"
          fill="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: animationDelay + 0.3 }}
        />

        {/* Particle burst on fill complete */}
        {liquidFillPercent >= targetFillPercent && liquidFillPercent > 0 && (
          <>
            {[...Array(6)].map((_, i) => {
              const angle = (i * 60) * (Math.PI / 180);
              const distance = 30;
              const tx = Math.cos(angle) * distance;
              const ty = Math.sin(angle) * distance;
              return (
                <motion.circle
                  key={`particle-${i}`}
                  cx="80"
                  cy={jarHeight + 20 - liquidHeight}
                  r="3"
                  fill={color}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                    x: tx,
                    y: ty
                  }}
                  transition={{
                    duration: 0.8,
                    delay: animationDelay + 1.8,
                    ease: "easeOut"
                  }}
                />
              );
            })}
          </>
        )}
      </motion.svg>

      {/* Status badges */}
      <div className="absolute top-0 right-0">
        {isFull && (
          <motion.div
            className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg"
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15, delay: animationDelay + 2 }}
          >
            FULL
          </motion.div>
        )}
        {hasSurplus && (
          <motion.div
            className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg mt-1"
            initial={{ scale: 0, rotate: 15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15, delay: animationDelay + 2.2 }}
          >
            +15%
          </motion.div>
        )}
      </div>

      {/* Label and amount */}
      <div className="text-center space-y-2">
        <motion.h3 
          className="text-lg font-bold"
          style={{ color }}
          animate={{ 
            textShadow: liquidFillPercent > 0 
              ? [`0 0 10px ${color}80`, `0 0 20px ${color}60`, `0 0 10px ${color}80`]
              : 'none'
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {name}
        </motion.h3>
        
        <motion.div 
          className="text-3xl font-bold text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: animationDelay + 0.5 }}
        >
          {new Intl.NumberFormat('en-US', { 
            style: 'currency', 
            currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          }).format(counter)}
        </motion.div>
        
        <motion.div 
          className="text-sm font-semibold px-4 py-1 rounded-full inline-block"
          style={{ 
            backgroundColor: `${color}20`,
            color: color 
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: animationDelay + 0.7 }}
        >
          {percent}%
        </motion.div>
      </div>
    </motion.div>
  );
};

Jar.propTypes = {
  name: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  percent: PropTypes.number.isRequired,
  color: PropTypes.string.isRequired,
  purpose: PropTypes.string.isRequired,
  examples: PropTypes.arrayOf(PropTypes.string).isRequired,
  isFull: PropTypes.bool,
  hasSurplus: PropTypes.bool,
  currency: PropTypes.string,
  maxAmount: PropTypes.number,
  animationDelay: PropTypes.number,
};

Jar.defaultProps = {
  isFull: false,
  hasSurplus: false,
  currency: 'USD',
  maxAmount: 0,
  animationDelay: 0,
};

export default Jar;
