"use client";

import type { RefObject } from "react";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Power } from "lucide-react";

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
  const label = isOn ? "Hire me" : "Hire Me";
  const ariaLabel = isOn
    ? "Hire me — power off portfolio dashboard"
    : "Hire Me — power on portfolio dashboard";
  const title = isOn ? "Power off dashboard" : "Power on dashboard";

  return (
    <div
      className={`liquid-power-dock ${
        isOn ? "liquid-power-dock--on" : "liquid-power-dock--off"
      }`}
    >
      <div className="liquid-power-orb-wrap">
        <div className="liquid-power-halo" aria-hidden="true" />
        <div className="liquid-power-ring" aria-hidden="true" />
        <div className="liquid-power-ring-rim" aria-hidden="true" />

        <motion.button
          ref={buttonRef}
          type="button"
          className={`liquid-power-orb ${
            isOn ? "power-control-btn" : "floating-power-btn"
          }`}
          onClick={onClick}
          aria-label={ariaLabel}
          aria-pressed={isPressed}
          title={title}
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
              key={`ripple-${mode}-${transitionCount}`}
              className="liquid-power-ripple"
              aria-hidden="true"
              initial={{ opacity: 0.75, scale: 0.45 }}
              animate={{ opacity: 0, scale: 1.7 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          )}

          <motion.span
            key={`icon-${mode}`}
            className="liquid-power-icon"
            initial={
              reducedMotion ? false : { opacity: 0, scale: 0.72, rotate: -14 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={
              reducedMotion
                ? { duration: 0.12 }
                : { type: "spring", stiffness: 320, damping: 22 }
            }
          >
            {isOn ? (
              <BriefcaseBusiness size={17} aria-hidden="true" />
            ) : (
              <Power size={28} aria-hidden="true" />
            )}
          </motion.span>
        </motion.button>
      </div>

      <span className="liquid-power-label">{label}</span>
    </div>
  );
}
