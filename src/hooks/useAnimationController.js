/**
 * useAnimationController hook - orchestrates animation sequences for allocation flow
 */
import { useState, useCallback } from 'react';

export const useAnimationController = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationPhase, setAnimationPhase] = useState('idle'); // idle, pipeline, jars, complete

  /**
   * Start allocation animation sequence
   */
  const startAnimation = useCallback(() => {
    setIsAnimating(true);
    setAnimationPhase('pipeline');

    // Pipeline fill: 0-1s
    setTimeout(() => {
      setAnimationPhase('jars');
    }, 1000);

    // Jars fill: 1-2.5s
    setTimeout(() => {
      setAnimationPhase('complete');
      setIsAnimating(false);
    }, 2500);
  }, []);

  /**
   * Reset animation state
   */
  const resetAnimation = useCallback(() => {
    setIsAnimating(false);
    setAnimationPhase('idle');
  }, []);

  /**
   * Complete animation (called by PipelineCanvas)
   */
  const completeAnimation = useCallback(() => {
    setIsAnimating(false);
    setAnimationPhase('complete');
  }, []);

  return {
    isAnimating,
    animationPhase,
    startAnimation,
    resetAnimation,
    completeAnimation,
  };
};

export default useAnimationController;
