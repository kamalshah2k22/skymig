import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Text link with a trailing arrow that nudges on hover. */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-small font-semibold text-ink underline-offset-4 hover:underline [.tone-dark_&]:text-white",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
      />
    </Link>
  );
}
