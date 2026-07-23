import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, ShoppingBag, Clock, MapPin } from "lucide-react";
import { toast } from "sonner";
import { dishes } from "@/lib/data";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Amma's Kitchen" },
      { name: "description", content: "Sign in to see your saved dishes, favorites and past orders." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", gender: "", location: "" });

  if (signedIn) {
    return (
      <div className="container-page py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary">Customer</div>
            <h1 className="mt-1 font-display text-3xl font-semibold">Welcome, {form.name || "friend"} 🙏</h1>
            <p className="mt-1 text-sm text-muted-foreground inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {form.location || "Hyderabad"}
            </p>
          </div>
          <Link to="/menu"><Button>Order lunch</Button></Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { icon: Heart, label: "Favorites", n: 4 },
            { icon: ShoppingBag, label: "Saved items", n: 2 },
            { icon: Clock, label: "Past orders", n: 12 },
          ].map(({ icon: Icon, label, n }) => (
            <div key={label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                <div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                  <div className="font-display text-xl font-semibold">{n}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-10 font-display text-2xl font-semibold">Recent orders</h2>
        <div className="mt-4 space-y-3">
          {dishes.slice(0, 3).map((d, i) => (
            <div key={d.id} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft">
              <img src={d.image} alt={d.name} className="h-16 w-16 rounded-xl object-cover" />
              <div className="flex-1">
                <div className="font-semibold">{d.name}</div>
                <div className="text-xs text-muted-foreground">Order #AK00{4200 + i} · Delivered</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-primary">₹{d.price}</div>
                <button className="text-xs text-muted-foreground hover:text-primary">Reorder</button>
              </div>
            </div>
          ))}
        </div>

        <button className="mt-8 text-sm text-muted-foreground hover:text-destructive" onClick={() => setSignedIn(false)}>Sign out</button>
      </div>
    );
  }

  return (
    <div className="container-page py-16">
      <div className="mx-auto max-w-md rounded-3xl border border-border bg-card p-8 shadow-warm">
        <h1 className="font-display text-3xl font-semibold">Sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">Order faster, save favorites, and see your past orders.</p>
        <div className="mt-6 space-y-4">
          <Field label="Name"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="Mobile number"><Input inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
          <Field label="Email"><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <Field label="Gender">
            <div className="flex gap-2">
              {["Female", "Male", "Other"].map((g) => (
                <Button key={g} type="button" size="sm" variant={form.gender === g ? "default" : "outline"} onClick={() => setForm({ ...form, gender: g })}>{g}</Button>
              ))}
            </div>
          </Field>
          <Field label="Current location"><Input placeholder="City, area" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></Field>
        </div>
        <Button
          className="mt-6 w-full"
          onClick={() => {
            if (!form.name || !form.phone) return toast.error("Name and phone are required");
            setSignedIn(true);
            toast.success(`Welcome, ${form.name}!`);
          }}
        >
          Continue
        </Button>
        <div className="mt-4 text-center text-xs text-muted-foreground">
          Are you a chef? <Link to="/chef-login" className="text-primary hover:underline">Chef sign in</Link>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label>{label}</Label>{children}</div>;
}
