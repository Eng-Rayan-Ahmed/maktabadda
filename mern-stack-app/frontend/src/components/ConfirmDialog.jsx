import React from "react";
import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({ open, title, message, onConfirm, onCancel, loading }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={onCancel} />
      <div className="relative w-full max-w-sm bg-paper catalog-card rounded-lg shadow-card p-6 animate-fadeUp">
        <div className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center mb-3">
          <AlertTriangle className="w-5 h-5 text-maroon" />
        </div>
        <h3 className="font-display text-lg text-ink mb-1">{title}</h3>
        <p className="text-sm text-ink/60 mb-5">{message}</p>
        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded-md text-ink/70 hover:bg-ink/5 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-4 py-2 text-sm rounded-md bg-maroon text-paper hover:bg-maroon/90 transition-colors disabled:opacity-60"
          >
            {loading ? "Removing…" : "Remove"}
          </button>
        </div>
      </div>
    </div>
  );
}
