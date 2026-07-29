import React, { useState } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { Mail, Phone, MapPin, Copy, Check, Send, AlertCircle } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import Button from "./Button";
import { siteConfig } from "../config/siteConfig";

interface IFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto remove toast after 3.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IFormInput>();

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    setIsSubmitting(true);
    
    // Emulate sending pipeline (e.g. EmailJS connection delay)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      console.log("Contact form payload submitted successfully:", data);
      addToast("Your message was sent successfully! I will reach out soon.", "success");
      reset();
    } catch (err) {
      addToast("Failed to deliver message. Please contact via direct email.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.personalInfo.email);
    setCopied(true);
    addToast("Email copied to clipboard!", "info");
    setTimeout(() => setCopied(false), 2500);
  };

  const contactDetails = [
    { 
      icon: <Mail className="w-5 h-5" />, 
      label: "Email Address", 
      value: siteConfig.personalInfo.email,
      action: handleCopyEmail,
      actionIcon: copied ? <Check className="w-4 h-4 text-accent-green" /> : <Copy className="w-4 h-4 text-text-muted hover:text-accent-purple" />,
      tooltip: "Copy Email"
    },
    { 
      icon: <Phone className="w-5 h-5" />, 
      label: "Phone Number", 
      value: siteConfig.personalInfo.phone,
      href: `tel:${siteConfig.personalInfo.phone}` 
    },
    { 
      icon: <MapPin className="w-5 h-5" />, 
      label: "Location", 
      value: siteConfig.personalInfo.location 
    },
  ];

  return (
    <section id="contact" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Get In Touch" subtitle="Message me for opportunities, collaborations, or simply to say hello." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto text-left">
          {/* Left Column: Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-heading font-extrabold text-2xl text-white">Contact Info</h3>
            <p className="font-body text-sm md:text-base text-text-secondary">
              Feel free to reach out using the contact options here or by sending a message through the form.
            </p>

            <div className="space-y-4">
              {contactDetails.map((detail, idx) => (
                <div 
                  key={idx}
                  className="glass-panel rounded-2xl p-4 flex items-center justify-between border border-white/5 hover:border-white/10 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-purple/10 border border-accent-purple/15 flex items-center justify-center text-accent-purple flex-shrink-0">
                      {detail.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider block">{detail.label}</span>
                      {detail.href ? (
                        <a href={detail.href} className="text-sm font-semibold text-white hover:text-accent-purple transition-colors">
                          {detail.value}
                        </a>
                      ) : (
                        <span className="text-sm font-semibold text-white">{detail.value}</span>
                      )}
                    </div>
                  </div>
                  {detail.action && (
                    <button 
                      onClick={detail.action} 
                      className="p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                      title={detail.tooltip}
                    >
                      {detail.actionIcon}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Social coordinates block */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-bold font-heading tracking-widest text-text-muted uppercase block">Connect Elsewhere</span>
              <div className="flex gap-3">
                <a
                  href={siteConfig.personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/2 border border-white/5 text-xs text-text-secondary hover:text-white hover:border-accent-purple/35 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={siteConfig.personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/2 border border-white/5 text-xs text-text-secondary hover:text-white hover:border-accent-purple/35 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hook Form Contact container */}
          <div className="lg:col-span-7">
            <GlassCard glowColor="purple" className="border-accent-purple/15 bg-bg-secondary/25 p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name input */}
                <div className="relative w-full">
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder=" "
                    className={`peer w-full bg-white/[0.015] border rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-all duration-300 placeholder-shown:placeholder-transparent focus:bg-white/[0.035] ${
                      errors.name ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent-purple"
                    }`}
                    {...register("name", { required: "Full name is required" })}
                  />
                  <label 
                    htmlFor="name" 
                    className="absolute left-4 top-3.5 text-xs md:text-sm text-text-muted pointer-events-none transition-all duration-300 origin-left transform scale-75 -translate-y-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-accent-purple"
                  >
                    Full Name
                  </label>
                  {errors.name && (
                    <span className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Email input */}
                <div className="relative w-full">
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder=" "
                    className={`peer w-full bg-white/[0.015] border rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-all duration-300 placeholder-shown:placeholder-transparent focus:bg-white/[0.035] ${
                      errors.email ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent-purple"
                    }`}
                    {...register("email", { 
                      required: "Email is required", 
                      pattern: { value: /^\S+@\S+$/i, message: "Invalid email syntax" } 
                    })}
                  />
                  <label 
                    htmlFor="email" 
                    className="absolute left-4 top-3.5 text-xs md:text-sm text-text-muted pointer-events-none transition-all duration-300 origin-left transform scale-75 -translate-y-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-accent-purple"
                  >
                    Email Address
                  </label>
                  {errors.email && (
                    <span className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email.message}
                    </span>
                  )}
                </div>

                {/* Subject input */}
                <div className="relative w-full">
                  <input
                    type="text"
                    id="subject"
                    required
                    placeholder=" "
                    className={`peer w-full bg-white/[0.015] border rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-all duration-300 placeholder-shown:placeholder-transparent focus:bg-white/[0.035] ${
                      errors.subject ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent-purple"
                    }`}
                    {...register("subject", { required: "Subject is required" })}
                  />
                  <label 
                    htmlFor="subject" 
                    className="absolute left-4 top-3.5 text-xs md:text-sm text-text-muted pointer-events-none transition-all duration-300 origin-left transform scale-75 -translate-y-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-accent-purple"
                  >
                    Subject
                  </label>
                  {errors.subject && (
                    <span className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.subject.message}
                    </span>
                  )}
                </div>

                {/* Message input */}
                <div className="relative w-full">
                  <textarea
                    id="message"
                    required
                    placeholder=" "
                    rows={4}
                    className={`peer w-full bg-white/[0.015] border rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-all duration-300 placeholder-shown:placeholder-transparent focus:bg-white/[0.035] resize-none ${
                      errors.message ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-accent-purple"
                    }`}
                    {...register("message", { required: "Message content is required" })}
                  />
                  <label 
                    htmlFor="message" 
                    className="absolute left-4 top-3.5 text-xs md:text-sm text-text-muted pointer-events-none transition-all duration-300 origin-left transform scale-75 -translate-y-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-accent-purple"
                  >
                    Message
                  </label>
                  {errors.message && (
                    <span className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.message.message}
                    </span>
                  )}
                </div>

                <Button
                  type="submit"
                  variant={isSubmitting ? "disabled" : "primary"}
                  className="w-full py-3.5 flex justify-center"
                  icon={<Send className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />}
                >
                  {isSubmitting ? "Sending Connection..." : "Send Message"}
                </Button>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Toast notifications layout portal */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium animate-slide-up bg-bg-secondary ${
              toast.type === "success" 
                ? "border-accent-green text-accent-green" 
                : toast.type === "error" 
                ? "border-red-500 text-red-400" 
                : "border-accent-purple text-accent-purple"
            }`}
          >
            <span>
              {toast.type === "success" ? "✓" : toast.type === "error" ? "⚠" : "ℹ"}
            </span>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Contact;
