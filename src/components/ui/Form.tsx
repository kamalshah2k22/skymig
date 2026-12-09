import { cn } from "@/lib/cn";

/**
 * Form primitives. Each Field wires label, hint and error to its control via ids,
 * so errors are announced by assistive technology.
 */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-small font-semibold">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-muted">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-small text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-small font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export const controlClass = (invalid?: boolean) =>
  cn(
    "min-h-12 w-full rounded-md border bg-white px-4 text-body text-ink placeholder:text-muted/80 transition-colors",
    "focus:border-sky focus:outline-2 focus:outline-offset-0 focus:outline-sky",
    invalid ? "border-danger" : "border-field hover:border-ink",
  );

/** aria attributes for a control rendered inside <Field id=...>. */
export const describedBy = (id: string, error?: string, hint?: string) => ({
  "aria-invalid": error ? (true as const) : undefined,
  "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
});
