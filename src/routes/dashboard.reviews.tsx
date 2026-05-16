import { createFileRoute } from "@tanstack/react-router";
import { reviews } from "@/lib/data";
import { Star } from "lucide-react";

export const Route = createFileRoute("/dashboard/reviews")({ component: Reviews });

function Reviews() {
  return (
    <div>
      <h2 className="font-serif text-3xl tracking-tight">Reviews</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {reviews.map((r) => (
          <article key={r.name} className="rounded-md border hairline p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{r.name}</span><span>{r.date}</span>
            </div>
            <div className="mt-2 flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className={`h-3 w-3 ${i < r.rating ? "fill-current text-foreground" : "text-muted-foreground/30"}`} />)}</div>
            <p className="mt-3 text-sm">{r.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
