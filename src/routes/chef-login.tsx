import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { dishes, reviews } from "@/lib/data";
import { Star } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/chef-login")({
  head: () => ({
    meta: [
      { title: "Chef Sign in — Amma's Kitchen" },
      { name: "description", content: "Chefs: manage today's menu, see orders and ratings." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ChefLogin,
});

const weekOrders = [
  { day: "Mon", orders: 12 },
  { day: "Tue", orders: 18 },
  { day: "Wed", orders: 15 },
  { day: "Thu", orders: 22 },
  { day: "Fri", orders: 28 },
  { day: "Sat", orders: 34 },
  { day: "Sun", orders: 26 },
];

function ChefLogin() {
  const [signed, setSigned] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [todayMenu, setTodayMenu] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(dishes.slice(0, 4).map((d) => [d.id, true])),
  );

  if (!signed) {
    return (
      <div className="container-page py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-border bg-card p-8 shadow-warm">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">Chef sign in</div>
          <h1 className="mt-1 font-display text-3xl font-semibold">Welcome back, Amma</h1>
          <div className="mt-6 space-y-4">
            <div className="space-y-1.5"><Label>Chef name</Label><Input value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Mobile number</Label><Input inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          </div>
          <Button className="mt-6 w-full" onClick={() => setSigned(true)}>Sign in</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-12">
      <div className="text-xs font-semibold uppercase tracking-widest text-primary">Chef dashboard</div>
      <h1 className="mt-1 font-display text-3xl font-semibold">Namaste, {name || "Lakshmi Amma"} 🙏</h1>
      <p className="mt-1 text-muted-foreground">You have 8 orders in the queue for today's lunch window.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          { l: "Today's orders", v: "24" },
          { l: "Avg rating", v: "4.9★" },
          { l: "Earnings this week", v: "₹18,420" },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="text-sm text-muted-foreground">{s.l}</div>
            <div className="mt-1 font-display text-2xl font-semibold">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold">Today's menu checklist</h2>
          <p className="text-xs text-muted-foreground">Toggle what you're cooking today.</p>
          <div className="mt-4 space-y-2">
            {dishes.map((d) => (
              <label key={d.id} className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm">
                <Checkbox checked={!!todayMenu[d.id]} onCheckedChange={(v) => setTodayMenu((t) => ({ ...t, [d.id]: !!v }))} />
                <img src={d.image} alt={d.name} className="h-10 w-10 rounded-md object-cover" />
                <span className="flex-1">{d.name}</span>
                <span className="text-muted-foreground">₹{d.price}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold">Orders this week</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekOrders}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                <Bar dataKey="orders" fill="var(--primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <h2 className="mt-10 font-display text-2xl font-semibold">Recent ratings by customers</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {reviews.map((r) => (
          <div key={r.name} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-1 text-accent">
              {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}
            </div>
            <p className="mt-2 text-sm">"{r.text}"</p>
            <div className="mt-2 text-xs text-muted-foreground">— {r.name} · on {r.dish}</div>
          </div>
        ))}
      </div>

      <button className="mt-8 text-sm text-muted-foreground hover:text-destructive" onClick={() => setSigned(false)}>Sign out</button>
    </div>
  );
}
