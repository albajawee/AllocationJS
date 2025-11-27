/**
 * PipelineCanvas component - animated SVG pipeline showing money flow from source to jars
 * Uses GSAP for path animations and Framer Motion for UI elements
 */
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import PropTypes from 'prop-types';
import { getJarOrder } from '../utils/calcAllocation';
import Jar from './Jar';

// Register GSAP plugins
gsap.registerPlugin(MotionPathPlugin);

const PipelineCanvas = ({ allocation, currency, isAnimating, onAnimationComplete }) => {
  const canvasRef = useRef(null);
  const dropletsRef = useRef([]);
  const liquidRef = useRef(null);

  const jarOrder = getJarOrder();

  useEffect(() => {
    if (!allocation || !isAnimating) return;

    const timeline = gsap.timeline({
      onComplete: () => {
        if (onAnimationComplete) onAnimationComplete();
      },
    });

    // Main pipeline fill animation (0 to 1 second)
    if (liquidRef.current) {
      timeline.to(liquidRef.current, {
        attr: { width: 800 },
        duration: 1.0,
        ease: 'power2.inOut',
      }, 0);
    }

    // Animate droplets along paths to each jar (staggered)
    const { allocations } = allocation;
    const jarKeys = jarOrder;

    jarKeys.forEach((key, index) => {
      const jarData = allocations[key];
      if (!jarData || jarData.amount === 0) return;

      // Create 3-5 droplets per jar based on percentage
      const dropletCount = Math.max(3, Math.min(5, Math.floor(jarData.percent / 5)));
      
      for (let i = 0; i < dropletCount; i++) {
        const droplet = document.getElementById(`droplet-${key}-${i}`);
        if (droplet) {
          const startDelay = 0.8 + (index * 0.15) + (i * 0.1);
          
          timeline.fromTo(
            droplet,
            { 
              opacity: 0,
              scale: 0,
            },
            {
              opacity: 1,
              scale: 1,
              duration: 0.3,
              ease: 'power2.out',
            },
            startDelay
          );

          // Animate along path
          timeline.to(
            droplet,
            {
              motionPath: {
                path: `#path-${key}`,
                align: `#path-${key}`,
                alignOrigin: [0.5, 0.5],
                autoRotate: false,
              },
              duration: 0.8,
              ease: 'power1.inOut',
            },
            startDelay
          );

          // Fade out at destination
          timeline.to(
            droplet,
            {
              opacity: 0,
              scale: 0.5,
              duration: 0.2,
              ease: 'power2.in',
            },
            startDelay + 0.7
          );
        }
      }
    });

    return () => {
      timeline.kill();
    };
  }, [allocation, isAnimating, onAnimationComplete, jarOrder]);

  if (!allocation) {
    return (
      <motion.div
        className="flex items-center justify-center h-96 glass-panel rounded-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center text-dark-textMuted">
          <div className="text-6xl mb-4">💰</div>
          <p className="text-lg">Enter an amount to see the allocation flow</p>
        </div>
      </motion.div>
    );
  }

  const { allocations } = allocation;
  const maxAmount = Math.max(...Object.values(allocations).map(a => a.amount));

  return (
    <div className="space-y-8">
      {/* SVG Pipeline Canvas */}
      <motion.div
        ref={canvasRef}
        className="glass-panel p-8 overflow-x-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <svg
          viewBox="0 0 1200 400"
          className="w-full"
          style={{ minHeight: '400px' }}
          role="img"
          aria-label="Money flow visualization through pipeline to jars"
        >
          <defs>
            {/* Gradients for liquid */}
            <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00ffff" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#00d9ff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00ffff" stopOpacity="0.8" />
            </linearGradient>

            {/* Glow filters */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            {/* Jar-specific gradients */}
            {jarOrder.map(key => {
              const jarData = allocations[key];
              return (
                <linearGradient key={key} id={`jarGrad-${key}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={jarData.config.color} stopOpacity="0.6" />
                  <stop offset="100%" stopColor={jarData.config.color} stopOpacity="0.2" />
                </linearGradient>
              );
            })}
          </defs>

          {/* Source reservoir (left side) */}
          <g id="source">
            <rect
              x="20"
              y="150"
              width="80"
              height="100"
              rx="10"
              fill="url(#liquidGradient)"
              stroke="#00ffff"
              strokeWidth="2"
              filter="url(#glow)"
            />
            <text
              x="60"
              y="270"
              textAnchor="middle"
              className="text-xs fill-current text-neon-cyan font-semibold"
            >
              Revenue
            </text>
          </g>

          {/* Main pipeline (horizontal) */}
          <g id="mainPipeline">
            <rect
              x="100"
              y="185"
              width="0"
              height="30"
              fill="url(#liquidGradient)"
              ref={liquidRef}
              opacity="0.8"
            />
            <rect
              x="100"
              y="185"
              width="800"
              height="30"
              fill="none"
              stroke="#00ffff"
              strokeWidth="2"
              opacity="0.3"
            />
          </g>

          {/* Branch paths to each jar */}
          {jarOrder.map((key, index) => {
            const jarData = allocations[key];
            const startX = 200 + (index * 150);
            const jarX = 150 + (index * 180);
            const jarY = 320;

            return (
              <g key={key} id={`branch-${key}`}>
                {/* Hidden path for animation */}
                <path
                  id={`path-${key}`}
                  d={`M ${startX} 200 Q ${startX} ${jarY - 50} ${jarX} ${jarY}`}
                  fill="none"
                  stroke="transparent"
                />

                {/* Visible pipe */}
                <path
                  d={`M ${startX} 200 Q ${startX} ${jarY - 50} ${jarX} ${jarY}`}
                  fill="none"
                  stroke={jarData.config.color}
                  strokeWidth="3"
                  opacity="0.3"
                  strokeDasharray="5,5"
                />

                {/* Droplets (animated via GSAP) */}
                {[...Array(5)].map((_, i) => (
                  <circle
                    key={i}
                    id={`droplet-${key}-${i}`}
                    r="6"
                    fill={jarData.config.color}
                    opacity="0"
                    filter="url(#glow)"
                  />
                ))}

                {/* Branch valve/splitter */}
                <circle
                  cx={startX}
                  cy="200"
                  r="8"
                  fill={jarData.config.color}
                  opacity="0.5"
                  stroke={jarData.config.color}
                  strokeWidth="2"
                />

                {/* Percentage label at branch */}
                <motion.text
                  x={startX}
                  y="175"
                  textAnchor="middle"
                  className="text-xs font-bold"
                  fill={jarData.config.color}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {jarData.percent}%
                </motion.text>
              </g>
            );
          })}

          {/* Flow direction indicators */}
          <g id="flowIndicators">
            {[...Array(8)].map((_, i) => (
              <motion.path
                key={i}
                d="M 0 0 L -8 -4 L -8 4 Z"
                fill="#00ffff"
                opacity="0.6"
                transform={`translate(${150 + i * 90} 200)`}
                animate={{
                  x: [0, 20, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </g>
        </svg>
      </motion.div>

      {/* Jars display */}
      <div className="flex justify-center items-end gap-8 flex-wrap">
        {jarOrder.map((key, index) => {
          const jarData = allocations[key];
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
              animationDelay={0.8 + (index * 0.15)}
            />
          );
        })}
      </div>
    </div>
  );
};

PipelineCanvas.propTypes = {
  allocation: PropTypes.shape({
    total: PropTypes.number.isRequired,
    emergencyFull: PropTypes.bool.isRequired,
    allocations: PropTypes.object.isRequired,
  }),
  currency: PropTypes.string,
  isAnimating: PropTypes.bool,
  onAnimationComplete: PropTypes.func,
};

PipelineCanvas.defaultProps = {
  allocation: null,
  currency: 'USD',
  isAnimating: false,
  onAnimationComplete: null,
};

export default PipelineCanvas;
