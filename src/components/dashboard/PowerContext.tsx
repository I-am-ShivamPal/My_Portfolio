"use client";

import {
  createContext,
  type ReactNode,
  type RefObject,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";

interface PowerContextValue {
  isPoweredOn: boolean;
  transitionCount: number;
  powerOn: () => void;
  powerOff: () => void;
  togglePower: () => void;
  shellTriggerRef: RefObject<HTMLButtonElement | null>;
  floatingTriggerRef: RefObject<HTMLButtonElement | null>;
}

const PowerContext = createContext<PowerContextValue | null>(null);

export function PowerProvider({ children }: { children: ReactNode }) {
  const [isPoweredOn, setIsPoweredOn] = useState(false);
  const [transitionCount, setTransitionCount] = useState(0);
  const shellTriggerRef = useRef<HTMLButtonElement | null>(null);
  const floatingTriggerRef = useRef<HTMLButtonElement | null>(null);

  const powerOn = useCallback(() => {
    setIsPoweredOn((prev) => {
      if (prev) return prev;
      setTransitionCount((c) => c + 1);
      return true;
    });
  }, []);

  const powerOff = useCallback(() => {
    setIsPoweredOn((prev) => {
      if (!prev) return prev;
      setTransitionCount((c) => c + 1);
      return false;
    });
  }, []);

  const togglePower = useCallback(() => {
    setIsPoweredOn((prev) => {
      setTransitionCount((c) => c + 1);
      return !prev;
    });
  }, []);

  const value = useMemo(
    () => ({
      isPoweredOn,
      transitionCount,
      powerOn,
      powerOff,
      togglePower,
      shellTriggerRef,
      floatingTriggerRef,
    }),
    [isPoweredOn, transitionCount, powerOn, powerOff, togglePower]
  );

  return (
    <MotionConfig reducedMotion="user">
      <PowerContext.Provider value={value}>{children}</PowerContext.Provider>
    </MotionConfig>
  );
}

export function usePowerControl(): PowerContextValue {
  const ctx = useContext(PowerContext);
  if (!ctx) {
    throw new Error("usePowerControl must be used within a PowerProvider");
  }
  return ctx;
}
