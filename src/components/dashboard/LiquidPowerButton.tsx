"use client";

import { type MouseEvent, type RefObject, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

interface LiquidPowerButtonProps {
  mode: "on" | "off";
  isPressed: boolean;
  transitionCount: number;
  reducedMotion: boolean;
  buttonRef?: RefObject<HTMLButtonElement | null>;
  onClick: () => void;
}

export function LiquidPowerButton({
  mode,
  isPressed,
  transitionCount,
  reducedMotion,
  buttonRef,
  onClick,
}: LiquidPowerButtonProps) {
  const isOn = mode === "on";
  const [isPortalHovered, setIsPortalHovered] = useState(false);
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });

  const magneticX = useMotionValue(0);
  const magneticY = useMotionValue(0);
  const springX = useSpring(magneticX, { stiffness: 260, damping: 20 });
  const springY = useSpring(magneticY, { stiffness: 260, damping: 20 });

  const handlePortalPointerMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    setSpotlightPos({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100),
    });

    magneticX.set((relX - 0.5) * 12);
    magneticY.set((relY - 0.5) * 8);
  };

  const resetPortalPointer = () => {
    setIsPortalHovered(false);
    magneticX.set(0);
    magneticY.set(0);
    setSpotlightPos({ x: 50, y: 50 });
  };

  if (isOn) {
    return (
      <div className="liquid-power-dock liquid-power-dock--on">
        <div className="liquid-power-orb-wrap">
          <div className="liquid-power-halo" aria-hidden="true" />
          <div className="liquid-power-ring" aria-hidden="true" />
          <div className="liquid-power-ring-rim" aria-hidden="true" />

          <motion.button
            ref={buttonRef}
            type="button"
            className="liquid-power-orb power-control-btn"
            onClick={onClick}
            aria-label="Hire me — power off portfolio dashboard"
            aria-pressed={isPressed}
            title="Power off dashboard"
            initial={false}
            animate={
              reducedMotion || transitionCount === 0
                ? { scaleX: 1, scaleY: 1 }
                : {
                    scaleX: [1, 1.13, 0.94, 1.03, 1],
                    scaleY: [1, 0.89, 1.08, 0.98, 1],
                  }
            }
            transition={{
              duration: 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={reducedMotion ? undefined : { scale: 1.06 }}
            whileTap={
              reducedMotion ? undefined : { scaleX: 1.1, scaleY: 0.9 }
            }
          >
            <span className="liquid-power-fluid" aria-hidden="true" />
            <span className="liquid-power-sheen" aria-hidden="true" />

            {transitionCount > 0 && !reducedMotion && (
              <motion.span
                key={`ripple-on-${transitionCount}`}
                className="liquid-power-ripple"
                aria-hidden="true"
                initial={{ opacity: 0.75, scale: 0.45 }}
                animate={{ opacity: 0, scale: 1.7 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            )}

            <span className="liquid-power-icon">
              <BriefcaseBusiness size={17} aria-hidden="true" />
            </span>
          </motion.button>
        </div>

        <span className="liquid-power-label">Hire me</span>
      </div>
    );
  }

  return (
    <motion.div
      className={`hire-portal-dock ${
        isPortalHovered ? "hire-portal-dock--hovered" : ""
      }`}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.9, y: 10 }}
      animate={
        reducedMotion
          ? { opacity: 1, scale: 1 }
          : {
              opacity: 1,
              scale: 1,
              y: [0, -3, 0],
            }
      }
      transition={
        reducedMotion
          ? { duration: 0.12 }
          : {
              opacity: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
            }
      }
    >
      <div className="hire-portal-halo" aria-hidden="true" />
      <div className="hire-portal-pulse" aria-hidden="true" />
      <div
        className="hire-portal-pulse hire-portal-pulse--delayed"
        aria-hidden="true"
      />

      <motion.button
        ref={buttonRef}
        type="button"
        className="hire-portal-btn floating-power-btn"
        onClick={() => {
          resetPortalPointer();
          onClick();
        }}
        onMouseEnter={() => setIsPortalHovered(true)}
        onMouseMove={handlePortalPointerMove}
        onMouseLeave={resetPortalPointer}
        onFocus={() => setIsPortalHovered(true)}
        onBlur={resetPortalPointer}
        aria-label="Click to Hire Me — open portfolio dashboard"
        aria-pressed={isPressed}
        whileHover={reducedMotion ? undefined : { scale: 1.06 }}
        whileTap={reducedMotion ? undefined : { scale: 0.94 }}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
      >
        <span className="hire-portal-rim" aria-hidden="true" />
        <span
          className="hire-portal-spotlight"
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle 92px at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(125, 211, 252, 0.36), transparent 72%)`,
          }}
        />
        <span className="hire-portal-sweep" aria-hidden="true" />
        <span className="hire-portal-sheen" aria-hidden="true" />

        {transitionCount > 0 && !reducedMotion && (
          <motion.span
            key={`ripple-off-${transitionCount}`}
            className="hire-portal-ripple"
            aria-hidden="true"
            initial={{ opacity: 0.75, scale: 0.6 }}
            animate={{ opacity: 0, scale: 1.8 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        )}

        <span className="hire-portal-text">Click to Hire Me</span>
      </motion.button>
    </motion.div>
  );
}
