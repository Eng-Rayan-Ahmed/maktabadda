import React, { useState } from "react";
import { Menu, LogOut, Stamp } from "lucide-react";
import Sidebar from "./Sidebar.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-paper text-ink font-body">
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-paper/90 backdrop-blur border-b border-line">
          <div className="flex items-center justify-between px-4 lg:px-8 py-3.5">
            <button
              className="lg:hidden p-2 -ml-2 text-ink/70"
              onClick={() => setOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden lg:flex items-center gap-2 text-ink/50 text-sm">
              <Stamp className="w-4 h-4 text-brass" />
              <span>Issued to the catalog desk</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium leading-tight">{user?.name}</p>
                <p className="text-[11px] text-ink/50 leading-tight">{user?.role}</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-forest text-paper flex items-center justify-center font-display text-sm">
                {user?.name?.[0]?.toUpperCase() || "?"}
              </div>
              <button
                onClick={handleLogout}
                title="Sign out"
                className="p-2 rounded-md text-ink/50 hover:text-maroon hover:bg-maroon/10 transition-colors"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 lg:px-8 py-6 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
