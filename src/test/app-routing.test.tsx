import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, rootRouteId, RouterProvider } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CartProvider } from "@/context/CartContext";
import { routeTree } from "@/routeTree.gen";

const EXPECTED_ROUTES = [
  "/",
  "/national-news",
  "/international-news",
  "/books",
  "/archives",
  "/premium",
  "/pricing",
  "/youtube-channels",
  "/privacy-policy",
  "/frosted-folder",
  "/article/sample-financial-story",
];

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(EXPECTED_ROUTES)("matches a valid route for %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("renders the homepage without throwing during SSR", async () => {
    const queryClient = new QueryClient();
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      context: { queryClient },
    });
    await router.load();

    const html = renderToString(
      <QueryClientProvider client={queryClient}>
        <CartProvider>
          <RouterProvider router={router} />
        </CartProvider>
      </QueryClientProvider>
    );

    expect(html).toContain("Money Pechu");
    expect(html).not.toContain("This page didn't load");
  });
});
