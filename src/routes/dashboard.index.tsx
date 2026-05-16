import { createFileRoute, Link } from "@tanstack/react-router";
import { bookings, listings } from "@/lib/data";
import { ArrowUpRight, Clock, DollarSign, Package } from "lucide-react";

export const Route = createFileRoute("/dashboard/")({
  component: Overview,
});

function Overview() {
  const active = bookings.filter((b) => b.status === "Active").length;
  const upcoming = bookings.filter((b) => b.status === "Upcoming").length;
  const earnings = listings.slice(0, 3).reduce((s, l) => s + l.pricePerDay * 4, 0);

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-2">
        <h2 className="font-serif text-4xl tracking-tight">Performance Overview</h2>
        <p className="text-sm text-muted-foreground">Your rental business at a glance.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Total Earnings" value={`$${earnings}`} icon={<DollarSign className="h-4 w-4" />} trend="+12.5%" />
        <Stat label="Active Rentals" value={active.toString()} icon={<Clock className="h-4 w-4" />} />
        <Stat label="Upcoming" value={upcoming.toString()} icon={<Clock className="h-4 w-4" />} />
        <Stat label="Active Listings" value="6" icon={<Package className="h-4 w-4" />} />
      </div>

      <section>
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-1">
             <h3 className="font-serif text-2xl tracking-tight">Recent Activity</h3>
             <p className="text-xs text-muted-foreground">Latest bookings and messages.</p>
          </div>
          <Link to="/dashboard/rentals" className="text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors">View all bookings</Link>
        </div>
        
        <div className="mt-6 overflow-hidden rounded-2xl border hairline bg-card">
          <div className="divide-y hairline">
            {bookings.map((b) => (
              <div key={b.id} className="flex items-center gap-4 p-5 transition-colors hover:bg-accent/5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border hairline">
                  <img src={b.listing.image} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-foreground">{b.listing.title}</div>
                  <div className="mt-1 flex items-center gap-2 text-[10px] font-medium text-muted-foreground">
                    <span>{b.from} → {b.to}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                   <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                     b.status === 'Active' ? 'bg-green-500/10 text-green-600' : 
                     b.status === 'Upcoming' ? 'bg-blue-500/10 text-blue-600' : 'bg-muted text-muted-foreground'
                   }`}>
                     {b.status}
                   </span>
                   <span className="text-xs font-bold text-foreground">${b.total}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
         <div className="rounded-2xl border hairline bg-accent/30 p-8">
            <h4 className="font-serif text-xl">Top performing item</h4>
            <div className="mt-6 flex items-center gap-4">
               <img src={listings[0].image} className="h-20 w-20 rounded-xl object-cover" />
               <div>
                  <p className="font-semibold">{listings[0].title}</p>
                  <p className="text-xs text-muted-foreground mt-1">Earned $1,240 this month</p>
                  <Link to="/dashboard/listings" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-foreground">
                     View details <ArrowUpRight className="h-3 w-3" />
                  </Link>
               </div>
            </div>
         </div>
         <div className="rounded-2xl border hairline bg-foreground p-8 text-background">
            <h4 className="font-serif text-xl">Host Support</h4>
            <p className="mt-4 text-sm text-background/70 leading-relaxed">Need help with a rental? Our dedicated host support team is available 24/7 to assist with any issues.</p>
            <button className="mt-6 rounded-xl bg-background px-6 py-2 text-sm font-bold text-foreground transition-transform hover:scale-[1.02]">Contact Support</button>
         </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon, trend }: { label: string; value: string; icon: React.ReactNode; trend?: string }) {
  return (
    <div className="rounded-2xl border hairline bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/50 text-muted-foreground">
           {icon}
        </div>
        {trend && (
          <span className="text-[10px] font-bold text-green-600">{trend}</span>
        )}
      </div>
      <div className="mt-4 flex flex-col">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">{label}</span>
        <span className="mt-1 font-serif text-3xl tracking-tight">{value}</span>
      </div>
    </div>
  );
}
