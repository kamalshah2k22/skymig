import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFoundCopy } from "@/content/copy/common";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

export default function NotFound() {
  return (
    <section className="py-section">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>{notFoundCopy.eyebrow}</Eyebrow>
          <Heading level={1} text={notFoundCopy.title} className="mt-6" />
          <p className="mt-6 max-w-prose text-lead text-muted">{notFoundCopy.body}</p>
        </div>
        <ul className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {notFoundCopy.links.map((l) => (
            <li
              key={l.href}
              className="border-b border-line sm:odd:border-r lg:border-r lg:last:border-r-0"
            >
              <Link
                href={l.href}
                className="group flex items-center justify-between px-1 py-6 font-display text-h3 font-bold sm:px-6"
              >
                {l.label}
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-5 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
