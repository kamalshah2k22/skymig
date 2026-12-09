import { cn } from "@/lib/cn";

/**
 * Small section label. With an index it reads "01 / Services".
 * Usage: <Eyebrow index={1}>Services</Eyebrow>
 */
export function Eyebrow({
  children,
  index,
  className,
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-eyebrow font-semibold text-muted uppercase [.tone-dark_&]:text-muted-dark",
        className,
      )}
    >
      {index !== undefined && (
        <>
          <span className="text-ink tabular-nums [.tone-dark_&]:text-white">
            {String(index).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
        </>
      )}
      <span>{children}</span>
    </p>
  );
}
