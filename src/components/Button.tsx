import React from "react";
import { motion } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "disabled";
  href?: string;
  download?: boolean | string;
  icon?: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  href,
  download,
  icon,
  className = "",
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-body font-semibold text-sm rounded-xl transition-all duration-300 gap-2 cursor-pointer relative overflow-hidden select-none px-6 py-3";
  
  const variants = {
    primary: "bg-gradient-to-r from-accent-purple to-accent-green text-white shadow-[0_4px_20px_-5px_rgba(139,92,246,0.4)] hover:shadow-[0_6px_25px_rgba(34,197,94,0.4)] hover:-translate-y-0.5",
    secondary: "bg-white/5 border border-white/10 hover:border-white/20 text-white backdrop-blur-md hover:bg-white/10 hover:-translate-y-0.5",
    outline: "bg-transparent border border-accent-purple text-white hover:bg-accent-purple/10 hover:shadow-[0_0_15px_rgba(139,92,246,0.15)] hover:-translate-y-0.5",
    disabled: "bg-white/2 border border-white/5 text-text-muted cursor-not-allowed opacity-50",
  };

  const currentStyle = `${baseStyles} ${variants[variant]} ${className}`;

  const renderContent = () => (
    <>
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10 w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
      
      {/* Hover Shine Element */}
      {variant !== "disabled" && (
        <span className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
      )}
    </>
  );

  if (href) {
    if (download) {
      return (
        <a 
          href={href} 
          download={download} 
          className={currentStyle}
          style={{ textDecoration: "none" }}
        >
          {renderContent()}
        </a>
      );
    }
    return (
      <a 
        href={href} 
        className={currentStyle}
        style={{ textDecoration: "none" }}
      >
        {renderContent()}
      </a>
    );
  }

  return (
    <motion.button
      whileTap={variant !== "disabled" ? { scale: 0.98 } : {}}
      className={currentStyle}
      disabled={variant === "disabled"}
      {...(props as any)}
    >
      {renderContent()}
    </motion.button>
  );
};
export default Button;
