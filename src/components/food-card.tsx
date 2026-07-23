import { Link } from "@tanstack/react-router";
import { Star, Flame, Leaf, ShieldCheck, Heart } from "lucide-react";
import type { Dish } from "@/lib/data";
import { getChef } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export function FoodCard({ dish }: { dish: Dish }) {
  const chef = getChef(dish.chefId);
  const { add } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:shadow-warm">
      <Link to="/food/$id" params={{ id: dish.id }} className="relative block aspect-[4/3] overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {dish.bestseller && (
            <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">
              <Flame className="mr-0.5 inline h-3 w-3" /> Best seller
            </span>
          )}
          {dish.organic && (
            <span className="rounded-full bg-leaf/90 px-2.5 py-1 text-[11px] font-semibold text-white">
              <Leaf className="mr-0.5 inline h-3 w-3" /> Organic
            </span>
          )}
        </div>
        <button
          type="button"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-background/90 text-foreground hover:text-primary"
          aria-label="Save"
          onClick={(e) => { e.preventDefault(); toast.success("Saved to favorites"); }}
        >
          <Heart className="h-4 w-4" />
        </button>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link to="/food/$id" params={{ id: dish.id }}>
              <h3 className="font-display text-lg font-semibold leading-tight">{dish.name}</h3>
            </Link>
            <p className="mt-0.5 text-xs text-muted-foreground">
              by {chef?.name} · {chef?.location.split(",")[0]}
            </p>
          </div>
          <div className="text-right">
            <div className="font-display text-lg font-semibold text-primary">₹{dish.price}</div>
            <div className="text-[11px] text-muted-foreground">{dish.servingSize}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-accent text-accent" />{dish.rating}</span>
          <span>· {dish.reviews} reviews</span>
          <span>· {dish.spice}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">
            <ShieldCheck className="h-3 w-3" /> Verified chef
          </span>
          <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">
            Fresh today
          </span>
        </div>

        <div className="mt-auto flex gap-2 pt-2">
          <Button
            size="sm"
            variant="secondary"
            className="flex-1"
            onClick={() => {
              add({ dish, qty: 1, size: "250g", addOns: [] });
              toast.success(`Added ${dish.name} to cart`);
            }}
          >
            Add
          </Button>
          <Link to="/food/$id" params={{ id: dish.id }} className="flex-1">
            <Button size="sm" className="w-full">Order</Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
