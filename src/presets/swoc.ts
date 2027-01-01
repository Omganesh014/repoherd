import type { Preset } from "./index.js";

// Social Winter of Code (Season 7, 2027)
// Official source: https://www.swoc.in (verified 2027-01-01)
// Only program-wide defaults belong here; leave project-specific rules (such as templates or stale schedules) to the maintainer.
export const swoc: Preset = {
  claims: {
    required_labels: ["SWoC27"],
  },
  checks: {
    author_assigned: { enabled: true },
    duplicate_pr: { enabled: true },
  },
};
