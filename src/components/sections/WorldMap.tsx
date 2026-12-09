import type { Office } from "@/schemas/office";
import { cn } from "@/lib/cn";
import { WORLD, WORLD_DOTS } from "./world-dots";

/**
 * Stylised dot-matrix world (Natural Earth land, public domain) with a marker per
 * office city. Decorative: the same information is available as text in the office list.
 */
export function WorldMap({ offices, className }: { offices: Office[]; className?: string }) {
  const project = (lat: number, lng: number) => {
    const lon = lng < WORLD.lonStart ? lng + 360 : lng;
    return { x: (lon - WORLD.lonStart) / WORLD.step, y: (WORLD.latMax - lat) / WORLD.step };
  };
  return (
    <svg
      viewBox={`-1 -1 ${WORLD.width + 1} ${WORLD.height + 1}`}
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <path
        d={WORLD_DOTS}
        stroke="currentColor"
        strokeWidth={0.42}
        strokeLinecap="round"
        className="text-white/25"
      />
      {offices.map((o) => {
        const p = project(o.marker.lat, o.marker.lng);
        const head = o.role === "head";
        return (
          <g key={o.slug} transform={`translate(${p.x} ${p.y})`}>
            <circle r={head ? 2.6 : 1.9} className="fill-sky-light/20" />
            <circle r={head ? 0.95 : 0.7} className={head ? "fill-sky-light" : "fill-white"} />
          </g>
        );
      })}
    </svg>
  );
}
