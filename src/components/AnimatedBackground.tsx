import React from "react";

export const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
      {/* Ambient Grid Mesh */}
      <div 
        className="absolute inset-0 w-full h-full opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px"
        }}
      />

      {/* Floating Aurora Blobs */}
      <div className="absolute top-[-10%] right-[10%] w-[500px] h-[500px] rounded-full bg-accent-purple/20 blur-[140px] animate-aurora-float" style={{ animationDuration: "25s" }} />
      <div className="absolute bottom-[-10%] left-[10%] w-[450px] h-[450px] rounded-full bg-accent-green/10 blur-[140px] animate-aurora-float" style={{ animationDuration: "18s" }} />
    </div>
  );
};
export default AnimatedBackground;
