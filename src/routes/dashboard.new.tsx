import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Upload, Info, DollarSign, Calendar as CalendarIcon, Image as ImageIcon } from "lucide-react";
import { categories } from "@/lib/data";

export const Route = createFileRoute("/dashboard/new")({ component: NewListing });

const steps = [
  { name: "Basic Info", icon: <Info className="h-4 w-4" /> },
  { name: "Pricing", icon: <DollarSign className="h-4 w-4" /> },
  { name: "Photos", icon: <ImageIcon className="h-4 w-4" /> },
  { name: "Availability", icon: <CalendarIcon className="h-4 w-4" /> },
  { name: "Publish", icon: <Check className="h-4 w-4" /> }
];

function NewListing() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState(categories[0].slug);

  const activeCategory = categories.find(c => c.slug === category);

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/dashboard/listings" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-3 w-3" /> Back to listings
      </Link>
      <div className="mt-8 flex flex-col gap-2">
        <h2 className="font-serif text-4xl tracking-tight">Create your listing</h2>
        <p className="text-sm text-muted-foreground">Fill in the details to start earning from your item.</p>
      </div>

      <div className="mt-12 overflow-hidden rounded-2xl border hairline bg-card shadow-sm">
        <div className="flex border-b hairline bg-accent/30 overflow-x-auto no-scrollbar">
          {steps.map((s, i) => (
            <div 
              key={s.name} 
              className={`flex flex-1 min-w-[140px] items-center gap-3 border-r hairline p-5 transition-colors ${i === step ? "bg-background" : i < step ? "bg-accent/50 opacity-60" : "opacity-40"}`}
            >
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${i <= step ? "border-foreground bg-foreground text-background" : "hairline text-muted-foreground"}`}>
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Step {i + 1}</span>
                <span className="text-xs font-semibold whitespace-nowrap">{s.name}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 md:p-12 min-h-[400px]">
          <div className="fade-up" key={step}>
            {step === 0 && (
              <div className="grid gap-8">
                <Field label="Listing Title" placeholder="e.g. Professional Cinema Camera Kit" />
                
                <div className="grid gap-8 md:grid-cols-2">
                  <label className="block">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Category</span>
                    <select 
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-2 block w-full rounded-xl border hairline bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-foreground/5"
                    >
                      {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                    </select>
                  </label>
                  
                  <label className="block">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Subcategory</span>
                    <select className="mt-2 block w-full rounded-xl border hairline bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-foreground/5">
                      {activeCategory?.subcategories.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Description</span>
                  <textarea rows={5} className="mt-2 block w-full rounded-xl border hairline bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-foreground/5" placeholder="Highlight the key features and condition of your item…" />
                </label>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-10">
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="relative">
                    <Field label="Price per Day" placeholder="0.00" />
                    <DollarSign className="absolute left-3 top-[38px] h-4 w-4 text-muted-foreground" />
                    <div className="mt-2 text-[10px] text-muted-foreground">Recommended: $45 - $60 for this category</div>
                  </div>
                  <div className="relative">
                    <Field label="Price per Hour (Optional)" placeholder="0.00" />
                    <DollarSign className="absolute left-3 top-[38px] h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                
                <hr className="hairline" />
                
                <div className="grid gap-8 md:grid-cols-2">
                  <Field label="Pickup Location" placeholder="e.g. Shoreditch, London" />
                  <Field label="Security Deposit (Optional)" placeholder="0.00" />
                </div>

                <div className="rounded-xl border hairline bg-accent/30 p-6">
                   <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                     <ShieldCheck className="h-4 w-4" /> Insurance Tip
                   </h4>
                   <p className="mt-2 text-xs text-muted-foreground">Items over $500 are automatically covered by our Basic Protection Plan. You can opt for Premium Protection for more valuable gear.</p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed hairline bg-accent/10 py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background shadow-sm">
                    <Upload className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="mt-4 font-semibold">Upload your photos</h3>
                  <p className="mt-2 text-xs text-muted-foreground max-w-xs">Drag and drop high-quality images. Listings with 5+ photos earn 40% more.</p>
                  <button className="mt-6 rounded-xl bg-foreground px-6 py-2 text-sm font-medium text-background">Select Files</button>
                </div>
                
                <div className="mt-8 grid gap-4 grid-cols-2 sm:grid-cols-4 lg:grid-cols-5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="aspect-square rounded-xl border hairline bg-accent/20 flex items-center justify-center text-muted-foreground/30">
                      <ImageIcon className="h-6 w-6" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-12 md:grid-cols-[1fr_300px]">
                <div>
                  <h3 className="font-serif text-xl">Select available dates</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Click to mark dates as unavailable or booked elsewhere.</p>
                  <div className="mt-8 grid grid-cols-7 gap-2 text-center text-xs">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
                      <span key={d} className="font-bold text-muted-foreground/50">{d}</span>
                    ))}
                    {[...Array(31)].map((_, i) => (
                      <button key={i} className={`aspect-square flex items-center justify-center rounded-xl border hairline transition-all hover:border-foreground ${i % 7 === 0 ? "bg-accent/30 text-muted-foreground" : "bg-background"}`}>
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="rounded-2xl border hairline bg-accent/30 p-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider">Quick Rules</h4>
                    <div className="mt-4 space-y-4">
                      <RuleToggle label="Instant Booking" />
                      <RuleToggle label="Weekend only" />
                      <RuleToggle label="Min. 2 day rental" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-foreground text-background">
                  <Check className="h-10 w-10" />
                </div>
                <h3 className="mt-8 font-serif text-4xl tracking-tight">Your listing is live!</h3>
                <p className="mt-4 text-base text-muted-foreground max-w-sm mx-auto">Congratulations! Your item is now visible to thousands of potential renters in our marketplace.</p>
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link to="/dashboard/listings" className="inline-flex h-12 items-center gap-2 rounded-xl bg-foreground px-8 text-sm font-semibold text-background">
                    Manage Listing <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button className="h-12 px-8 text-sm font-semibold text-muted-foreground hover:text-foreground">Preview Public Page</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {step < 4 && (
          <div className="flex items-center justify-between border-t hairline bg-accent/10 p-6 md:px-12">
            <button 
              disabled={step === 0} 
              onClick={() => setStep((s) => Math.max(0, s - 1))} 
              className="inline-flex h-11 items-center px-6 text-sm font-semibold text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
            >
              Previous Step
            </button>
            <button 
              onClick={() => setStep((s) => s + 1)} 
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-foreground px-8 text-sm font-bold text-background transition-all hover:opacity-90 active:scale-[0.98]"
            >
              {step === 3 ? "Publish Listing" : "Save & Continue"} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block flex-1">
      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
      <input 
        placeholder={placeholder} 
        className="mt-2 block w-full rounded-xl border hairline bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-foreground/5 placeholder:text-muted-foreground/30" 
      />
    </label>
  );
}

function RuleToggle({ label }: { label: string }) {
  const [active, setActive] = useState(false);
  return (
    <button 
      onClick={() => setActive(!active)}
      className="flex w-full items-center justify-between group"
    >
      <span className={`text-xs font-medium transition-colors ${active ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
      <div className={`h-5 w-9 rounded-full border hairline transition-all flex items-center p-0.5 ${active ? "bg-foreground border-foreground" : "bg-background"}`}>
        <div className={`h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform ${active ? "translate-x-4" : "translate-x-0"}`} />
      </div>
    </button>
  );
}

function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
