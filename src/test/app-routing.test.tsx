import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree });
    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches dedicated SEO service pages and LGPD privacy page", () => {
    const router = createRouter({ routeTree });

    expect(router.matchRoutes("/automacao-residencial").at(-1)?.routeId).toBe(
      "/automacao-residencial",
    );
    expect(router.matchRoutes("/consultoria-ia").at(-1)?.routeId).toBe("/consultoria-ia");
    expect(router.matchRoutes("/privacidade").at(-1)?.routeId).toBe("/privacidade");
  });
});
