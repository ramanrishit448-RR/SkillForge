import React from "react";
import { SignIn } from "@clerk/clerk-react";
import { FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "motion/react";

export function LoginModal({ onClose, setUser }) {
  const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
  const isConfigured = Boolean(
    publishableKey &&
    publishableKey.startsWith("pk_") &&
    !publishableKey.includes("xxxxxxxx")
  );

  if (!isConfigured) {
    return null;
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-xl px-4 p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-md my-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute -top-3 -right-3 z-50 p-2 rounded-full bg-[#181B26] border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-all shadow-xl"
            title="Close"
          >
            <FiX size={16} />
          </button>

          {/* Clerk Sign-in Component with SkillForge Custom Styling */}
          <div className="flex justify-center items-center w-full">
            <SignIn
              routing="hash"
              forceRedirectUrl="/dashboard"
              fallbackRedirectUrl="/dashboard"
              appearance={{
                layout: {
                  socialButtonsPlacement: "top",
                  logoPlacement: "none",
                },
                variables: {
                  colorPrimary: "#6366f1",
                  colorBackground: "#0E1017",
                  colorText: "#FFFFFF",
                  colorTextSecondary: "#94A3B8",
                  colorInputBackground: "#161924",
                  colorInputText: "#FFFFFF",
                  borderRadius: "0.85rem",
                },
                elements: {
                  card: "bg-[#0E1017]/95 backdrop-blur-2xl border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] rounded-3xl p-6 sm:p-8",
                  headerTitle: "text-white font-bold text-xl tracking-tight text-center",
                  headerSubtitle: "text-white/50 text-xs text-center",
                  socialButtonsBlockButton: "border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium transition-all py-2.5 rounded-xl",
                  socialButtonsBlockButtonText: "text-white text-sm font-medium",
                  dividerLine: "bg-white/10",
                  dividerText: "text-white/40 text-xs uppercase tracking-wider",
                  formButtonPrimary: "bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 hover:opacity-95 text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-indigo-500/25 transition-all text-sm",
                  formFieldLabel: "text-white/70 text-xs font-medium",
                  formFieldInput: "bg-[#161924] border border-white/10 text-white rounded-xl text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all",
                  footerActionLink: "text-indigo-400 hover:text-indigo-300 font-medium text-xs",
                  footer: "border-t border-white/10 pt-4 text-white/40 text-xs",
                },
              }}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default LoginModal;
