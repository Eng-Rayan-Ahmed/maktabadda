import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid, MapPin, Library, Archive, Rows3, Tags, BookOpen,
  BookCopy, MapPinned, Users, BookMarked,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const icons = {
  LayoutGrid, MapPin, Library, Archive, Rows3, Tags, BookOpen, BookCopy, MapPinned, Users,
};

const nav = [
  { to: "/", label: "Overview", icon: "LayoutGrid", end: true },
  { to: "/locations", label: "Locations", icon: "MapPin" },
  { to: "/libraries", label: "Libraries", icon: "Library" },
  { to: "/cabinets", label: "Cabinets", icon: "Archive" },
  { to: "/shelves", label: "Shelves", icon: "Rows3" },
  { to: "/categories", label: "Categories", icon: "Tags" },
  { to: "/books", label: "Books", icon: "BookOpen" },
  { to: "/volumes", label: "Volumes", icon: "BookCopy" },
  { to: "/book-placements", label: "Placements", icon: "MapPinned" },
];

export default function Sidebar({ open, onClose }) {
  const { isAdmin } = useAuth();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:static z-40 top-0 left-0 h-full w-64 bg-forest2 text-paper transition-transform duration-200
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 flex flex-col`}
      >
        <div className="px-6 py-6 border-b border-white/10 flex items-center gap-3">
          <BookMarked className="w-7 h-7 text-brass" strokeWidth={1.6} />
          <div>
            <p className="font-display text-lg leading-tight tracking-wide">Maktabadda</p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-paper/50">Library Catalog</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-thin">
          <p className="px-3 text-[11px] uppercase tracking-[0.18em] text-paper/40 mb-2">Catalog</p>
          {nav.map((item) => {
            const Icon = icons[item.icon];
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-md mb-1 text-sm transition-colors
                  ${isActive ? "bg-brass/20 text-brass font-medium" : "text-paper/75 hover:bg-white/5 hover:text-paper"}`
                }
              >
                <Icon className="w-4 h-4" strokeWidth={1.8} />
                {item.label}
              </NavLink>
            );
          })}

          {isAdmin && (
            <>
              <p className="px-3 text-[11px] uppercase tracking-[0.18em] text-paper/40 mb-2 mt-6">Administration</p>
              <NavLink
                to="/users"
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-md mb-1 text-sm transition-colors
                  ${isActive ? "bg-brass/20 text-brass font-medium" : "text-paper/75 hover:bg-white/5 hover:text-paper"}`
                }
              >
                <Users className="w-4 h-4" strokeWidth={1.8} />
                Users
              </NavLink>
            </>
          )}
        </nav>

        <div className="px-6 py-4 border-t border-white/10 text-[11px] text-paper/40">
          Card Catalog System — v1.0
        </div>
      </aside>
    </>
  );
}
