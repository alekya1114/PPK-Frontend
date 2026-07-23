import { createFileRoute } from "@tanstack/react-router";
import heroAmma from "@/assets/hero-amma.jpg";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Our Story — Amma's Kitchen" },
      { name: "description", content: "Why we started Amma's Kitchen: to bring back the honesty of home-cooked food, and give every home chef a small, trusted business." },
      { property: "og:title", content: "Our Story — Amma's Kitchen" },
      { property: "og:description", content: "We solved food delivery. Now let's solve food trust." },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  return (
    <div>
      <section className="container-page grid gap-10 py-14 md:grid-cols-2 md:items-center">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">Our Story</div>
          <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Food you can trust.<br />Cooked by someone you know.</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We grew up eating lunches from our mothers' kitchens — simple curries, hot rice, a spoon of ghee. Then we grew up, moved cities, and started eating from opaque cloud kitchens we'd never step into.
          </p>
          <p className="mt-3 text-muted-foreground">
            Amma's Kitchen exists to fix that. We verify home chefs, inspect their kitchens, and let you order lunch from real people cooking real food in their own homes. Every meal is a small, honest transaction between a cook and someone who's hungry.
          </p>
        </div>
        <img src={heroAmma} alt="Amma cooking" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-warm" />
      </section>

      <section className="bg-secondary/50 py-14">
        <div className="container-page grid gap-8 md:grid-cols-3">
          {[
            { t: "Verify", d: "Every chef submits Aadhaar, and their kitchen is photographed and inspected." },
            { t: "Cook", d: "Fresh, small batches every morning. We only support lunch, so quality doesn't slip." },
            { t: "Share", d: "You order, we coordinate. Chefs earn honestly, you eat honestly." },
          ].map((s, i) => (
            <div key={s.t} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="font-display text-primary text-sm">Step 0{i + 1}</div>
              <div className="mt-1 font-display text-2xl font-semibold">{s.t}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-16 text-center">
        <p className="mx-auto max-w-2xl font-display text-3xl italic text-muted-foreground">
          "No medicine cures like home-cooked food."
        </p>
      </section>
    </div>
  );
}
