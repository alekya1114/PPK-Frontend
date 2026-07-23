import { createFileRoute } from "@tanstack/react-router";
import { dishes } from "@/lib/data";
import { FoodCard } from "@/components/food-card";
import { Leaf, HeartPulse, Sprout } from "lucide-react";

export const Route = createFileRoute("/healthy")({
  head: () => ({
    meta: [
      { title: "Healthy Meals — Amma's Kitchen" },
      { name: "description", content: "High-protein, high-fiber and low-sodium home-cooked lunches with full nutrition breakdown." },
      { property: "og:title", content: "Healthy Meals — Amma's Kitchen" },
      { property: "og:description", content: "Nutrition you can read. Ingredients you can trust." },
    ],
  }),
  component: HealthyPage,
});

function HealthyPage() {
  const highProtein = [...dishes].sort((a, b) => b.nutrition.protein - a.nutrition.protein).slice(0, 3);
  const highFiber = [...dishes].sort((a, b) => b.nutrition.fiber - a.nutrition.fiber).slice(0, 3);

  return (
    <div className="container-page py-12">
      <div className="text-xs font-semibold uppercase tracking-widest text-primary">Healthy Meals</div>
      <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Nutrition you can read. <br className="hidden md:block" />Ingredients you can trust.</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Every dish shows real calories, protein, fiber and vitamins per serving. Cooked with cold-pressed oils, whole grains and seasonal produce — no shortcuts.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { icon: Sprout, title: "Whole ingredients", body: "Ground masalas, seasonal vegetables, no MSG or artificial colors." },
          { icon: HeartPulse, title: "Balanced portions", body: "Right-sized curries with the correct protein-to-carb ratio." },
          { icon: Leaf, title: "Nutrition transparency", body: "Full breakdown of calories, protein, fats, fiber and sodium on every dish." },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-leaf/10 text-leaf"><Icon className="h-5 w-5" /></div>
            <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold">💪 High protein picks</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highProtein.map((d) => <FoodCard key={d.id} dish={d} />)}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold">🌾 High fiber picks</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highFiber.map((d) => <FoodCard key={d.id} dish={d} />)}
        </div>
      </section>

      <p className="mt-12 text-xs text-muted-foreground">
        Nutrition values are estimates based on standard ingredients. This is general nutrition information — please consult a doctor for medical advice.
      </p>
    </div>
  );
}
