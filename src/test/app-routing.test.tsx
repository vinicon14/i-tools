import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("serves the age calculator on its own path in every public language prefix", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/calculadora-de-idade").at(-1)?.routeId).toBe(
      "/calculadora-de-idade",
    );
    expect(router.matchRoutes("/en/calculadora-de-idade").at(-1)?.routeId).toBe(
      "/$lang/calculadora-de-idade",
    );
    expect(router.matchRoutes("/ja/calculadora-de-idade").at(-1)?.routeId).toBe(
      "/$lang/calculadora-de-idade",
    );
    expect(router.matchRoutes("/pt/calculadora-de-idade").at(-1)?.routeId).toBe(
      "/$lang/calculadora-de-idade",
    );
  });
});
