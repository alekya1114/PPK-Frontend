import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Star, MapPin, ShieldCheck, ChefHat, Quote } from "lucide-react";
import { getChef, dishes, reviews } from "@/lib/data";
import { FoodCard } from "@/components/food-card";

export const Route = createFileRoute("/chefs/$id")({
  loader: ({ params }) => {
    const chef = getChef(params.id);
    if (!chef) throw notFound();
    return { chef };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Chef not found — Amma's Kitchen" }, { name: "robots", content: "noindex" }] };
    const c = loaderData.chef;
    return {
      meta: [
        { title: `${c.name} — Amma's Kitchen` },
        { name: "description", content: `${c.name} cooks ${c.specialty} from her home kitchen in ${c.location}. ${c.orders}+ orders delivered.` },
        { property: "og:title", content: `${c.name} — Amma's Kitchen` },
        { property: "og:description", content: c.message },
        { property: "og:image", content: c.photo },
      ],
    };
  },
  component: ChefDetail,
});

function ChefDetail() {
  const { chef } = Route.useLoaderData();
  const chefDishes = dishes.filter((d) => d.chefId === chef.id);
  const chefReviews = reviews.slice(0, 3);

  return (
    <div className="container-page py-10">
      <nav className="text-sm text-muted-foreground">
        <Link to="/chefs" className="hover:text-foreground">Community Chefs</Link> · <span className="text-foreground">{chef.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 md:grid-cols-[320px_1fr]">
        <div>
          <div className="overflow-hidden rounded-2xl border border-border shadow-warm">
            <img src={chef.photo} alt={chef.name} className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="mt-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-2 text-xs font-medium text-leaf">
              <ShieldCheck className="h-3.5 w-3.5" /> Verified · Aadhaar & kitchen inspected
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div><div className="font-display text-lg font-semibold">{chef.rating}★</div><div className="text-[11px] text-muted-foreground">Rating</div></div>
              <div><div className="font-display text-lg font-semibold">{chef.orders}+</div><div className="text-[11px] text-muted-foreground">Orders</div></div>
              <div><div className="font-display text-lg font-semibold">{chefDishes.length}</div><div className="text-[11px] text-muted-foreground">Today's dishes</div></div>
            </div>
          </div>
        </div>

        <div>
          <div className="inline-flex items-center gap-2 text-xs font-medium text-primary">
            <ChefHat className="h-3.5 w-3.5" /> {chef.specialty}
          </div>
          <h1 className="mt-2 font-display text-4xl font-semibold">{chef.name}</h1>
          <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{chef.location}</span>
            <span>· <Star className="inline h-3.5 w-3.5 fill-accent text-accent" /> {chef.rating}/5</span>
          </div>

          <blockquote className="mt-6 rounded-2xl border-l-4 border-primary bg-secondary/60 p-5">
            <Quote className="h-5 w-5 text-primary" />
            <p className="mt-2 font-display text-lg italic">"{chef.message}"</p>
          </blockquote>

          <h2 className="mt-10 font-display text-2xl font-semibold">Inside {chef.name.split(" ")[0]}'s kitchen</h2>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {chef.kitchenPhotos.map((p: string, i: number) => (
              <img key={i} src={p} alt="Kitchen" loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
            ))}
          </div>

          <h2 className="mt-10 font-display text-2xl font-semibold">Cooking today</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {chefDishes.map((d) => <FoodCard key={d.id} dish={d} />)}
          </div>

          <h2 className="mt-10 font-display text-2xl font-semibold">Recent reviews</h2>
          <div className="mt-4 grid gap-4">
            {chefReviews.map((r) => (
              <div key={r.name} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="text-accent">{"★".repeat(r.rating)}</div>
                <p className="mt-2">"{r.text}"</p>
                <div className="mt-2 text-sm text-muted-foreground">— {r.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
