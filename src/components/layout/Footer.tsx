import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-32 border-t hairline">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-sm border border-foreground/70" />
            <span className="font-serif text-xl tracking-tight">Rental Hub</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            A calmer marketplace for renting almost anything, by the day or the hour.
          </p>
        </div>
        <FooterCol title="Explore" links={[["Browse", "/browse"], ["Categories", "/browse"], ["How it works", "/"]]} />
        <FooterCol title="Hosts" links={[["List an item", "/dashboard/new"], ["Dashboard", "/dashboard"], ["Trust & safety", "/"]]} />
        <FooterCol title="Company" links={[["About", "/"], ["Contact", "/"], ["Press", "/"]]} />
      </div>
      <div className="border-t hairline">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Rental Hub. All rights reserved.</span>
          <span>Made with care, in many cities.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="text-xs font-medium uppercase tracking-[0.18em] text-foreground">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link to={href} className="transition-colors hover:text-foreground">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}