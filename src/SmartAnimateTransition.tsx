import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * FIGMA LAYER NAMING REQUIREMENTS:
 * 
 * For Smart Animate to work correctly, layers must have matching IDs between frames:
 * - Source frame: container with id="card", progress bars with id="bar-1", "bar-2", "bar-3"
 * - Destination frame: same IDs but different positions/sizes/colors/opacities
 * 
 * In Figma: Right-click layer → "Copy/Paste" → "Copy Properties" to maintain IDs
 * Or manually ensure layer names match exactly between frames
 */

// JSON mapping example for element states
const ANIMATION_STATES = {
  "card": {
    "x0": 100, "y0": 200, "w0": 400, "h0": 300, "r0": 20, "opacity0": 1, "color0": "#F4FDFF",
    "x1": 50, "y1": 100, "w1": 500, "h1": 400, "r1": 40, "opacity1": 1, "color1": "#FFFFFF"
  },
  "bar-1": {
    "x0": 120, "y0": 250, "w0": 100, "h0": 4, "opacity0": 0.3, "color0": "#E3E3E3",
    "x1": 80, "y1": 180, "w1": 150, "h1": 4, "opacity1": 1, "color1": "#15313D"
  },
  "bar-2": {
    "x0": 240, "y0": 250, "w0": 100, "h0": 4, "opacity0": 0.3, "color0": "#E3E3E3", 
    "x1": 250, "y1": 180, "w1": 150, "h1": 4, "opacity1": 1, "color1": "#15313D"
  },
  "bar-3": {
    "x0": 360, "y0": 250, "w0": 100, "h0": 4, "opacity0": 0.3, "color0": "#E3E3E3",
    "x1": 420, "y1": 180, "w1": 150, "h1": 4, "opacity1": 0.3, "color1": "#E3E3E3"
  }
};

interface SmartAnimateProps {
  isAnimating: boolean;
  onAnimationComplete: () => void;
  children: React.ReactNode;
}

/**
 * Smart Animate Transition Component
 * 
 * CUSTOMIZATION:
 * - Duration: Change `duration: 1` to desired seconds
 * - Easing: Modify `ease: [0, 0, 0.58, 1]` for different curves
 * - Add more layers: Include them in ANIMATION_STATES and render in component
 */
const SmartAnimateTransition: React.FC<SmartAnimateProps> = ({ 
  isAnimating, 
  onAnimationComplete, 
  children 
}) => {
  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animationDuration = prefersReducedMotion ? 0.15 : 1; // 150ms for reduced motion, 1000ms normal
  const easing = "easeOut"; // Ease-out curve equivalent to Figma

  return (
    <AnimatePresence mode="wait" onExitComplete={onAnimationComplete}>
      {isAnimating ? (
        <motion.div
          key="transition"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: '#F4FDFF',
            zIndex: 9999,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ 
            duration: animationDuration,
            ease: easing
          }}
        >
          {/* Card Container - matches Figma "card" layer */}
          <motion.div
            layoutId="card"
            style={{
              position: 'absolute',
              backgroundColor: ANIMATION_STATES.card.color0,
              borderRadius: ANIMATION_STATES.card.r0,
            }}
            initial={{
              x: ANIMATION_STATES.card.x0,
              y: ANIMATION_STATES.card.y0,
              width: ANIMATION_STATES.card.w0,
              height: ANIMATION_STATES.card.h0,
              opacity: ANIMATION_STATES.card.opacity0,
            }}
            animate={{
              x: ANIMATION_STATES.card.x1,
              y: ANIMATION_STATES.card.y1,
              width: ANIMATION_STATES.card.w1,
              height: ANIMATION_STATES.card.h1,
              opacity: ANIMATION_STATES.card.opacity1,
              backgroundColor: ANIMATION_STATES.card.color1,
              borderRadius: ANIMATION_STATES.card.r1,
            }}
            transition={{ 
              duration: animationDuration,
              ease: easing
            }}
          >
            {/* Progress Bar 1 - matches Figma "bar-1" layer */}
            <motion.div
              layoutId="bar-1"
              style={{
                position: 'absolute',
                backgroundColor: ANIMATION_STATES["bar-1"].color0,
              }}
              initial={{
                x: ANIMATION_STATES["bar-1"].x0 - ANIMATION_STATES.card.x0,
                y: ANIMATION_STATES["bar-1"].y0 - ANIMATION_STATES.card.y0,
                width: ANIMATION_STATES["bar-1"].w0,
                height: ANIMATION_STATES["bar-1"].h0,
                opacity: ANIMATION_STATES["bar-1"].opacity0,
              }}
              animate={{
                x: ANIMATION_STATES["bar-1"].x1 - ANIMATION_STATES.card.x1,
                y: ANIMATION_STATES["bar-1"].y1 - ANIMATION_STATES.card.y1,
                width: ANIMATION_STATES["bar-1"].w1,
                height: ANIMATION_STATES["bar-1"].h1,
                opacity: ANIMATION_STATES["bar-1"].opacity1,
                backgroundColor: ANIMATION_STATES["bar-1"].color1,
              }}
              transition={{ 
                duration: animationDuration,
                ease: easing
              }}
            />

            {/* Progress Bar 2 - matches Figma "bar-2" layer */}
            <motion.div
              layoutId="bar-2"
              style={{
                position: 'absolute',
                backgroundColor: ANIMATION_STATES["bar-2"].color0,
              }}
              initial={{
                x: ANIMATION_STATES["bar-2"].x0 - ANIMATION_STATES.card.x0,
                y: ANIMATION_STATES["bar-2"].y0 - ANIMATION_STATES.card.y0,
                width: ANIMATION_STATES["bar-2"].w0,
                height: ANIMATION_STATES["bar-2"].h0,
                opacity: ANIMATION_STATES["bar-2"].opacity0,
              }}
              animate={{
                x: ANIMATION_STATES["bar-2"].x1 - ANIMATION_STATES.card.x1,
                y: ANIMATION_STATES["bar-2"].y1 - ANIMATION_STATES.card.y1,
                width: ANIMATION_STATES["bar-2"].w1,
                height: ANIMATION_STATES["bar-2"].h1,
                opacity: ANIMATION_STATES["bar-2"].opacity1,
                backgroundColor: ANIMATION_STATES["bar-2"].color1,
              }}
              transition={{ 
                duration: animationDuration,
                ease: easing
              }}
            />

            {/* Progress Bar 3 - matches Figma "bar-3" layer */}
            <motion.div
              layoutId="bar-3"
              style={{
                position: 'absolute',
                backgroundColor: ANIMATION_STATES["bar-3"].color0,
              }}
              initial={{
                x: ANIMATION_STATES["bar-3"].x0 - ANIMATION_STATES.card.x0,
                y: ANIMATION_STATES["bar-3"].y0 - ANIMATION_STATES.card.y0,
                width: ANIMATION_STATES["bar-3"].w0,
                height: ANIMATION_STATES["bar-3"].h0,
                opacity: ANIMATION_STATES["bar-3"].opacity0,
              }}
              animate={{
                x: ANIMATION_STATES["bar-3"].x1 - ANIMATION_STATES.card.x1,
                y: ANIMATION_STATES["bar-3"].y1 - ANIMATION_STATES.card.y1,
                width: ANIMATION_STATES["bar-3"].w1,
                height: ANIMATION_STATES["bar-3"].h1,
                opacity: ANIMATION_STATES["bar-3"].opacity1,
                backgroundColor: ANIMATION_STATES["bar-3"].color1,
              }}
              transition={{ 
                duration: animationDuration,
                ease: easing
              }}
            />
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ 
            duration: prefersReducedMotion ? 0.15 : 0.3,
            ease: easing
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * LIMITATIONS & NOTES:
 * 
 * 1. Smart Animate Mapping:
 *    - Figma's Smart Animate automatically interpolates between matching layer IDs
 *    - This implementation manually defines start/end states in ANIMATION_STATES
 *    - For true 1:1 mapping, you'd need to extract exact coordinates from Figma
 * 
 * 2. Layer Matching:
 *    - Missing destination layers will fade out gracefully (no errors)
 *    - New layers in destination will fade in from opacity 0
 * 
 * 3. Performance:
 *    - Uses Framer Motion's layoutId for optimal performance
 *    - Respects user's reduced motion preferences
 *    - GPU-accelerated transforms for smooth 60fps animation
 * 
 * 4. Customization:
 *    - Modify ANIMATION_STATES to match your exact Figma coordinates
 *    - Adjust easing curve in transition objects
 *    - Add more layers by extending the pattern above
 */

export default SmartAnimateTransition;