import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Toast = { id: number; message: string; type?: "success" | "error" | "info" };

let addToast: (message: string, type?: Toast["type"]) => void;
let removeToast: (id: number) => void;

export function showToast(message: string, type: Toast["type"] = "success") {
  addToast(message, type);
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  addToast = (message, type) => {
    const id = Date.now();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => removeToast(id), 3000);
  };
  removeToast = (id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  };

  const colors: Record<string, string> = {
    success: "bg-green-600",
    error: "bg-red-600",
    info: "bg-[#183fad]",
  };

  return (
    <div
      className="fixed z-[100] flex flex-col gap-2 max-w-[calc(100vw-2rem)] pointer-events-none"
      style={{
        bottom: "calc(4.75rem + env(safe-area-inset-bottom, 0px))",
        right: "max(1rem, env(safe-area-inset-right))",
      }}
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={`${colors[t.type || "success"]} text-white px-5 py-3 rounded-2xl shadow-lg text-sm font-medium backdrop-blur-sm pointer-events-auto`}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
