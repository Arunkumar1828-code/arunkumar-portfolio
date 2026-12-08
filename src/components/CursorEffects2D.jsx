import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function CursorEffects2D() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [cursor, setCursor] = useState({ x: -500, y: -500, active: false });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const onMove = (event) => {
      setCursor({ x: event.clientX, y: event.clientY, active: true });
    };

    const onLeave = () => {
      setCursor((prev) => ({ ...prev, active: false }));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX }}
        aria-hidden="true"
      />
      <div
        className={`cursor-spotlight ${cursor.active ? "is-visible" : ""}`}
        style={{
          transform: `translate3d(${cursor.x - 210}px, ${cursor.y - 210}px, 0)`,
        }}
        aria-hidden="true"
      />
    </>
  );
}
