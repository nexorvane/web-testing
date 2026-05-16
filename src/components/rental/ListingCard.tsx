import { Link } from "@tanstack/react-router";
import { Heart, Star, MapPin } from "lucide-react";
import type { Listing } from "@/lib/data";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      to="/listing/$id"
      params={{ id: listing.id }}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border hairline bg-muted transition-shadow duration-500 group-hover:shadow-xl group-hover:shadow-foreground/[0.03]">
        <img
          src={listing.image}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.05]"
        />
        <button
          aria-label="Save"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-black/20 text-white backdrop-blur-md transition-all hover:bg-black/40 hover:scale-110 active:scale-95"
        >
          <Heart className="h-4 w-4" />
        </button>
        <div className={`absolute bottom-4 left-4 rounded-full border hairline px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md transition-colors ${
          listing.available 
            ? "bg-background/80 border-white/20 text-foreground" 
            : "bg-black/40 border-white/10 text-white/60"
        }`}>
          {listing.available ? "Available Now" : "Currently Booked"}
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl leading-[1.2] tracking-tight text-foreground transition-colors group-hover:text-muted-foreground">{listing.title}</h3>
          <div className="flex items-center gap-1 shrink-0 bg-accent/30 px-2 py-0.5 rounded-lg border hairline">
            <Star className="h-3 w-3 fill-current text-foreground" />
            <span className="text-[11px] font-bold">{listing.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span className="text-xs font-medium uppercase tracking-wider">{listing.location}</span>
        </div>

        <div className="mt-1 flex items-baseline gap-1">
          <span className="text-lg font-bold text-foreground">${listing.pricePerDay}</span>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">/ day</span>
        </div>
      </div>
    </Link>
  );
}