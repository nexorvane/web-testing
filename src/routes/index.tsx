import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, MapPin, Search, Star, ShieldCheck, Zap, Camera, Car, Laptop, Hammer, ShoppingBag, Sofa, Trophy, PartyPopper, Bike, Monitor, Gamepad2, Heart, Quote, CheckCircle2 } from "lucide-react";
import { categories, listings, popularSearches, reviews } from "@/lib/data";
import { ListingCard } from "@/components/rental/ListingCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rental Hub — Rent anything, anytime" },
      { name: "description", content: "Rent homes, cars, cameras, electronics, tools and fashion from trusted owners worldwide." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b hairline bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/30 via-background to-background">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid items-center gap-16 md:grid-cols-12">
            <div className="md:col-span-7 fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border hairline bg-background/50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <span className="flex h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                Trusted by 50k+ renters
              </div>
              <h1 className="mt-8 font-serif text-6xl leading-[0.95] tracking-tighter text-foreground md:text-[6rem] lg:text-[8rem]">
                Access the <br />
                <span className="italic text-muted-foreground/40">unreachable.</span>
              </h1>
              <p className="mt-10 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Premium gear and exclusive spaces, available at your fingertips. Why own when you can experience? Join the sharing revolution today.
              </p>
              
              {/* Refined Search Module */}
              <div className="mt-14 rounded-[2rem] border hairline bg-card p-2 shadow-3xl shadow-foreground/5 md:max-w-3xl">
                <div className="grid divide-y hairline md:grid-cols-[1.2fr_1.1fr_0.9fr_auto] md:divide-x md:divide-y-0">
                  <Field icon={<MapPin className="h-4 w-4" />} label="Location" placeholder="San Francisco, CA" />
                  <div className="relative group">
                    <Field icon={<Search className="h-4 w-4" />} label="Category" placeholder="Cameras, Cars, Homes..." />
                  </div>
                  <Field icon={<Calendar className="h-4 w-4" />} label="Dates" placeholder="Add dates" />
                  <div className="flex items-center p-2">
                    <Link
                      to="/browse"
                      className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-8 text-sm font-bold text-background transition-all hover:opacity-95 active:scale-[0.98] md:w-auto"
                    >
                      Search <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex flex-wrap items-center gap-3 px-2 text-xs text-muted-foreground">
                <span className="font-bold uppercase tracking-widest opacity-40">Popular</span>
                {popularSearches.slice(0, 5).map((p) => (
                  <Link key={p} to="/browse" className="rounded-full border hairline bg-background/50 px-4 py-1.5 transition-all hover:bg-foreground hover:text-background hover:border-foreground">
                    {p}
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="hidden md:col-span-5 md:block relative">
              <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-3xl border hairline shadow-2xl">
                 <img 
                   src="https://images.unsplash.com/photo-1510133769068-68884a12003b?auto=format&fit=crop&w=1000&q=80" 
                   alt="Luxury Living" 
                   className="h-full w-full object-cover transition-transform duration-[2000ms] ease-out hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center gap-3">
                       <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-white">
                          <img src="https://i.pravatar.cc/100?u=mar" alt="" />
                       </div>
                       <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">Host of the month</p>
                          <p className="text-sm font-bold text-white italic">"Rental Hub changed my life." — Maria</p>
                       </div>
                    </div>
                 </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
              <div className="absolute -left-12 -bottom-12 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="py-12 border-b hairline overflow-hidden bg-background">
         <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-wrap items-center justify-center gap-12 opacity-30 grayscale transition-all hover:opacity-60 hover:grayscale-0">
               {['Sony', 'Porsche', 'Burberry', 'Herman Miller', 'Tesla', 'DJI', 'Leica'].map(brand => (
                 <span key={brand} className="text-xl font-serif font-bold italic tracking-tighter">{brand}</span>
               ))}
            </div>
         </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-6 py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-5xl leading-tight tracking-tight md:text-6xl">Whatever you need, <br /><span className="text-muted-foreground/40 italic">we have a category for it.</span></h2>
          </div>
          <Link to="/browse" className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-foreground hover:gap-5 transition-all">
            Explore All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/browse"
              search={{ category: c.slug }}
              className="group flex flex-col justify-between rounded-[2rem] border hairline bg-card p-8 transition-all hover:bg-accent/30 hover:border-foreground/10 hover:-translate-y-2"
            >
              <div>
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-background border hairline text-foreground transition-all group-hover:bg-foreground group-hover:text-background group-hover:rotate-12">
                  {getCategoryIcon(c.slug)}
                </div>
                <h3 className="font-serif text-3xl tracking-tight leading-none">{c.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground line-clamp-2">{c.blurb}</p>
              </div>
              <div className="mt-10 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">{c.count} Items</span>
                <div className="h-10 w-10 rounded-full border hairline flex items-center justify-center opacity-0 -translate-x-4 transition-all group-hover:opacity-100 group-hover:translate-x-0">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Items Grid */}
      <section className="bg-accent/5 py-32 border-y hairline">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-20">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Editor's Picks</p>
              <h2 className="mt-4 font-serif text-5xl tracking-tight">Trending this week</h2>
            </div>
            <div className="flex gap-2">
               <button className="h-12 w-12 rounded-full border hairline bg-background flex items-center justify-center hover:bg-accent transition-colors"><ArrowRight className="h-4 w-4 rotate-180" /></button>
               <button className="h-12 w-12 rounded-full border hairline bg-background flex items-center justify-center hover:bg-accent transition-colors"><ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {listings.slice(0, 8).map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
          <div className="mt-20 text-center">
             <Link to="/browse" className="inline-flex h-14 items-center justify-center rounded-2xl border-2 border-foreground px-10 text-sm font-bold transition-all hover:bg-foreground hover:text-background">
               View Marketplace
             </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-20">
            <h2 className="font-serif text-5xl tracking-tight">Voices of the community</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {reviews.map((rev, i) => (
              <div key={i} className="relative rounded-[2rem] border hairline bg-card p-10 shadow-sm transition-transform hover:scale-[1.02]">
                <Quote className="absolute top-8 right-8 h-8 w-8 text-accent opacity-20" />
                <div className="flex items-center gap-1 mb-6 text-amber-500">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-3 w-3 fill-current" />)}
                </div>
                <p className="text-lg font-medium leading-relaxed italic">"{rev.body}"</p>
                <div className="mt-10 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center font-bold text-lg">{rev.name[0]}</div>
                  <div>
                    <p className="font-bold text-sm">{rev.name}</p>
                    <p className="text-xs text-muted-foreground">{rev.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Lender Premium Section */}
      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="group relative overflow-hidden rounded-[3rem] bg-foreground px-10 py-24 text-background md:px-20 md:py-40">
          <div className="relative z-10 flex flex-col items-center text-center">
            <h2 className="font-serif text-6xl leading-tight tracking-tighter md:text-8xl">
              Earn while you <br /><span className="italic text-background/40">aren't using it.</span>
            </h2>
            <p className="mt-10 max-w-xl text-xl text-background/70 leading-relaxed">
              Your high-end gear shouldn't collect dust. List it on Rental Hub and join a elite community of lenders earning passive income every month.
            </p>
            <div className="mt-14 flex flex-col sm:flex-row gap-6">
              <Link
                to="/dashboard/new"
                className="inline-flex h-16 items-center gap-3 rounded-2xl bg-background px-10 text-base font-bold text-foreground transition-all hover:scale-105 active:scale-95 shadow-xl shadow-black/10"
              >
                Get Started Now <ArrowRight className="h-5 w-5" />
              </Link>
              <button className="inline-flex h-16 items-center gap-3 rounded-2xl border border-background/20 px-10 text-base font-bold text-background transition-all hover:bg-background/10">
                How insurance works
              </button>
            </div>
            
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-12 pt-20 border-t border-white/10 w-full">
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-serif">$840+</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-background/40 mt-2">Avg. Monthly Earnings</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-serif">100%</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-background/40 mt-2">Insurance Coverage</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-serif">5min</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-background/40 mt-2">To List An Item</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-4xl font-serif">No Fees</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-background/40 mt-2">To Post A Listing</span>
               </div>
            </div>
          </div>
          
          {/* Abstract background graphics */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-full opacity-10 pointer-events-none">
             <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-white blur-[120px]" />
             <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-white blur-[120px]" />
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="bg-card border-t hairline py-20">
         <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 md:grid-cols-4 lg:grid-cols-5">
               <div className="md:col-span-2">
                  <Link to="/" className="text-2xl font-serif font-bold tracking-tighter">Rental Hub</Link>
                  <p className="mt-6 max-w-sm text-sm text-muted-foreground leading-relaxed">
                    The world's leading marketplace for high-end peer-to-peer rentals. Experience luxury, technology, and convenience without the burden of ownership.
                  </p>
                  <div className="mt-8 flex gap-4">
                     {['Twitter', 'Instagram', 'LinkedIn'].map(s => (
                       <button key={s} className="h-10 w-10 rounded-full border hairline flex items-center justify-center text-xs font-bold hover:bg-foreground hover:text-background transition-colors">{s[0]}</button>
                     ))}
                  </div>
               </div>
               <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-6">Marketplace</h4>
                  <ul className="space-y-4 text-sm font-medium">
                     <li><Link to="/browse" className="hover:text-muted-foreground transition-colors">All Categories</Link></li>
                     <li><Link to="/browse" className="hover:text-muted-foreground transition-colors">New Arrivals</Link></li>
                     <li><Link to="/browse" className="hover:text-muted-foreground transition-colors">Featured Items</Link></li>
                     <li><Link to="/browse" className="hover:text-muted-foreground transition-colors">Trust & Safety</Link></li>
                  </ul>
               </div>
               <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-6">Company</h4>
                  <ul className="space-y-4 text-sm font-medium">
                     <li><button className="hover:text-muted-foreground transition-colors">About Us</button></li>
                     <li><button className="hover:text-muted-foreground transition-colors">Careers</button></li>
                     <li><button className="hover:text-muted-foreground transition-colors">Press</button></li>
                     <li><button className="hover:text-muted-foreground transition-colors">Contact</button></li>
                  </ul>
               </div>
               <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-6">Support</h4>
                  <ul className="space-y-4 text-sm font-medium">
                     <li><button className="hover:text-muted-foreground transition-colors">Help Center</button></li>
                     <li><button className="hover:text-muted-foreground transition-colors">Insurance</button></li>
                     <li><button className="hover:text-muted-foreground transition-colors">Rules</button></li>
                     <li><button className="hover:text-muted-foreground transition-colors">Terms</button></li>
                  </ul>
               </div>
            </div>
            <div className="mt-20 pt-8 border-t hairline flex flex-col md:flex-row items-center justify-between gap-6">
               <p className="text-xs text-muted-foreground">© 2026 Rental Hub Inc. All rights reserved.</p>
               <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  <button className="hover:text-foreground">Privacy Policy</button>
                  <button className="hover:text-foreground">Terms of Service</button>
                  <button className="hover:text-foreground">Cookie Policy</button>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}

function Field({ icon, label, placeholder }: { icon: React.ReactNode; label: string; placeholder: string }) {
  return (
    <label className="flex flex-col gap-1.5 px-6 py-5 transition-colors hover:bg-accent/40 cursor-text">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">{label}</span>
      <span className="flex items-center gap-3 text-sm">
        <span className="text-muted-foreground/70">{icon}</span>
        <input className="w-full bg-transparent text-sm font-bold outline-none placeholder:text-muted-foreground/30" placeholder={placeholder} />
      </span>
    </label>
  );
}

function getCategoryIcon(slug: string) {
  switch (slug) {
    case "homes": return <MapPin className="h-6 w-6" />;
    case "cars": return <Car className="h-6 w-6" />;
    case "electronics": return <Laptop className="h-6 w-6" />;
    case "cameras": return <Camera className="h-6 w-6" />;
    case "tools": return <Hammer className="h-6 w-6" />;
    case "fashion": return <ShoppingBag className="h-6 w-6" />;
    case "furniture": return <Sofa className="h-6 w-6" />;
    case "sports": return <Trophy className="h-6 w-6" />;
    case "events": return <PartyPopper className="h-6 w-6" />;
    case "bikes": return <Bike className="h-6 w-6" />;
    case "office": return <Monitor className="h-6 w-6" />;
    case "gaming": return <Gamepad2 className="h-6 w-6" />;
    default: return <Star className="h-6 w-6" />;
  }
}
