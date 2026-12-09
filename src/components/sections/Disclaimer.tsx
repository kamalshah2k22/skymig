import { ShieldCheck } from "lucide-react";
import { getSite } from "@/lib/data";
import { ph } from "@/lib/placeholder";
import { cn } from "@/lib/cn";

/** Regulatory disclaimer box for service pages. Text comes from site config. */
export async function Disclaimer({ className }: { className?: string }) {
  const { disclaimer } = await getSite();
  return (
    <aside
      aria-label={disclaimer.title}
      className={cn("rounded-lg border border-line bg-white p-6 md:p-8", className)}
      {...ph(disclaimer.meta)}
    >
      <p className="flex items-center gap-2 text-small font-semibold">
        <ShieldCheck aria-hidden="true" strokeWidth={1.5} className="size-4" />
        {disclaimer.title}
      </p>
      <div className="mt-3 space-y-2 text-small text-muted">
        {disclaimer.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </aside>
  );
}
