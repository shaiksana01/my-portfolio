import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  glowColor?: "purple" | "green" | "none";
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  enableTilt = true,
  glowColor = "none",
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse x within card
    const y = e.clientY - rect.top; // mouse y within card

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Maximum degrees of rotation
    const maxTilt = 8;
    const rotateX = ((centerY - y) / centerY) * maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      transition: "transform 0.1s ease-out",
    });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
      transition: "transform 0.5s ease-out",
    });
    setIsHovered(false);
  };

  const getGlowClass = () => {
    if (!isHovered) return "";
    if (glowColor === "purple") return "shadow-[0_0_25px_rgba(139,92,246,0.15)] border-accent-purple/30";
    if (glowColor === "green") return "shadow-[0_0_25px_rgba(34,197,94,0.15)] border-accent-green/30";
    return "";
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`glass-panel rounded-2xl p-6 relative overflow-hidden transition-shadow duration-300 ${getGlowClass()} ${className}`}
      {...props}
    >
      {/* Glossy Light Reflection Overlay */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-transparent mix-blend-overlay" />
      )}
      {children}
    </motion.div>
  );
};
export default GlassCard;
