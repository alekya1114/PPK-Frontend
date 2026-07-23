import { createFileRoute, Link } from "@tanstack/react-router";
import { chefs } from "@/lib/data";
import { Star, MapPin, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/chefs/")({
  head: () => ({
    meta: [
      { title: "Community Chefs — Amma's Kitchen" },
      { name: "description", content: "Meet our verified home chefs — their kitchens, reviews, orders and personal message." },
      { property: "og:title", content: "Community Chefs — Amma's Kitchen" },
      { property: "og:description", content: "Verified home chefs cooking honest, homemade lunches." },
    ],
  }),
  component: ChefsPage,
});

function ChefsPage() {
  return (
    <div className="container-page py-12">
      <div className="text-xs font-semibold uppercase tracking-widest text-primary">Community Chefs</div>
      <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">The Ammas behind every meal</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Every chef on Amma's Kitchen is Aadhaar-verified, kitchen-inspected, and cooks in her own home. Meet them before you order.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {chefs.map((c) => (
          <Link
            key={c.id}
            to="/chefs/$id"
            params={{ id: c.id }}
            className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:shadow-warm"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img src={c.photo} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-leaf">
                <ShieldCheck className="h-3.5 w-3.5" /> Verified community chef
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold">{c.name}</h3>
              <div className="mt-1 text-sm text-muted-foreground">{c.specialty}</div>
              <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-accent text-accent" />{c.rating}</span>
                <span>· {c.orders}+ orders</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{c.location.split(",")[0]}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
