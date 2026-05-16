import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { categories, listings } from "@/lib/data";
import { ListingCard } from "@/components/rental/ListingCard";
import { X, MapPin, ChevronDown, ChevronRight, Search } from "lucide-react";
import { useState } from "react";

const schema = z.object({
  category: fallback(z.string(), "all").default("all"),
  subcategory: fallback(z.string(), "all").default("all"),
  sort: fallback(z.enum(["featured", "price-asc", "price-desc", "rating"]), "featured").default("featured"),
  max: fallback(z.number(), 1000).default(1000),
  rating: fallback(z.number(), 0).default(0),
  location: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/browse")({
  validateSearch: zodValidator(schema),
  head: () => ({ meta: [{ title: "Browse rentals — Rental Hub" }, { name: "description", content: "Browse rentals by category, price, and availability." }] }),
  component: Browse,
});

function Browse() {
  const { category, subcategory, sort, max, rating, location } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [expandedCats, setExpandedCats] = useState<string[]>([category]);

  let items = listings.filter((l) => (category === "all" ? true : l.category === category));
  if (subcategory !== "all") {
    // Note: In real app, we'd filter by subcategory field. For dummy data, we'll just use category.
    // items = items.filter(l => l.subcategory === subcategory);
  }
  items = items.filter((l) => l.pricePerDay <= max && l.rating >= rating);
  if (location) {
    items = items.filter((l) => l.location.toLowerCase().includes(location.toLowerCase()));
  }

  if (sort === "price-asc") items = [...items].sort((a, b) => a.pricePerDay - b.pricePerDay);
  if (sort === "price-desc") items = [...items].sort((a, b) => b.pricePerDay - a.pricePerDay);
  if (sort === "rating") items = [...items].sort((a, b) => b.rating - a.rating);

  const activeTags: { label: string; clear: () => void }[] = [];
  if (category !== "all") activeTags.push({ label: categories.find((c) => c.slug === category)?.name ?? category, clear: () => navigate({ search: (p) => ({ ...p, category: "all", subcategory: "all" }) }) });
  if (subcategory !== "all") activeTags.push({ label: subcategory, clear: () => navigate({ search: (p) => ({ ...p, subcategory: "all" }) }) });
  if (max < 1000) activeTags.push({ label: `≤ $${max}/day`, clear: () => navigate({ search: (p) => ({ ...p, max: 1000 }) }) });
  if (rating > 0) activeTags.push({ label: `${rating}+ stars`, clear: () => navigate({ search: (p) => ({ ...p, rating: 0 }) }) });
  if (location) activeTags.push({ label: location, clear: () => navigate({ search: (p) => ({ ...p, location: "" }) }) });

  const toggleCat = (slug: string) => {
    setExpandedCats(prev => prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <div className="flex flex-col gap-6 border-b hairline pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Browse Marketplace</p>
          <h1 className="mt-3 font-serif text-5xl tracking-tight">
            {category === "all" ? "All listings" : categories.find((c) => c.slug === category)?.name}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">{items.length} realistic rentals found</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={sort}
            onChange={(e) => navigate({ search: (p) => ({ ...p, sort: e.target.value as any }) })}
            className="rounded-md border hairline bg-card px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-foreground/20"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price · low to high</option>
            <option value="price-desc">Price · high to low</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      {activeTags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {activeTags.map((t) => (
            <button key={t.label} onClick={t.clear} className="inline-flex items-center gap-2 rounded-full border hairline bg-background px-3 py-1 text-xs transition-colors hover:bg-accent">
              {t.label} <X className="h-3 w-3" />
            </button>
          ))}
          <button onClick={() => navigate({ search: (p) => ({ ...p, category: "all", subcategory: "all", max: 1000, rating: 0, location: "" }) })} className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4">
            Clear all
          </button>
        </div>
      )}

      <div className="mt-10 grid gap-12 md:grid-cols-[280px_1fr]">
        {/* Filters */}
        <aside className="space-y-12 md:sticky md:top-24 md:self-start">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-foreground/80">Categories</h3>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <Link to="/browse" search={(p) => ({ ...p, category: "all", subcategory: "all" })} className={`block transition-colors ${category === "all" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>All Categories</Link>
              </li>
              {categories.map((c) => (
                <li key={c.slug} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Link 
                      to="/browse" 
                      search={(p) => ({ ...p, category: c.slug, subcategory: "all" })} 
                      className={`flex-1 transition-colors ${category === c.slug ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      {c.name}
                    </Link>
                    <button onClick={() => toggleCat(c.slug)} className="p-1 text-muted-foreground hover:text-foreground">
                      {expandedCats.includes(c.slug) ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                  {expandedCats.includes(c.slug) && (
                    <ul className="ml-4 space-y-2 border-l hairline pl-4 text-xs">
                      {c.subcategories.map(sub => (
                        <li key={sub}>
                          <Link 
                            to="/browse" 
                            search={(p) => ({ ...p, category: c.slug, subcategory: sub })}
                            className={`block transition-colors ${subcategory === sub ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}
                          >
                            {sub}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-foreground/80">Location</h3>
            <div className="relative mt-5">
              <MapPin className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="City or country" 
                value={location}
                onChange={(e) => navigate({ search: (p) => ({ ...p, location: e.target.value }) })}
                className="w-full rounded-md border hairline bg-card py-2 pl-9 pr-3 text-sm outline-none focus:ring-1 focus:ring-foreground/20"
              />
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-foreground/80">Price Range</h3>
            <div className="mt-6 px-1">
              <Slider value={[max]} min={0} max={1000} step={50} onValueChange={(v) => navigate({ search: (p) => ({ ...p, max: v[0] }) })} />
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">$0</span>
                <span className="font-medium text-foreground">Up to ${max}/day</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-foreground/80">Minimum Rating</h3>
            <div className="mt-5 space-y-3">
              {[0, 4, 4.5, 4.8].map((r) => (
                <button 
                  key={r} 
                  onClick={() => navigate({ search: (p) => ({ ...p, rating: r }) })} 
                  className={`flex w-full items-center gap-3 text-sm transition-colors ${rating === r ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}
                >
                  <div className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all ${rating === r ? "border-foreground bg-foreground shadow-sm" : "hairline"}`}>
                    {rating === r && <div className="h-1.5 w-1.5 rounded-full bg-background" />}
                  </div>
                  {r === 0 ? "All ratings" : `${r}+ Stars`}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border hairline bg-accent/30 p-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider">Become a host</h4>
            <p className="mt-2 text-xs text-muted-foreground">Start earning by renting your items to others in your community.</p>
            <Link to="/dashboard/new" className="mt-4 inline-block text-xs font-medium underline underline-offset-4">Learn more</Link>
          </div>
        </aside>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
          {items.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center rounded-xl border hairline bg-accent/10 py-32 text-center">
              <Search className="h-10 w-10 text-muted-foreground/40" />
              <h3 className="mt-4 font-serif text-xl">No rentals found</h3>
              <p className="mt-2 text-sm text-muted-foreground">Try adjusting your filters or search terms.</p>
              <button 
                onClick={() => navigate({ search: (p) => ({ ...p, category: "all", subcategory: "all", max: 1000, rating: 0, location: "" }) })}
                className="mt-6 text-sm font-medium underline underline-offset-4"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
