import { publicEnvSchema, serverEnvSchema } from "@/schemas/env";

/**
 * Validated environment. Imported by server code only (the route handler and
 * the inquiry module). Invalid configuration throws at startup with a clear message.
 */
function parse() {
  const server = serverEnvSchema.safeParse(process.env);
  const pub = publicEnvSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SHOW_PLACEHOLDER_MARKERS: process.env.NEXT_PUBLIC_SHOW_PLACEHOLDER_MARKERS,
    NEXT_PUBLIC_ANALYTICS_PROVIDER: process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER,
    NEXT_PUBLIC_ANALYTICS_ID: process.env.NEXT_PUBLIC_ANALYTICS_ID,
  });
  const issues = [...(server.error?.issues ?? []), ...(pub.error?.issues ?? [])];
  if (issues.length || !server.success || !pub.success) {
    const detail = issues.map((i) => `${i.path.join(".") || "env"}: ${i.message}`).join("\n- ");
    throw new Error(`Invalid environment configuration:\n- ${detail}`);
  }
  return { ...server.data, ...pub.data };
}

export const env = parse();
