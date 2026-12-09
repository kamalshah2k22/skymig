import Link from "next/link";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "accent" | "secondary" | "inverse" | "secondary-dark";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-small font-semibold transition-[background-color,color,border-color] duration-200 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  /** Black fill. The default call to action. */
  primary: "bg-ink text-white hover:bg-charcoal/85",
  /** Blue fill. Only for the single top CTA in the header and hero. */
  accent: "bg-sky text-white hover:bg-sky-hover",
  /** Outline on light backgrounds. */
  secondary: "border border-ink/80 text-ink hover:bg-ink hover:text-white",
  /** White fill on dark backgrounds. */
  inverse: "bg-white text-ink hover:bg-paper",
  /** Outline on dark backgrounds. */
  "secondary-dark":
    "border border-white/40 text-white hover:border-white hover:bg-white hover:text-ink",
};

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

/** A link styled as a button. Usage: <ButtonLink href="/contact" variant="primary">Contact Us</ButtonLink> */
export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  external,
  ...rest
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">) {
  if (external) {
    return (
      <a
        href={href}
        className={buttonClass(variant, className)}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className,
  ...rest
}: { variant?: ButtonVariant } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={buttonClass(variant, className)} {...rest} />;
}
