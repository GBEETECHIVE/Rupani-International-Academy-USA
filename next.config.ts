import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: there are no route handlers, server actions or
  // server-side data fetching — the school interest form posts straight to
  // formsubmit.co from the browser — so the site deploys as plain files
  // behind Apache on shared hosting, with no Node process.
  output: "export",

  // Apache serves /programmes/ from /programmes/index.html with no rewrites.
  trailingSlash: true,

  images: {
    // The Next image optimizer needs a running server; static export has none.
    unoptimized: true,
  },

  // cacheComponents/partialPrefetching are deliberately NOT set: they enable
  // Partial Prerendering, and `next build` fails with
  //   "Invariant: PPR cannot be enabled in export mode".
  // They also buy this site nothing — there are no `use cache` directives, no
  // Suspense boundaries and no server-side fetches to stream.

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
