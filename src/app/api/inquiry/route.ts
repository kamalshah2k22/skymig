import { inquirySchema } from "@/schemas/inquiry";
import { getCategoryBySlug, getOffering, getOfficeBySlug } from "@/lib/data";
import { sendInquiry } from "@/lib/inquiry";

/** Minimum time a person plausibly needs to complete the form. */
const MIN_FILL_MS = 3_000;
/** Forms older than this are treated as stale. */
const MAX_FILL_MS = 24 * 60 * 60 * 1000;

type ErrorBody = {
  ok: false;
  reason: "invalid" | "spam" | "not-configured" | "failed";
  fields?: Record<string, string>;
};

const json = (body: { ok: true } | ErrorBody, status: number) => Response.json(body, { status });

/**
 * Receives contact form enquiries. Validates with the same zod schema as the
 * client, applies honeypot and timing checks, checks references against
 * content, then hands off to sendInquiry(). Nothing is stored.
 */
export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, reason: "invalid" }, 400);
  }

  const parsed = inquirySchema.safeParse(payload);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (key === "website" || key === "startedAt") return json({ ok: false, reason: "spam" }, 400);
      fields[key] ??= issue.message;
    }
    return json({ ok: false, reason: "invalid", fields }, 422);
  }

  const data = parsed.data;
  const elapsed = Date.now() - data.startedAt;
  if (data.website || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return json({ ok: false, reason: "spam" }, 400);
  }

  const [category, offering, office] = await Promise.all([
    getCategoryBySlug(data.category),
    getOffering(data.category, data.destination),
    data.office ? getOfficeBySlug(data.office) : Promise.resolve(undefined),
  ]);
  const fields: Record<string, string> = {};
  if (!category) fields.category = "Please choose a service from the list.";
  if (!offering) fields.destination = "Please choose a destination offered for this service.";
  if (data.office && !office) fields.office = "Please choose an office from the list.";
  if (Object.keys(fields).length) return json({ ok: false, reason: "invalid", fields }, 422);

  try {
    const result = await sendInquiry({
      ...data,
      categoryName: category!.fullName,
      destinationName: offering!.destinationEntity.name,
      officeName: office ? `${office.city}, ${office.country.name}` : undefined,
      receivedAt: new Date().toISOString(),
    });
    if (result.status === "not-configured")
      return json({ ok: false, reason: "not-configured" }, 503);
    return json({ ok: true }, 200);
  } catch {
    return json({ ok: false, reason: "failed" }, 502);
  }
}
