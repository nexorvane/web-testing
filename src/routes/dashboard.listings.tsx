import { createFileRoute, Link } from "@tanstack/react-router";
import { listings } from "@/lib/data";
import { Pencil, Trash2, ExternalLink, MoreVertical } from "lucide-react";

export const Route = createFileRoute("/dashboard/listings")({ component: MyListings });

function MyListings() {
  const mine = listings.slice(0, 6);
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-4xl tracking-tight">My listings</h2>
          <p className="mt-2 text-sm text-muted-foreground">Manage your rentals and monitor their performance.</p>
        </div>
        <Link to="/dashboard/new" className="inline-flex h-11 items-center justify-center rounded-xl bg-foreground px-6 text-sm font-bold text-background transition-opacity hover:opacity-90 active:scale-[0.98]">
          + Add New Listing
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border hairline bg-card">
        <div className="grid divide-y hairline">
          <div className="hidden grid-cols-[1fr_120px_120px_100px_120px] items-center gap-4 bg-accent/30 px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground md:grid">
            <div>Item</div>
            <div>Price</div>
            <div>Status</div>
            <div>Performance</div>
            <div className="text-right">Actions</div>
          </div>
          {mine.map((l) => (
            <div key={l.id} className="grid grid-cols-1 items-center gap-4 bg-background p-6 transition-colors hover:bg-accent/5 md:grid-cols-[1fr_120px_120px_100px_120px]">
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border hairline">
                  <img src={l.image} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-foreground">{l.title}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-tight">{l.category}</span>
                    <span className="text-muted-foreground/30 text-xs">·</span>
                    <span className="text-[10px] font-medium text-muted-foreground">{l.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col md:block">
                 <span className="text-xs font-bold text-foreground">${l.pricePerDay}</span>
                 <span className="text-[10px] text-muted-foreground md:block"> / day</span>
              </div>

              <div>
                <span className={`inline-flex items-center gap-1.5 rounded-full border hairline px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${l.available ? "border-green-500/20 bg-green-500/5 text-green-600" : "border-amber-500/20 bg-amber-500/5 text-amber-600"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${l.available ? "bg-green-500" : "bg-amber-500"}`} />
                  {l.available ? "Live" : "Paused"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                 <div className="flex flex-col">
                    <span className="text-xs font-bold text-foreground">12</span>
                    <span className="text-[10px] text-muted-foreground">Bookings</span>
                 </div>
              </div>

              <div className="flex items-center justify-end gap-2">
                <button title="Edit" className="grid h-9 w-9 place-items-center rounded-xl border hairline bg-background text-muted-foreground transition-colors hover:border-foreground hover:text-foreground">
                  <Pencil className="h-4 w-4" />
                </button>
                <button title="View Public" className="grid h-9 w-9 place-items-center rounded-xl border hairline bg-background text-muted-foreground transition-colors hover:border-foreground hover:text-foreground">
                  <ExternalLink className="h-4 w-4" />
                </button>
                <button title="Delete" className="grid h-9 w-9 place-items-center rounded-xl border hairline bg-background text-muted-foreground transition-colors hover:border-red-200 hover:text-red-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
        {mine.length === 0 && (
           <div className="p-20 text-center">
              <p className="text-sm text-muted-foreground">You haven't listed any items yet.</p>
              <Link to="/dashboard/new" className="mt-4 inline-block text-sm font-bold underline underline-offset-4">List your first item</Link>
           </div>
        )}
      </div>
    </div>
  );
}
