import { createFileRoute, Link } from "@tanstack/react-router";
import { ChefHat, ShieldCheck, Leaf, Utensils, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FoodCard } from "@/components/food-card";
import { dishes, chefs, reviews } from "@/lib/data";
import heroAmma from "@/assets/hero-amma.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const featured = dishes.slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page grid gap-10 py-12 md:grid-cols-2 md:items-center md:py-20">
          <div className="order-2 md:order-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              <Leaf className="h-3.5 w-3.5 text-leaf" /> Lunch, cooked fresh today
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
              We solved food delivery.
              <br />
              <span className="text-primary">Now let's solve food trust.</span>
            </h1>
            <p className="mt-5 max-w-lg font-display text-lg italic text-muted-foreground">
              "No medicine cures like home-cooked food."
            </p>
            <p className="mt-3 max-w-lg text-base text-muted-foreground">
              Amma's Kitchen connects you with verified home chefs cooking honest, nutritious lunches — curries, rice and combos — in their own kitchens.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/menu">
                <Button size="lg" className="gap-2">
                  <Utensils className="h-4 w-4" /> Order Your Lunch
                </Button>
              </Link>
              <Link to="/register-chef">
                <Button size="lg" variant="outline" className="gap-2">
                  <ChefHat className="h-4 w-4" /> Join as a Chef
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-leaf" /> Aadhaar-verified chefs</span>
              <span className="inline-flex items-center gap-1.5"><Leaf className="h-3.5 w-3.5 text-leaf" /> No preservatives</span>
              <span className="inline-flex items-center gap-1.5"><Heart className="h-3.5 w-3.5 text-primary" /> Cooked with love</span>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-turmeric/40 via-saffron/30 to-primary/20 blur-2xl" />
              <img
                src={heroAmma}
                alt="Amma cooking a fresh curry in her home kitchen"
                width={1600}
                height={1104}
                className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-warm"
              />
              <div className="absolute -bottom-6 left-6 max-w-[240px] rounded-2xl border border-border bg-card p-4 shadow-warm">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
                    <ChefHat className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">120+ Ammas</div>
                    <div className="text-xs text-muted-foreground">cooking today near you</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border bg-secondary/50">
        <div className="container-page grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          {[
            { n: "120+", l: "Verified chefs" },
            { n: "20", l: "Fresh curries daily" },
            { n: "8,400+", l: "Lunches served" },
            { n: "4.8★", l: "Average rating" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-3xl font-semibold text-primary">{s.n}</div>
              <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Today's menu */}
      <section className="container-page py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-primary">Today's Menu</div>
            <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Freshly cooked, ready by lunch</h2>
          </div>
          <Link to="/menu" className="hidden text-sm font-medium text-primary hover:underline md:inline-flex md:items-center md:gap-1">
            See full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((d) => <FoodCard key={d.id} dish={d} />)}
        </div>
      </section>

      {/* Chefs preview */}
      <section className="bg-secondary/40 py-16">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-primary">Community Chefs</div>
              <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Meet the Ammas behind your meal</h2>
            </div>
            <Link to="/chefs" className="hidden text-sm font-medium text-primary hover:underline md:inline-flex md:items-center md:gap-1">
              All chefs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {chefs.map((c) => (
              <Link
                key={c.id}
                to="/chefs/$id"
                params={{ id: c.id }}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:shadow-warm"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={c.photo} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                    <span className="text-sm text-muted-foreground">★ {c.rating}</span>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{c.specialty}</div>
                  <p className="mt-3 line-clamp-2 text-sm italic text-muted-foreground">"{c.message}"</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page py-16">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary">What people say</div>
        <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Lunches that taste like home</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {reviews.map((r) => (
            <blockquote key={r.name} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="text-accent">{"★".repeat(r.rating)}<span className="text-muted-foreground">{"★".repeat(5 - r.rating)}</span></div>
              <p className="mt-3 text-base">"{r.text}"</p>
              <footer className="mt-4 text-sm text-muted-foreground">— {r.name}, on {r.dish}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-20">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-clay p-10 text-primary-foreground shadow-warm md:p-14">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold md:text-4xl">Cook. Share. Earn.</h2>
            <p className="mt-3 text-primary-foreground/90">
              Are you an Amma who loves cooking for your family? Turn your kitchen into a small, trusted business. We handle discovery, orders and payments.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/register-chef">
                <Button size="lg" variant="secondary">Join as a Chef</Button>
              </Link>
              <Link to="/story">
                <Button size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
                  Read our story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
