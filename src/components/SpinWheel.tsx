import React, { useState, useRef, useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "motion/react";
import { Star } from "lucide-react";
import { SPIN_SEGMENTS } from "../constants";

interface SpinWheelProps {
  onSpinComplete: (amount: number) => void;
  isSpinning: boolean;
  setIsSpinning: (spinning: boolean) => void;
}

export interface SpinWheelRef {
  spin: (targetAmount: number) => void;
}

export const SpinWheel = React.forwardRef<SpinWheelRef, SpinWheelProps>(
  ({ onSpinComplete, isSpinning, setIsSpinning }, ref) => {
    const [rotation, setRotation] = useState(0);
    const controls = useAnimation();
    const wheelRef = useRef<HTMLDivElement>(null);

    React.useImperativeHandle(ref, () => ({
      spin: (targetAmount: number) => {
        handleSpin(targetAmount);
      },
    }));

    const handleSpin = async (targetAmount: number) => {
      if (isSpinning) return;
      setIsSpinning(true);

      const segmentIndex = SPIN_SEGMENTS.findIndex((s) => s.amount === targetAmount);
      const segmentAngle = 360 / SPIN_SEGMENTS.length;

      // Calculate rotation to land on the segment
      const extraRotations = 8 + Math.floor(Math.random() * 4); // 8-12 full spins for more drama
      const targetRotation =
        rotation +
        extraRotations * 360 +
        (360 - segmentIndex * segmentAngle) -
        segmentAngle / 2;

      // Multi-stage animation for more realism
      // 1. Accelerate and spin fast
      await controls.start({
        rotate: targetRotation,
        transition: {
          duration: 5,
          ease: [0.4, 0, 0.2, 1], // Standard decelerate
        },
      });

      // 2. Impactful Wobble Effect just before stopping
      await controls.start({
        rotate: [
          targetRotation,
          targetRotation + 5,
          targetRotation - 4,
          targetRotation + 3,
          targetRotation - 2,
          targetRotation + 1,
          targetRotation,
        ],
        transition: {
          duration: 1.2,
          ease: "easeInOut",
        },
      });

      // 3. Final Spring Settle
      await controls.start({
        rotate: targetRotation,
        transition: {
          type: "spring",
          stiffness: 400,
          damping: 10,
          mass: 0.8,
        },
      });

      setRotation(targetRotation % 360);
      setIsSpinning(false);
      onSpinComplete(targetAmount);
    };

    return (
      <div className="relative w-72 h-72 md:w-80 md:h-80 mx-auto mb-12">
        {/* Festive Floating Stars */}
        <div className="absolute -inset-12 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={isSpinning ? {
                scale: [1, 1.5, 1],
                rotate: [0, 180, 360],
                opacity: [0.3, 0.8, 0.3],
              } : {
                y: [0, -10, 0],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: isSpinning ? 1 : 3 + i,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
            >
              <Star className={`w-${4 + (i % 3) * 2} h-${4 + (i % 3) * 2} text-amber-400 fill-amber-400 opacity-20`} />
            </motion.div>
          ))}
        </div>

        {/* Glow Effect */}
        <AnimatePresence>
          {isSpinning && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1.1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 bg-emerald-400/20 rounded-full blur-3xl"
            />
          )}
        </AnimatePresence>

        {/* Pointer */}
        <motion.div
          animate={isSpinning ? { y: [0, -5, 0] } : {}}
          transition={{ repeat: Infinity, duration: 0.2 }}
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-30"
        >
          <div
            className="w-8 h-10 bg-gradient-to-b from-amber-400 to-amber-600 shadow-lg"
            style={{ clipPath: "polygon(50% 100%, 0 0, 100% 0)" }}
          ></div>
        </motion.div>

        {/* Wheel Container */}
        <motion.div
          animate={isSpinning ? { scale: [1, 1.02, 1] } : { scale: 1 }}
          className="w-full h-full relative z-20"
        >
          {/* Wheel */}
          <motion.div
            ref={wheelRef}
            animate={controls}
            className="w-full h-full rounded-full border-[12px] border-amber-500 shadow-[0_0_50px_rgba(245,158,11,0.3)] relative overflow-hidden bg-white"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {SPIN_SEGMENTS.map((segment, index) => {
              const angle = 360 / SPIN_SEGMENTS.length;
              const rotation = index * angle;
              
              // Calculate the clip-path triangle points to perfectly fit the segment angle
              // The wheel is a circle, each segment is a slice of 360/N degrees.
              // We use a large enough triangle that will be clipped by the parent's rounded-full.
              // For a slice of 'angle' degrees, the height of the triangle at the edge (100% width)
              // is 2 * tan(angle/2). 
              const tanAngle = Math.tan((angle * Math.PI) / 360);
              const yOffset = 50 * tanAngle;
              const topPoint = 50 - yOffset;
              const bottomPoint = 50 + yOffset;

              return (
                <div
                  key={index}
                  className="absolute top-0 left-1/2 w-1/2 h-full origin-left flex items-center justify-end pr-4 text-white font-black text-xs md:text-sm"
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    backgroundColor: segment.color,
                    clipPath: `polygon(0% 50%, 100% ${topPoint}%, 100% ${bottomPoint}%)`,
                  }}
                >
                  <span
                    className="transform translate-x-4 md:translate-x-6 drop-shadow-md whitespace-nowrap"
                    style={{ 
                      transform: `rotate(0deg)`,
                      // Ensure text is readable even if segments are narrow
                      fontSize: SPIN_SEGMENTS.length > 10 ? '0.6rem' : undefined
                    }}
                  >
                    {segment.label}
                  </span>
                </div>
              );
            })}
            {/* Center Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-700 rounded-full border-4 border-white shadow-2xl z-20 flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full opacity-50"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }
);

