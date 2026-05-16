import { Link } from "@tanstack/react-router";
import { Search, User } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b hairline bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-sm border border-foreground/70" />
          <span className="font-serif text-xl tracking-tight">Rental Hub</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link to="/browse" className="transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>Browse</Link>
          <Link to="/browse" search={{ category: "homes" }} className="transition-colors hover:text-foreground">Homes</Link>
          <Link to="/browse" search={{ category: "cars" }} className="transition-colors hover:text-foreground">Cars</Link>
          <Link to="/browse" search={{ category: "cameras" }} className="transition-colors hover:text-foreground">Cameras</Link>
          <Link to="/dashboard" className="transition-colors hover:text-foreground">Dashboard</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/browse" className="hidden items-center gap-2 rounded-full border hairline px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:flex">
            <Search className="h-4 w-4" /> Search
          </Link>
          <Link to="/dashboard" className="flex items-center gap-2 rounded-full border hairline px-3 py-2 text-sm transition-colors hover:bg-accent">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Account</span>
          </Link>
        </div>
      </div>
    </header>
  );
}