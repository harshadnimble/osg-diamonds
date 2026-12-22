"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, X, AlertCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ToastStack() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2.5 max-w-[340px] w-[calc(100vw-3rem)] pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto bg-[#222222] text-[#FAF8F3] px-4 py-3.5 border border-[#B99A62]/30 shadow-lg flex items-start gap-3"
          >
            <span className="mt-0.5 text-[#B99A62]">
              {toast.type === "success" && <Check className="w-4 h-4" />}
              {toast.type === "info" && <Info className="w-4 h-4" />}
              {toast.type === "error" && <AlertCircle className="w-4 h-4 text-red-400" />}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] tracking-[0.08em] uppercase font-medium">
                {toast.title}
              </p>
              {toast.description && (
                <p className="text-[12px] text-[#FAF8F3]/75 mt-0.5 truncate">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              aria-label="Dismiss notification"
              onClick={() => dismissToast(toast.id)}
              className="text-[#FAF8F3]/50 hover:text-[#FAF8F3]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
