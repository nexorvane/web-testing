import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { getListing } from "@/lib/data";

export const Route = createFileRoute("/book/$id")({
  loader: ({ params }) => {
    const l = getListing(params.id);
    if (!l) throw notFound();
    return l;
  },
  head: () => ({ meta: [{ title: "Book — Rental Hub" }] }),
  notFoundComponent: () => <div className="mx-auto max-w-3xl px-6 py-32 text-center font-serif text-3xl">Listing not found</div>,
  errorComponent: ({ error }) => <div className="px-6 py-32 text-center">{error.message}</div>,
  component: BookFlow,
});

const steps = ["Dates", "Details", "Payment", "Confirmation"];

function BookFlow() {
  const listing = Route.useLoaderData();
  const [step, setStep] = useState(0);
  const [days] = useState(3);
  const subtotal = listing.pricePerDay * days;
  const fee = Math.round(subtotal * 0.09);
  const total = subtotal + fee;

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <Link to="/listing/$id" params={{ id: listing.id }} className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3 w-3" /> Back to listing
      </Link>

      <div className="mt-6 grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <ol className="mb-10 flex items-center gap-3 text-xs uppercase tracking-[0.16em]">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className={`grid h-6 w-6 place-items-center rounded-full border ${i <= step ? "border-foreground bg-foreground text-background" : "hairline text-muted-foreground"}`}>{i + 1}</span>
                <span className={i <= step ? "text-foreground" : "text-muted-foreground"}>{s}</span>
                {i < steps.length - 1 && <span className="h-px w-8 bg-border" />}
              </li>
            ))}
          </ol>

          <div className="rounded-lg border hairline bg-card p-8 fade-up" key={step}>
            {step === 0 && (
              <Section title="Select your dates">
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border hairline bg-border">
                  <Cell label="Check-in" value="Jun 12, 2026" />
                  <Cell label="Check-out" value="Jun 15, 2026" />
                </div>
                <p className="mt-6 text-sm text-muted-foreground">3 nights · ${listing.pricePerDay}/day</p>
              </Section>
            )}
            {step === 1 && (
              <Section title="Confirm your details">
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Full name" value="Alex Morgan" />
                  <Field label="Email" value="alex@morgan.co" />
                  <Field label="Phone" value="+1 415 555 0142" />
                  <Field label="ID document" value="Passport · verified" />
                </div>
              </Section>
            )}
            {step === 2 && (
              <Section title="Payment">
                <div className="space-y-4">
                  <Field label="Card number" value="•••• •••• •••• 4242" />
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Expiry" value="04 / 28" />
                    <Field label="CVC" value="•••" />
                  </div>
                  <Field label="Billing ZIP" value="94114" />
                </div>
              </Section>
            )}
            {step === 3 && (
              <div className="py-12 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border hairline">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="mt-6 font-serif text-4xl tracking-tight">Booking confirmed</h2>
                <p className="mt-3 text-sm text-muted-foreground">A receipt has been sent to your email.<br/>The host will reach out within 24 hours.</p>
                <Link to="/dashboard" className="mt-8 inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm text-background">
                  Go to dashboard <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}

            {step < 3 && (
              <div className="mt-10 flex items-center justify-between">
                <button
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="text-sm text-muted-foreground hover:text-foreground disabled:opacity-30"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep((s) => s + 1)}
                  className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm text-background hover:opacity-90"
                >
                  {step === 2 ? "Confirm and pay" : "Continue"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        <aside className="md:sticky md:top-24 md:self-start">
          <div className="rounded-lg border hairline bg-card p-6">
            <div className="flex gap-4">
              <img src={listing.image} alt={listing.title} className="h-20 w-20 rounded-md object-cover" />
              <div>
                <h3 className="font-serif text-lg leading-tight">{listing.title}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{listing.location}</p>
              </div>
            </div>
            <div className="my-6 border-t hairline" />
            <dl className="space-y-2 text-sm">
              <Row label={`$${listing.pricePerDay} × ${days} days`} value={`$${subtotal}`} />
              <Row label="Service fee" value={`$${fee}`} />
              <div className="my-3 border-t hairline" />
              <Row label="Total" value={`$${total}`} bold />
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-3xl tracking-tight">{title}</h2>
      <div className="mt-6">{children}</div>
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
function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
      <input defaultValue={value} className="mt-1 block w-full rounded-md border hairline bg-background px-3 py-2 text-sm outline-none focus:border-foreground" />
    </label>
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
