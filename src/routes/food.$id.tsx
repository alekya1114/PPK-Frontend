import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  Star, Flame, Leaf, ShieldCheck, Heart, Home as HomeIcon, ChefHat, MapPin, Sparkles,
} from "lucide-react";
import { getDish, getChef, addOns } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/food/$id")({
  loader: ({ params }) => {
    const dish = getDish(params.id);
    if (!dish) throw notFound();
    return { dish };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Dish not found — Amma's Kitchen" }, { name: "robots", content: "noindex" }] };
    const d = loaderData.dish;
    return {
      meta: [
        { title: `${d.name} — Amma's Kitchen` },
        { name: "description", content: d.description },
        { property: "og:title", content: `${d.name} — Amma's Kitchen` },
        { property: "og:description", content: d.description },
        { property: "og:image", content: d.image },
        { name: "twitter:image", content: d.image },
      ],
    };
  },
  component: FoodDetail,
});

const sizes = ["250g", "500g", "1kg"] as const;
const spiceLevels = ["Mild", "Medium", "Spicy"] as const;

function FoodDetail() {
  const { dish } = Route.useLoaderData();
  const chef = getChef(dish.chefId);
  const { add } = useCart();
  const navigate = useNavigate();
  const [size, setSize] = useState<(typeof sizes)[number]>("250g");
  const [spice, setSpice] = useState<(typeof spiceLevels)[number]>(dish.spice);
  const [qty, setQty] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const handleAdd = (goCheckout = false) => {
    add({ dish, qty, size, addOns: picked });
    toast.success(`${dish.name} added`);
    if (goCheckout) navigate({ to: "/cart" });
  };

  return (
    <div className="container-page py-10">
      <nav className="text-sm text-muted-foreground">
        <Link to="/menu" className="hover:text-foreground">Menu</Link> · <span className="text-foreground">{dish.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-warm">
            <img src={dish.image} alt={dish.name} width={800} height={800} className="aspect-square w-full object-cover" />
          </div>
          {/* Trust indicators */}
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            {[
              { icon: ShieldCheck, label: "Verified community chef" },
              { icon: HomeIcon, label: "Homemade" },
              { icon: Sparkles, label: "Freshly cooked today" },
              { icon: Leaf, label: "No artificial preservatives" },
              ...(dish.organic ? [{ icon: Leaf, label: "Organic ingredients" }] : []),
              { icon: ShieldCheck, label: "Hygienic kitchen certified" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
                <Icon className="h-3.5 w-3.5 text-leaf" /> {label}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            {dish.bestseller && (
              <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">
                <Flame className="mr-0.5 inline h-3 w-3" /> Best seller
              </span>
            )}
            <span className="rounded-full bg-leaf/10 px-2.5 py-1 text-[11px] font-medium text-leaf">
              🟢 Available today
            </span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-semibold">{dish.name}</h1>
          <p className="mt-2 text-muted-foreground">{dish.description}</p>

          {/* Chef */}
          {chef && (
            <Link
              to="/chefs/$id"
              params={{ id: chef.id }}
              className="mt-5 flex items-center gap-3 rounded-2xl border border-border bg-card p-3 hover:bg-muted"
            >
              <img src={chef.photo} alt={chef.name} className="h-12 w-12 rounded-full object-cover" />
              <div className="flex-1">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ChefHat className="h-4 w-4 text-primary" /> {chef.name}
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 fill-accent text-accent" />{chef.rating}/5</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{chef.location}</span>
                </div>
              </div>
            </Link>
          )}

          {/* Price + rating */}
          <div className="mt-6 flex items-end justify-between border-b border-border pb-4">
            <div>
              <div className="font-display text-3xl font-semibold text-primary">₹{dish.price}</div>
              <div className="text-xs text-muted-foreground">Base · {dish.servingSize}</div>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div className="inline-flex items-center gap-1 text-foreground"><Star className="h-4 w-4 fill-accent text-accent" />{dish.rating}</div>
              <div>{dish.reviews} reviews · ❤ {dish.favorites}</div>
            </div>
          </div>

          {/* Size */}
          <div className="mt-5">
            <div className="text-sm font-semibold">Quantity</div>
            <div className="mt-2 flex gap-2">
              {sizes.map((s) => (
                <Button key={s} size="sm" variant={size === s ? "default" : "outline"} onClick={() => setSize(s)}>{s}</Button>
              ))}
            </div>
          </div>

          {/* Spice */}
          <div className="mt-5">
            <div className="text-sm font-semibold">Spice level</div>
            <div className="mt-2 flex gap-2">
              {spiceLevels.map((s) => (
                <Button key={s} size="sm" variant={spice === s ? "default" : "outline"} onClick={() => setSpice(s)}>{s}</Button>
              ))}
            </div>
          </div>

          {/* Add-ons */}
          <div className="mt-5">
            <div className="text-sm font-semibold">Add chapati, rice or combo</div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {addOns.map((a) => (
                <label key={a.id} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 text-sm">
                  <Checkbox checked={picked.includes(a.id)} onCheckedChange={() => toggle(a.id)} />
                  <span className="flex-1">{a.name}</span>
                  <span className="text-muted-foreground">+ ₹{a.price}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Qty selector + actions */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-border">
              <button className="grid h-9 w-9 place-items-center text-lg" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span className="w-8 text-center text-sm font-semibold">{qty}</span>
              <button className="grid h-9 w-9 place-items-center text-lg" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <Button variant="outline" className="flex-1 gap-2" onClick={() => handleAdd(false)}>
              🛒 Add
            </Button>
            <Button className="flex-1 gap-2" onClick={() => handleAdd(true)}>
              ⚡ Order Now
            </Button>
            <Button variant="ghost" size="icon" aria-label="Favorite" onClick={() => toast.success("Saved to favorites")}>
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Nutrition + Benefits */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h3 className="font-display text-xl font-semibold">Nutrition (per serving)</h3>
          <p className="mt-1 text-xs text-muted-foreground">Serving size: {dish.servingSize}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {[
              { label: "🔥 Calories", value: `${dish.nutrition.calories} kcal` },
              { label: "💪 Protein", value: `${dish.nutrition.protein} g` },
              { label: "🥜 Carbs", value: `${dish.nutrition.carbs} g` },
              { label: "🌾 Fiber", value: `${dish.nutrition.fiber} g` },
              { label: "🧈 Healthy fats", value: `${dish.nutrition.fats} g` },
              { label: "🧂 Sodium", value: `${dish.nutrition.sodium} mg` },
              { label: "🥦 Vitamins", value: dish.nutrition.vitamins.join(", ") },
            ].map((r) => (
              <div key={r.label} className="flex items-center justify-between border-b border-border/60 py-1.5">
                <span className="text-muted-foreground">{r.label}</span>
                <span className="font-medium">{r.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h3 className="font-display text-xl font-semibold">Nutritional benefits</h3>
          <p className="mt-1 text-xs text-muted-foreground">General nutrition benefits — not a substitute for medical advice.</p>
          <ul className="mt-4 space-y-2 text-sm">
            {dish.benefits.map((b: string) => (
              <li key={b} className="flex items-start gap-2 rounded-lg bg-secondary/60 px-3 py-2">
                <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-leaf" /> {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
