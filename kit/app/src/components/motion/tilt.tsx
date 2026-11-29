import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "../../lib/utils";

export function Tilt({
  children,
  className,
  rotationFactor = 8,
}: {
  children: React.ReactNode;
  className?: string;
  rotationFactor?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 24 });
  const sy = useSpring(y, { stiffness: 240, damping: 24 });
  const transform = useMotionTemplate`perspective(900px) rotateX(${sx}deg) rotateY(${sy}deg)`;

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      style={{ transformStyle: "preserve-3d", transform }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        x.set(-py * rotationFactor);
        y.set(px * rotationFactor);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
