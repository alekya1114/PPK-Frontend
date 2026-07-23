import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, MessageCircle, Phone } from "lucide-react";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Customer Support — Amma's Kitchen" },
      { name: "description", content: "Talk to our care team about orders, refunds and delivery." },
      { property: "og:title", content: "Customer Support — Amma's Kitchen" },
      { property: "og:description", content: "We're here to help." },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <div className="container-page py-14">
      <div className="text-xs font-semibold uppercase tracking-widest text-primary">Customer Support</div>
      <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">We're here to help</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">Tell us what happened — order issue, delivery delay, refund. A real person will reply within 4 hours.</p>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_320px]">
        <form
          className="space-y-4 rounded-3xl border border-border bg-card p-8 shadow-soft"
          onSubmit={(e) => {
            e.preventDefault();
            if (!form.name || !form.email || !form.message) return toast.error("All fields are required");
            toast.success("Message sent. We'll reply within 4 hours.");
            setForm({ name: "", email: "", message: "" });
          }}
        >
          <div className="space-y-1.5"><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="space-y-1.5"><Label>Email address</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div className="space-y-1.5"><Label>Message</Label><Textarea rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
          <Button type="submit" size="lg" className="w-full">Send message</Button>
        </form>

        <aside className="space-y-3">
          {[
            { icon: Phone, t: "Call us", d: "+91 90000 12345", s: "10 am – 8 pm" },
            { icon: Mail, t: "Email", d: "care@ammaskitchen.in", s: "Reply within 4 hours" },
            { icon: MessageCircle, t: "Chat", d: "In-app chat", s: "During delivery hours" },
          ].map(({ icon: Icon, t, d, s }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                <div>
                  <div className="text-sm font-semibold">{t}</div>
                  <div className="text-sm">{d}</div>
                  <div className="text-xs text-muted-foreground">{s}</div>
                </div>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
