import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

export default function TiltCard3D({
  children,
  className = "",
  intensity = 10,
  glowColor = "rgba(155, 77, 255, 0.24)",
  onClick,
}) {
  const cardRef = useRef(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rotateX = useSpring(rawX, { stiffness: 220, damping: 22, mass: 0.5 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 22, mass: 0.5 });

  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${mouseX}% ${mouseY}%, ${glowColor}, transparent 72%)`;

  const handleMouseMove = (event) => {
    const element = cardRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawX.set((0.5 - py) * intensity * 2);
    rawY.set((px - 0.5) * intensity * 2);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    mouseX.set(50);
    mouseY.set(50);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`tilt-card-3d ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="tilt-card-glare"
        style={{ background: glareBackground }}
        aria-hidden="true"
      />
      <div className="tilt-card-inner">{children}</div>
    </motion.div>
  );
}
