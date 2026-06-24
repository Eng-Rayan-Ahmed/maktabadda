import React from "react";
import { X } from "lucide-react";

export default function Modal({ open, onClose, title, subtitle, children, wide = false }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className={`relative w-full ${wide ? "max-w-2xl" : "max-w-md"} bg-paper catalog-card rounded-lg shadow-card animate-fadeUp max-h-[90vh] overflow-y-auto scrollbar-thin`}
      >
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-line">
          <div>
            <h3 className="font-display text-xl text-ink">{title}</h3>
            {subtitle && <p className="text-sm text-ink/50 mt-0.5">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-ink/40 hover:text-ink hover:bg-ink/5 transition-colors"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
