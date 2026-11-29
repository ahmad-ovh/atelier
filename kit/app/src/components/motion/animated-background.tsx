import React, { Children, cloneElement, isValidElement, useId, useState } from "react";
import { AnimatePresence, motion, type Transition } from "motion/react";
import { cn } from "../../lib/utils";

type AnimatedBackgroundProps = {
  children: React.ReactElement<{ "data-id": string }>[] | React.ReactElement<{ "data-id": string }>;
  defaultValue?: string;
  onValueChange?: (id: string | null) => void;
  className?: string;
  transition?: Transition;
  enableHover?: boolean;
};

export function AnimatedBackground({
  children,
  defaultValue,
  onValueChange,
  className,
  transition = { type: "spring", bounce: 0.2, duration: 0.35 },
  enableHover = true,
}: AnimatedBackgroundProps) {
  const [activeId, setActiveId] = useState<string | null>(defaultValue ?? null);
  const uid = useId();

  const handleSet = (id: string | null) => {
    setActiveId(id);
    onValueChange?.(id);
  };

  return (
    <>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child;
        const id = (child.props as { "data-id"?: string })["data-id"];
        if (!id) return child;
        const isActive = activeId === id;
        const interactionProps = enableHover
          ? { onMouseEnter: () => handleSet(id), onMouseLeave: () => handleSet(defaultValue ?? null) }
          : { onClick: () => handleSet(id) };

        return cloneElement(
          child as React.ReactElement<Record<string, unknown>>,
          {
            key: index,
            className: cn("relative inline-flex", (child.props as { className?: string }).className),
            "data-checked": isActive ? "true" : "false",
            ...interactionProps,
          },
          <>
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  layoutId={`ab-${uid}`}
                  className={cn("absolute inset-0 rounded-md bg-secondary", className)}
                  transition={transition}
                  initial={{ opacity: enableHover ? 0 : 1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </AnimatePresence>
            <span className="relative z-10 inline-flex items-center">{(child.props as { children?: React.ReactNode }).children}</span>
          </>
        );
      })}
    </>
  );
}
