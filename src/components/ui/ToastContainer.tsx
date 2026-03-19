"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useUIStore } from "@/lib/uiStore";
import { CheckCircle2, AlertTriangle, Info, X, AlertCircle } from "lucide-react";

const ICONS = {
  success: <CheckCircle2 className="w-4 h-4 text-attain shrink-0" />,
  error: <AlertCircle className="w-4 h-4 text-alert shrink-0" />,
  info: <Info className="w-4 h-4 text-brand shrink-0" />,
  warning: <AlertTriangle className="w-4 h-4 text-aurora shrink-0" />,
};

export function ToastContainer() {
  const { toasts, removeToast } = useUIStore();

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[200] flex flex-col gap-3 items-stretch pointer-events-none sm:left-auto sm:right-6 sm:w-[380px]">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            role={toast.type === "error" ? "alert" : "status"}
            className={`flex items-start gap-3 px-4 py-3 bg-cosmic pointer-events-auto ${
              toast.type === "error"
                ? "border-l-4 border-l-alert border-y border-r border-ink-ghost"
                : toast.type === "success"
                  ? "border-l-4 border-l-attain border-y border-r border-ink-ghost"
                  : toast.type === "warning"
                    ? "border-l-4 border-l-warn border-y border-r border-ink-ghost"
                    : "border-l-4 border-l-brand border-y border-r border-ink-ghost"
            }`}
          >
            {ICONS[toast.type]}
            <div className="flex-1">
              <span className="text-ink text-sm font-normal block leading-relaxed">{toast.message}</span>
              {toast.type === "error" && (
                <span className="mt-1 block text-[10px] font-mono uppercase tracking-widest text-alert/70">
                  Review and retry
                </span>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-ink-tertiary hover:text-ink transition-colors ml-2 shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
