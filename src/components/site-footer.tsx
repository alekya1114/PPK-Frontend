import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground font-display text-lg">A</span>
            <span className="font-display text-xl font-semibold">Amma's Kitchen</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Homemade lunches by verified community chefs. Cooked fresh today, delivered by lunch.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold">Eat</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/menu">Today's menu</Link></li>
            <li><Link to="/healthy">Healthy meals</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Community</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/chefs">Meet the chefs</Link></li>
            <li><Link to="/register-chef">Join as a chef</Link></li>
            <li><Link to="/chef-login">Chef sign in</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Help</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/support">Customer support</Link></li>
            <li><Link to="/story">Our story</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col justify-between gap-2 py-5 text-xs text-muted-foreground md:flex-row">
          <div>© {new Date().getFullYear()} Amma's Kitchen. Cooked with love.</div>
          <div>Made for community, not for speed.</div>
        </div>
      </div>
    </footer>
  );
}
