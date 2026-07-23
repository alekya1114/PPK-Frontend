import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/register-chef")({
  head: () => ({
    meta: [
      { title: "Join as a Chef — Amma's Kitchen" },
      { name: "description", content: "Register your home kitchen with Amma's Kitchen. Aadhaar verification, kitchen inspection and honest earnings." },
      { property: "og:title", content: "Join as a Chef — Amma's Kitchen" },
      { property: "og:description", content: "Turn your kitchen into a small, trusted business." },
    ],
  }),
  component: RegisterChefPage,
});

const specs = ["Vegetarian", "Non-vegetarian", "Both"];

function RegisterChefPage() {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", aadhaar: "", gender: "", age: "", address: "", specialization: "Both",
  });

  if (done) {
    return (
      <div className="container-page py-24 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-leaf" />
        <h1 className="mt-4 font-display text-3xl font-semibold">Application received</h1>
        <p className="mt-2 max-w-md mx-auto text-muted-foreground">
          Thank you, {form.name || "chef"}. Our team will call you within 48 hours to schedule your kitchen inspection.
        </p>
      </div>
    );
  }

  return (
    <div className="container-page py-12">
      <div className="mx-auto max-w-2xl">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary">Join us</div>
        <h1 className="mt-2 font-display text-4xl font-semibold">Register as a Community Chef</h1>
        <p className="mt-2 text-muted-foreground">Aadhaar verification and a short kitchen inspection help us keep the community trustworthy.</p>

        <div className="mt-8 space-y-8 rounded-3xl border border-border bg-card p-8 shadow-soft">
          <section>
            <h2 className="font-display text-lg font-semibold">1. About you</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field label="Full name"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
              <Field label="Mobile number"><Input inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
              <Field label="Aadhaar number"><Input inputMode="numeric" value={form.aadhaar} onChange={(e) => setForm({ ...form, aadhaar: e.target.value })} /></Field>
              <Field label="Age"><Input inputMode="numeric" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} /></Field>
              <Field label="Gender">
                <div className="flex gap-2">
                  {["Female", "Male", "Other"].map((g) => (
                    <Button key={g} type="button" size="sm" variant={form.gender === g ? "default" : "outline"} onClick={() => setForm({ ...form, gender: g })}>{g}</Button>
                  ))}
                </div>
              </Field>
              <Field label="Specialization">
                <div className="flex flex-wrap gap-2">
                  {specs.map((s) => (
                    <Button key={s} type="button" size="sm" variant={form.specialization === s ? "default" : "outline"} onClick={() => setForm({ ...form, specialization: s })}>{s}</Button>
                  ))}
                </div>
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Current address"><Textarea rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></Field>
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold">2. Documents & photos</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <UploadBox label="Aadhaar card" />
              <UploadBox label="Profile photo" />
              <UploadBox label="Kitchen photos (2–5)" />
            </div>
          </section>

          <Button
            className="w-full"
            size="lg"
            onClick={() => {
              if (!form.name || !form.phone || !form.aadhaar) return toast.error("Name, phone and Aadhaar are required");
              setDone(true);
            }}
          >
            Submit application
          </Button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label>{label}</Label>{children}</div>;
}

function UploadBox({ label }: { label: string }) {
  return (
    <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border bg-background p-6 text-center text-sm text-muted-foreground hover:border-primary hover:text-foreground">
      <UploadCloud className="h-6 w-6" />
      <span>{label}</span>
      <span className="text-xs">Click to upload</span>
      <input type="file" className="hidden" />
    </label>
  );
}
