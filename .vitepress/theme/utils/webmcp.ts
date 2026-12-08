import { ORIGIN } from "../constants";

// WebMCP (https://webmachinelearning.github.io/webmcp/) lets AI agents in the
// browser call site actions as tools. Browsers without it skip registration.

type ModelContext = {
  registerTool: (tool: {
    name: string;
    description: string;
    inputSchema: object;
    execute: (input: any) => Promise<unknown>;
  }) => Promise<unknown> | unknown;
};

type PagefindResult = {
  url: string;
  excerpt: string;
  meta: { title?: string };
};

type Pagefind = {
  search: (
    query: string,
  ) => Promise<{ results: { data: () => Promise<PagefindResult> }[] }>;
};

const MAX_RESULTS = 10;

// The Pagefind bundle exists only after a production build, so it is loaded
// from its served path at call time. The path is a variable, not a literal,
// so that Rollup does not try to bundle it.
const PAGEFIND_URL = "/pagefind/pagefind.js";
const loadPagefind = (): Promise<Pagefind> =>
  import(/* @vite-ignore */ PAGEFIND_URL);

const stripTags = (html: string) => html.replace(/<[^>]*>/g, "");

const searchSite = async ({ query, limit = 5 }: { query: string; limit?: number }) => {
  const pagefind = await loadPagefind();
  const { results } = await pagefind.search(query);
  const count = Math.min(Math.max(limit, 1), MAX_RESULTS);
  const pages = await Promise.all(results.slice(0, count).map((r) => r.data()));

  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          pages.map((page) => ({
            title: page.meta.title,
            // Pagefind indexes the built .html files; the site serves clean URLs.
            url: ORIGIN + page.url.replace(/\.html$/, ""),
            excerpt: stripTags(page.excerpt),
          })),
        ),
      },
    ],
  };
};

export const registerWebMcpTools = () => {
  const modelContext: ModelContext | undefined =
    (document as any).modelContext ?? (navigator as any).modelContext;
  if (!modelContext?.registerTool) return;

  Promise.resolve(
    modelContext.registerTool({
      name: "search_site",
      description:
        "Search visnalize.com: Win7 Simu, Brick 1100, Brick Pals and Aero Home docs, changelogs, FAQs, blog posts and resources. Returns page titles, URLs and text excerpts.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Words to search for." },
          limit: {
            type: "integer",
            minimum: 1,
            maximum: MAX_RESULTS,
            description: "How many results to return. Default 5.",
          },
        },
        required: ["query"],
      },
      execute: searchSite,
    }),
  ).catch((error) => console.error("WebMCP registration failed", error));
};
