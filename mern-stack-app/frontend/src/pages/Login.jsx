import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BookMarked, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(email, password);
      if (res.status) {
        toast.success(`Welcome back, ${res.data.user.name.split(" ")[0]}`);
        navigate(location.state?.from || "/", { replace: true });
      } else {
        toast.error(res.message || "Invalid email or password");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not sign in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-forest2 flex items-center justify-center p-4 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 27px, #fff 27px, #fff 28px)",
        }}
      />
      <div className="relative w-full max-w-sm">
        <div className="flex flex-col items-center mb-7">
          <div className="w-14 h-14 rounded-full bg-brass/15 flex items-center justify-center mb-4">
            <BookMarked className="w-7 h-7 text-brass" strokeWidth={1.6} />
          </div>
          <h1 className="font-display text-3xl text-paper tracking-wide">Maktabadda</h1>
          <p className="text-paper/50 text-sm mt-1">Sign in to the library catalog</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-paper rounded-lg shadow-card p-7 animate-fadeUp"
        >
          <div className="mb-4">
            <label className="block text-xs font-medium uppercase tracking-wide text-ink/55 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@maktabadda.so"
              className="w-full rounded-md border border-line bg-white/70 px-3 py-2.5 text-sm text-ink placeholder:text-ink/35"
            />
          </div>
          <div className="mb-6">
            <label className="block text-xs font-medium uppercase tracking-wide text-ink/55 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-md border border-line bg-white/70 px-3 py-2.5 text-sm text-ink placeholder:text-ink/35"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-forest text-paper rounded-md py-2.5 text-sm font-medium hover:bg-forest2 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Checking the ledger…" : "Sign in"}
          </button>
        </form>

        <p className="text-center text-paper/35 text-xs mt-6">
          Card Catalog System — for librarians &amp; staff only
        </p>
      </div>
    </div>
  );
}
