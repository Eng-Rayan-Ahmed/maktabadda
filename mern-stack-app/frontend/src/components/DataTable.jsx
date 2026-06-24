import React from "react";
import { Pencil, Trash2, Inbox } from "lucide-react";

const accentText = {
  forest: "text-forest",
  maroon: "text-maroon",
  brass: "text-brass",
  ink: "text-ink",
};

function resolveRef(row, col) {
  const val = row[col.ref];
  if (val == null) return "—";
  if (typeof val === "object") return val[col.refLabel] ?? "—";
  return val;
}

export default function DataTable({ columns, rows, loading, onEdit, onDelete, accent = "forest", emptyLabel = "items" }) {
  if (loading) {
    return (
      <div className="catalog-card rounded-lg shadow-card p-10 flex flex-col items-center justify-center text-ink/40">
        <div className="w-6 h-6 border-2 border-ink/20 border-t-forest rounded-full animate-spin mb-3" />
        <p className="text-sm">Pulling the drawer open…</p>
      </div>
    );
  }

  if (!rows.length) {
    return (
      <div className="catalog-card rounded-lg shadow-card p-12 flex flex-col items-center justify-center text-center">
        <Inbox className="w-9 h-9 text-ink/20 mb-3" strokeWidth={1.4} />
        <p className="font-display text-lg text-ink/70">This drawer is empty</p>
        <p className="text-sm text-ink/45 mt-1">No {emptyLabel} have been catalogued yet.</p>
      </div>
    );
  }

  return (
    <div className="catalog-card rounded-lg shadow-card overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 font-medium text-ink/50 text-[11px] uppercase tracking-wide ${col.align === "right" ? "text-right" : ""}`}
                >
                  {col.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right text-ink/50 text-[11px] uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={row._id}
                className={`border-b border-line/70 last:border-0 hover:bg-paper2/60 transition-colors ${idx % 2 === 1 ? "bg-paper2/30" : ""}`}
              >
                {columns.map((col) => {
                  let content;
                  if (col.ref) content = resolveRef(row, col);
                  else content = row[col.key] ?? "—";

                  return (
                    <td
                      key={col.key}
                      className={`px-4 py-3 ${col.align === "right" ? "text-right" : ""} ${col.muted ? "text-ink/55" : "text-ink/85"} ${col.mono ? "font-mono-call" : ""}`}
                    >
                      {col.badge ? (
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-${accent}/10 ${accentText[accent]}`}>
                          {content}
                        </span>
                      ) : (
                        content
                      )}
                    </td>
                  );
                })}
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <button
                    onClick={() => onEdit(row)}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md text-ink/45 hover:text-forest hover:bg-forest/10 transition-colors mr-1"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(row)}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md text-ink/45 hover:text-maroon hover:bg-maroon/10 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
