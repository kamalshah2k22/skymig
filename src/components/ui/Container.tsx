import { cn } from "@/lib/cn";

/** Horizontal page container with responsive gutters. Use size="prose" for reading width. */
export function Container({
  children,
  className,
  size = "site",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "site" | "prose";
  as?: "div" | "section" | "header" | "footer" | "nav";
}) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-gutter",
        size === "site" ? "max-w-site" : "max-w-prose",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
