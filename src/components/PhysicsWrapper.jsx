import { animate, motion, useMotionTemplate, useMotionValue } from "framer-motion";
import React, { useEffect } from "react";

/**
 * Wraps a component to provide a floating/parallax "Antigravity" effect
 * based on mouse movement relative to the center of the screen.
 */
export default function PhysicsWrapper({ children, sensitivity = 15, className = "" }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * sensitivity;
      const y = (clientY / innerHeight - 0.5) * sensitivity;
      
      animate(mouseX, x, { type: "tween", ease: "easeOut", duration: 0.5 });
      animate(mouseY, y, { type: "tween", ease: "easeOut", duration: 0.5 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, sensitivity]);

  const transform = useMotionTemplate`translate(${mouseX}px, ${mouseY}px)`;

  return (
    <motion.div style={{ transform }} className={`animate-float ${className}`}>
      {children}
    </motion.div>
  );
}
