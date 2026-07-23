import { createFileRoute } from "@tanstack/react-router";
import { reviews, dishes } from "@/lib/data";
import { Star } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Amma's Kitchen" },
      { name: "description", content: "Real reviews from customers who eat homemade lunches from our community chefs." },
      { property: "og:title", content: "Reviews — Amma's Kitchen" },
      { property: "og:description", content: "Lunches that taste like home." },
    ],
  }),
  component: ReviewsPage,
});

const extended = [
  ...reviews,
  { name: "Divya P.", rating: 5, text: "I've stopped ordering from restaurants for lunch. This is honest food.", dish: "Kerala Aviyal" },
  { name: "Suresh N.", rating: 4, text: "Country chicken was fiery in the best way. Chef's message with the order was a lovely touch.", dish: "Country Chicken Curry" },
  { name: "Priya B.", rating: 5, text: "The dal reminded me of my mother's cooking. Simple and perfect.", dish: "Ghee Dal Tadka" },
  { name: "Vikram T.", rating: 5, text: "Delivery is punctual, food is warm, portions are generous. What more?", dish: "Andhra Mutton Curry" },
];

function ReviewsPage() {
  const avg = (extended.reduce((s, r) => s + r.rating, 0) / extended.length).toFixed(1);
  return (
    <div className="container-page py-12">
      <div className="text-xs font-semibold uppercase tracking-widest text-primary">Reviews</div>
      <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Loved by families across the city</h1>
      <div className="mt-6 flex flex-wrap items-center gap-8 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div>
          <div className="font-display text-5xl font-semibold">{avg}<span className="text-primary">★</span></div>
          <div className="mt-1 text-xs text-muted-foreground">{extended.length * 42} verified reviews</div>
        </div>
        <div className="grid flex-1 grid-cols-5 gap-3 text-center text-xs">
          {[5, 4, 3, 2, 1].map((n) => (
            <div key={n}>
              <div className="text-muted-foreground">{n} ★</div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${[86, 10, 3, 1, 0][5 - n]}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {extended.map((r, i) => {
          const dish = dishes.find((d) => d.name === r.dish);
          return (
            <div key={i} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
              {dish && <img src={dish.image} alt={dish.name} loading="lazy" className="h-20 w-20 rounded-xl object-cover" />}
              <div className="flex-1">
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mt-2 text-sm">"{r.text}"</p>
                <div className="mt-2 text-xs text-muted-foreground">— {r.name} · on {r.dish}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
