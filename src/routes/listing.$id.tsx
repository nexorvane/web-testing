import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, MapPin, MessageSquare, Star } from "lucide-react";
import { getListing, listings, reviews } from "@/lib/data";
import { ListingCard } from "@/components/rental/ListingCard";

export const Route = createFileRoute("/listing/$id")({
  loader: ({ params }) => {
    const listing = getListing(params.id);
    if (!listing) throw notFound();
    return listing;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Listing"} — Rental Hub` },
      { name: "description", content: loaderData?.description?.slice(0, 150) ?? "" },
      { property: "og:image", content: loaderData?.image ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-serif text-4xl">Listing not found</h1>
      <Link to="/browse" className="mt-6 inline-block text-sm underline">Back to browse</Link>
    </div>
  ),
  errorComponent: ({ error }) => <div className="mx-auto max-w-3xl px-6 py-32 text-center">{error.message}</div>,
  component: ListingDetail,
});

function ListingDetail() {
  const listing = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const [days, setDays] = useState(3);
  const subtotal = listing.pricePerDay * days;
  const fee = Math.round(subtotal * 0.09);
  const total = subtotal + fee;
  const similar = listings.filter((l) => l.id !== listing.id && l.category === listing.category).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <nav className="text-xs uppercase tracking-wider text-muted-foreground">
        <Link to="/browse" className="hover:text-foreground">Browse</Link>
        <span className="mx-2">/</span>
        <Link to="/browse" search={{ category: listing.category }} className="hover:text-foreground">{listing.category}</Link>
      </nav>

      <div className="mt-6 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-lg border hairline bg-muted">
            <img src={listing.gallery[active]} alt={listing.title} className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {listing.gallery.map((g, i) => (
              <button key={i} onClick={() => setActive(i)} className={`overflow-hidden rounded-md border ${active === i ? "border-foreground" : "hairline"}`}>
                <img src={g} alt="" className="aspect-[4/3] w-full object-cover" />
              </button>
            ))}
          </div>

          <header className="mt-10">
            <h1 className="font-serif text-5xl tracking-tight">{listing.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5 fill-current text-foreground" /> {listing.rating} · {listing.reviews} reviews</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {listing.location}</span>
              <span>${listing.pricePerDay} / day</span>
            </div>
          </header>

          <section className="mt-10 border-t hairline pt-8">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-full border hairline font-serif">{listing.owner.name[0]}</div>
              <div>
                <p className="text-sm">Hosted by <span className="font-medium">{listing.owner.name}</span></p>
                <p className="text-xs text-muted-foreground">Host since {listing.owner.since} · {listing.owner.rating} rating</p>
              </div>
              <button className="ml-auto inline-flex items-center gap-2 rounded-md border hairline px-4 py-2 text-sm transition-colors hover:bg-accent">
                <MessageSquare className="h-4 w-4" /> Message
              </button>
            </div>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-foreground/85">{listing.description}</p>
          </section>

          <section className="mt-12 grid gap-10 border-t hairline pt-10 md:grid-cols-3">
            <Group title="Specifications" items={listing.specs.map((s) => `${s.label}: ${s.value}`)} />
            <Group title="Included" items={listing.features} />
            <Group title="Rules" items={listing.rules} />
          </section>

          <section className="mt-16 border-t hairline pt-10">
            <h2 className="font-serif text-3xl tracking-tight">Reviews</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {reviews.map((r) => (
                <article key={r.name} className="rounded-md border hairline p-5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{r.name}</span>
                    <span>{r.date}</span>
                  </div>
                  <div className="mt-2 flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-3 w-3 ${i < r.rating ? "fill-current text-foreground" : "text-muted-foreground/30"}`} />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-foreground/85">{r.body}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Booking panel */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border hairline bg-card p-6">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="font-serif text-3xl">${listing.pricePerDay}</span>
                <span className="text-sm text-muted-foreground"> / day</span>
              </div>
              <span className={`text-xs uppercase tracking-wider ${listing.available ? "text-foreground" : "text-muted-foreground"}`}>
                {listing.available ? "Available" : "Booked"}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border hairline bg-border">
              <Cell label="Check-in" value="Jun 12, 2026" />
              <Cell label="Check-out" value="Jun 15, 2026" />
            </div>

            <div className="mt-4 flex items-center justify-between rounded-md border hairline px-4 py-3 text-sm">
              <span className="text-muted-foreground">Days</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setDays(Math.max(1, days - 1))} className="h-6 w-6 rounded border hairline">−</button>
                <span className="w-6 text-center">{days}</span>
                <button onClick={() => setDays(days + 1)} className="h-6 w-6 rounded border hairline">+</button>
              </div>
            </div>

            <dl className="mt-6 space-y-2 text-sm">
              <Row label={`$${listing.pricePerDay} × ${days} days`} value={`$${subtotal}`} />
              <Row label="Service fee" value={`$${fee}`} />
              <div className="my-3 border-t hairline" />
              <Row label="Total" value={`$${total}`} bold />
            </dl>

            <Link
              to="/book/$id"
              params={{ id: listing.id }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-foreground py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Book now <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 text-center text-xs text-muted-foreground">You won't be charged yet.</p>
          </div>
        </aside>
      </div>

      {/* Similar */}
      <section className="mt-24 border-t hairline pt-14">
        <h2 className="font-serif text-3xl tracking-tight">Similar listings</h2>
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((l) => <ListingCard key={l.id} listing={l} />)}
        </div>
      </section>
    </div>
  );
}

function Group({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-xs font-medium uppercase tracking-[0.18em]">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-foreground/85">
        {items.map((i) => <li key={i}>· {i}</li>)}
      </ul>
    </div>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card p-4">
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm">{value}</div>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className={bold ? "font-medium" : "text-muted-foreground"}>{label}</dt>
      <dd className={bold ? "font-medium" : ""}>{value}</dd>
    </div>
  );
}
