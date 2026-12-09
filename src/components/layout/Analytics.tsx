import { features } from "@/config/site";

/**
 * Analytics hook point. Empty by default. When a provider is configured, the
 * script must load only after visitor consent; a consent banner is planned with
 * the provider and is intentionally not built in this phase.
 */
export function Analytics() {
  if (!features.analytics) return null;
  return null;
}
