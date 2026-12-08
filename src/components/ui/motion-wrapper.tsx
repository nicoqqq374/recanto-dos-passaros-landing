"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface MotionFadeProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export function MotionFade({
  children,
  delay = 0,
  direction = "up",
  className = "",
  ...props
}: MotionFadeProps) {
  const getInitialTransform = () => {
    switch (direction) {
      case "up":
        return "translateY(20px)";
      case "down":
        return "translateY(-20px)";
      case "left":
        return "translateX(20px)";
      case "right":
        return "translateX(-20px)";
      default:
        return "translate3d(0, 0, 0)";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, transform: getInitialTransform(), filter: "blur(3px)" }}
      whileInView={{ opacity: 1, transform: "translate3d(0, 0, 0)", filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
