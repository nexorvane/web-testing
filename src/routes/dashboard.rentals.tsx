import { createFileRoute } from "@tanstack/react-router";
import { bookings } from "@/lib/data";

export const Route = createFileRoute("/dashboard/rentals")({ component: Rentals });

function Rentals() {
  return (
    <div>
      <h2 className="font-serif text-3xl tracking-tight">My rentals</h2>
      <div className="mt-6 overflow-hidden rounded-lg border hairline">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="p-4">Item</th>
              <th className="p-4">Dates</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y hairline">
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-accent/40">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={b.listing.image} alt="" className="h-10 w-10 rounded object-cover" />
                    <div>
                      <div className="font-medium">{b.listing.title}</div>
                      <div className="text-xs text-muted-foreground">{b.listing.location}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-muted-foreground">{b.from} → {b.to}</td>
                <td className="p-4"><span className="rounded-full border hairline px-2.5 py-1 text-xs">{b.status}</span></td>
                <td className="p-4 text-right">${b.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
