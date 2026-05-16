import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/settings")({ component: Settings });

function Settings() {
  return (
    <div>
      <h2 className="font-serif text-3xl tracking-tight">Settings</h2>
      <div className="mt-6 max-w-xl space-y-6 rounded-lg border hairline bg-card p-6">
        <Field label="Display name" value="Alex Morgan" />
        <Field label="Email" value="alex@morgan.co" />
        <Field label="Location" value="San Francisco, US" />
        <Field label="Currency" value="USD" />
        <button className="rounded-md bg-foreground px-5 py-2.5 text-sm text-background hover:opacity-90">Save changes</button>
      </div>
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
