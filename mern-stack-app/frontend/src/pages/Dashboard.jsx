import React, { useEffect, useState } from "react";
import { resourceOrder, resources } from "../config/resources.js";
import { listResource, buildListParams } from "../api/resources.js";
import StatCard from "../components/StatCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Stamp } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const visible = resourceOrder.filter((k) => k !== "users" || user?.role === "Admin");
    Promise.all(
      visible.map(async (key) => {
        const cfg = resources[key];
        try {
          const { data } = await listResource(cfg.endpoint, buildListParams({ page: 1, limit: 1 }));
          return [key, data?.data?.totalDocs ?? 0];
        } catch {
          return [key, "—"];
        }
      })
    ).then((entries) => {
      setCounts(Object.fromEntries(entries));
      setLoading(false);
    });
  }, [user]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="animate-fadeUp">
      <div className="mb-8 flex items-start gap-3">
        <div className="w-12 h-12 rounded-full bg-brass/15 flex items-center justify-center shrink-0">
          <Stamp className="w-5.5 h-5.5 text-brass" strokeWidth={1.6} />
        </div>
        <div>
          <h1 className="font-display text-3xl text-ink">{greeting}, {user?.name?.split(" ")[0]}</h1>
          <p className="text-ink/50 mt-1">Here's what's currently catalogued across every drawer.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resourceOrder
          .filter((k) => k !== "users" || user?.role === "Admin")
          .map((key) => {
            const cfg = resources[key];
            return (
              <StatCard
                key={key}
                label={cfg.label}
                value={loading ? "···" : counts[key]}
                icon={cfg.icon}
                accent={cfg.accent}
                to={`/${key}`}
              />
            );
          })}
      </div>

      <div className="mt-10 catalog-card rounded-lg shadow-card p-6">
        <h2 className="font-display text-lg text-ink mb-2">How the catalog fits together</h2>
        <p className="text-sm text-ink/60 leading-relaxed max-w-2xl">
          A <span className="font-medium text-ink">Location</span> contains <span className="font-medium text-ink">Libraries</span>,
          each library holds <span className="font-medium text-ink">Cabinets</span>, and every cabinet is divided into numbered{" "}
          <span className="font-medium text-ink">Shelves</span>. Separately, every <span className="font-medium text-ink">Book</span> belongs
          to a <span className="font-medium text-ink">Category</span> and is split into <span className="font-medium text-ink">Volumes</span>.
          A <span className="font-medium text-ink">Placement</span> is the record that ties a specific volume to the exact shelf it sits on.
        </p>
      </div>
    </div>
  );
}
