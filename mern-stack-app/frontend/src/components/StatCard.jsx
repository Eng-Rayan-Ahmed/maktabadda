import React from "react";
import * as Icons from "lucide-react";

export default function StatCard({ label, value, icon, accent = "forest", to }) {
  const Icon = Icons[icon] || Icons.BookOpen;
  return (
    <a
      href={to}
      className="catalog-card rounded-lg shadow-card p-5 flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-150 group"
    >
      <div className={`w-11 h-11 rounded-md bg-${accent}/10 flex items-center justify-center shrink-0`}>
        <Icon className={`w-5 h-5 text-${accent}`} strokeWidth={1.7} />
      </div>
      <div>
        <p className="font-display text-2xl text-ink leading-tight">{value}</p>
        <p className="text-xs uppercase tracking-wide text-ink/50 mt-0.5">{label}</p>
      </div>
    </a>
  );
}
