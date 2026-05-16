import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Rental Hub" }] }),
  component: DashboardLayout,
});

const nav = [
  { to: "/dashboard", label: "Overview", exact: true },
  { to: "/dashboard/rentals", label: "My Rentals" },
  { to: "/dashboard/listings", label: "My Listings" },
  { to: "/dashboard/messages", label: "Messages" },
  { to: "/dashboard/reviews", label: "Reviews" },
  { to: "/dashboard/settings", label: "Settings" },
];

function DashboardLayout() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="border-b hairline pb-6">
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Account</p>
        <h1 className="mt-2 font-serif text-4xl tracking-tight">Dashboard</h1>
      </div>
      <div className="mt-10 grid gap-12 md:grid-cols-[220px_1fr]">
        <aside className="md:sticky md:top-24 md:self-start">
          <ul className="space-y-1 text-sm">
            {nav.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  activeOptions={{ exact: n.exact }}
                  activeProps={{ className: "bg-accent text-foreground" }}
                  className="block rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/dashboard/new"
            className="mt-8 inline-flex w-full items-center justify-center rounded-md bg-foreground px-4 py-2.5 text-sm text-background hover:opacity-90"
          >
            + Add new listing
          </Link>
        </aside>
        <div><Outlet /></div>
      </div>
    </div>
  );
}
