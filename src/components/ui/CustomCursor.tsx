"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "pointer" | "inspect" | "run" | "drag";

const LABEL_MAP: Record<CursorVariant, string> = {
  default: "",
  pointer: "",
  inspect: "INSPECT ↗",
  run: "RUN ▸",
  drag: "FILTER",
};

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setVariant("default");
        return;
      }

      const customTarget = target.closest<HTMLElement>("[data-cursor]");
      if (customTarget) {
        const nextVariant = customTarget.dataset.cursor as CursorVariant;
        if (nextVariant in LABEL_MAP) {
          setVariant(nextVariant);
          return;
        }
      }

      const interactive = target.closest(
        "a, button, input, textarea, select, [role='button']"
      );
      setVariant(interactive ? "pointer" : "default");
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isPill = variant === "inspect" || variant === "run" || variant === "drag";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[130] overflow-hidden"
    >
      {/* Precise lead dot */}
      {!isPill && (
        <motion.div
          style={{ x: mouseX, y: mouseY }}
          className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent"
        />
      )}

      {/* Smooth trailing reticle / context pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isPill ? 92 : variant === "pointer" ? 38 : 26,
          height: isPill ? 28 : variant === "pointer" ? 38 : 26,
          marginLeft: isPill ? -46 : variant === "pointer" ? -19 : -13,
          marginTop: isPill ? -14 : variant === "pointer" ? -19 : -13,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-colors ${
          isPill
            ? "border-accent bg-accent font-mono text-[10px] font-semibold tracking-wider text-accent-ink shadow-md"
            : variant === "pointer"
              ? "border-accent/80 bg-accent-soft"
              : "border-ink/35 bg-transparent"
        }`}
      >
        {isPill ? LABEL_MAP[variant] : null}
      </motion.div>
    </div>
  );
}
