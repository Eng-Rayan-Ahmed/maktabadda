import React from "react";

export default function FormField({ field, value, onChange, options = [], error, disabled }) {
  const baseClass =
    "w-full rounded-md border border-line bg-white/70 px-3 py-2 text-sm text-ink placeholder:text-ink/35 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed";

  const handle = (val) => onChange(field.name, val);

  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-wide text-ink/55 mb-1.5">
        {field.label} {field.required && <span className="text-maroon">*</span>}
      </label>

      {field.type === "textarea" && (
        <textarea
          className={baseClass}
          rows={3}
          placeholder={field.placeholder}
          value={value ?? ""}
          disabled={disabled}
          onChange={(e) => handle(e.target.value)}
        />
      )}

      {field.type === "select" && (
        <select
          className={baseClass}
          value={value ?? ""}
          disabled={disabled}
          onChange={(e) => handle(e.target.value)}
        >
          <option value="">Select {field.label.toLowerCase()}…</option>
          {(field.options || options).map((opt) =>
            typeof opt === "string" ? (
              <option key={opt} value={opt}>{opt}</option>
            ) : (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            )
          )}
        </select>
      )}

      {(field.type === "text" || field.type === "email" || field.type === "password" || field.type === "number") && (
        <input
          type={field.type}
          className={baseClass}
          placeholder={field.placeholder}
          value={value ?? ""}
          min={field.min}
          disabled={disabled}
          onChange={(e) => handle(field.type === "number" ? e.target.value : e.target.value)}
        />
      )}

      {error && <p className="text-xs text-maroon mt-1">{error}</p>}
    </div>
  );
}
