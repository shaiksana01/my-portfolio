import React from "react";
import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="inline-block"
      >
        <h2 className="text-3xl md:text-5xl font-bold font-heading text-text-primary pb-2">
          {title}
        </h2>
        {/* Animated Gradient Underline */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "60px" }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="h-1 bg-gradient-to-r from-accent-purple to-accent-green rounded-full"
        />
      </motion.div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-text-secondary mt-3 max-w-2xl text-sm md:text-base font-body"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
export default SectionTitle;
