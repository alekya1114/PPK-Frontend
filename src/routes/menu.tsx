import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { FoodCard } from "@/components/food-card";
import { dishes } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Today's Menu — Amma's Kitchen" },
      { name: "description", content: "Browse fresh homemade curries, combos, rice and chapatis cooked by verified community chefs today." },
      { property: "og:title", content: "Today's Menu — Amma's Kitchen" },
      { property: "og:description", content: "Fresh homemade curries by verified community chefs." },
    ],
  }),
  component: MenuPage,
});

const filters = ["All", "Veg", "Non-veg", "Mild", "Medium", "Spicy", "Best sellers"] as const;

function MenuPage() {
  const [q, setQ] = useState("");
  const [f, setF] = useState<(typeof filters)[number]>("All");

  const results = useMemo(() => {
    return dishes.filter((d) => {
      const matchesQ = q.trim() === "" || d.name.toLowerCase().includes(q.toLowerCase());
      const matchesF =
        f === "All" ||
        (f === "Veg" && d.category === "veg") ||
        (f === "Non-veg" && d.category === "non-veg") ||
        (f === "Best sellers" && d.bestseller) ||
        f === d.spice;
      return matchesQ && matchesF;
    });
  }, [q, f]);

  return (
    <div className="container-page py-12">
      <div className="text-xs font-semibold uppercase tracking-widest text-primary">Today's Menu · Lunch</div>
      <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">20 curries, cooked fresh today</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Curries, rice, chapatis and combos from verified home kitchens near you. Delivery windows: 12:00 – 2:00 pm.
      </p>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search dishes, chefs, ingredients…"
          className="md:max-w-sm"
        />
        <div className="flex flex-wrap gap-2">
          {filters.map((label) => (
            <Button
              key={label}
              size="sm"
              variant={f === label ? "default" : "outline"}
              onClick={() => setF(label)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((d) => <FoodCard key={d.id} dish={d} />)}
      </div>
      {results.length === 0 && (
        <div className="mt-16 text-center text-muted-foreground">No dishes match your search today.</div>
      )}
    </div>
  );
}
