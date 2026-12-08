import { existsSync, readFileSync, writeFileSync } from "fs";
import { HTMLElement, parse } from "node-html-parser";
import { join } from "path";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";
import { SiteConfig } from "vitepress";
import { getBlogFiles } from "../../.content/misc.data";
import { ORIGIN } from "../theme/constants";

// llms.txt (https://llmstxt.org) lists the site's pages for AI agents, and
// llms-full.txt holds the full text of the main sections in one file.
// Both are built from the rendered HTML, because several key pages (home,
// Brick Pals, simulated apps, metrics) are made only of Vue components and
// their Markdown source holds no text.

type Page = {
  path: string; // "/win7simu/faq"
  title: string;
  description: string;
  html: string;
};

type Section = {
  name: string;
  match: (path: string) => boolean;
  // Pages listed in llms.txt only, without their full text in llms-full.txt.
  linkOnly?: boolean;
};

const startsWith = (...prefixes: string[]) => (path: string) =>
  prefixes.some((prefix) => path === prefix || path.startsWith(prefix + "/"));

// A page goes in the first section that matches it. Pages that match none are
// left out: blog listing pages, the 404 page, and the like.
const SECTIONS: Section[] = [
  { name: "Win7 Simu", match: startsWith("/win7simu") },
  { name: "Brick 1100", match: startsWith("/brick1100") },
  { name: "Brick Pals", match: startsWith("/brickpals") },
  { name: "Aero Home", match: startsWith("/aerohome") },
  {
    name: "Visnalize",
    match: startsWith(
      "/about",
      "/services",
      "/metrics",
      "/testimonials",
      "/indie-products",
      "/resources",
    ),
  },
  {
    name: "Optional",
    match: (path) =>
      path === "/blog" ||
      path === "/notes" ||
      /^\/(blog|notes)\/[^/]+$/.test(path),
    linkOnly: true,
  },
];

// Removed from the page before conversion: ads, scripts, heading anchor links,
// images, and other parts with no text worth reading.
const NOISE = [
  "script",
  "style",
  "noscript",
  "template",
  "svg",
  "img",
  "picture",
  "video",
  "iframe",
  "canvas",
  ".header-anchor",
  ".sponsor-slot",
  ".adsbygoogle",
  "button.qr",
  "[aria-hidden='true']",
].join(",");

const turndown = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
});
turndown.use(gfm);
// A link left with no text once its image is removed would read as "[](url)".
turndown.addRule("emptyLink", {
  filter: (node) => node.nodeName === "A" && !node.textContent?.trim(),
  replacement: () => "",
});

const toUrl = (path: string) => ORIGIN + (path === "/" ? "/" : path);

const pagePath = (mdPath: string) => {
  const path = "/" + mdPath.replace(/\.md$/, "");
  if (path === "/index") return "/";
  return path.replace(/\/index$/, "/");
};

const readPage = (outDir: string, mdPath: string): Page | undefined => {
  const file = join(outDir, mdPath.replace(/\.md$/, ".html"));
  if (!existsSync(file)) return;

  const html = readFileSync(file, "utf8");
  const root = parse(html);
  const robots = root.querySelector('meta[name="robots"]');
  if (robots?.getAttribute("content")?.includes("noindex")) return;

  return {
    path: pagePath(mdPath),
    title: (root.querySelector("title")?.text ?? "").replace(/ \| Visnalize$/, ""),
    description:
      root.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
    html,
  };
};

const toMarkdown = (page: Page) => {
  const root = parse(page.html);
  const content = root.querySelector(".vp-doc") ?? root.querySelector(".VPPage");
  if (!content) return "";

  // Brick 1100 keypad keys are drawn as images. Their name is kept as text,
  // or the game controls would read "- move up" with no key.
  content.querySelectorAll('img[src^="/assets/keys/"]').forEach((img) => {
    const key = img.getAttribute("alt")?.replace(/^key /, "") ?? "";
    img.replaceWith(`<code>${key}</code>`);
  });
  content.querySelectorAll(NOISE).forEach((el) => el.remove());
  content.querySelectorAll("a[href]").forEach((a: HTMLElement) => {
    a.setAttribute("href", new URL(a.getAttribute("href")!, toUrl(page.path)).href);
  });

  return turndown
    .turndown(content.innerHTML)
    .replace(/​/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

// Sponsored posts are written by third parties, not about Visnalize.
const getSponsoredPaths = () =>
  new Set(
    getBlogFiles()
      .filter((file) => file.tags?.includes("sponsor"))
      .map((file) => file.url.replace(/\.md$/, "")),
  );

// The section's own landing page first, then the rest by path.
const byPath = (a: Page, b: Page) => {
  const depth = (p: Page) => p.path.split("/").length;
  return depth(a) - depth(b) || a.path.localeCompare(b.path);
};

export const generateLlmsTxt = (siteConfig: SiteConfig) => {
  console.log("Generating llms.txt and llms-full.txt");
  const { outDir, site } = siteConfig;
  const sponsored = getSponsoredPaths();

  const pages = siteConfig.pages
    .map((mdPath) => readPage(outDir, mdPath))
    .filter((page): page is Page => !!page && !sponsored.has(page.path));

  const sections = SECTIONS.map((section) => ({
    ...section,
    pages: [] as Page[],
  }));
  pages.forEach((page) => {
    sections.find((section) => section.match(page.path))?.pages.push(page);
  });
  sections.forEach((section) => section.pages.sort(byPath));

  const header = [
    `# ${site.title}`,
    `> ${site.description}`,
    "Visnalize is an independent app maker. Its apps recreate retro systems and devices: Win7 Simu (a Windows 7 simulator for the web and Android), Brick 1100 (a brick phone simulator for Android and iOS), Brick Pals (a 1-bit pixel pet for the home screen) and Aero Home (a home screen app for Android).",
  ].join("\n\n");

  const llmsTxt = [
    header,
    ...sections
      .filter((section) => section.pages.length)
      .map((section) =>
        [
          `## ${section.name}`,
          section.pages
            .map((page) => {
              const link = `- [${page.title}](${toUrl(page.path)})`;
              return page.description ? `${link}: ${page.description}` : link;
            })
            .join("\n"),
        ].join("\n\n"),
      ),
  ].join("\n\n");

  const llmsFullTxt = [
    header,
    ...sections
      .filter((section) => !section.linkOnly)
      .flatMap((section) => section.pages)
      .map((page) => `---\n\nSource: ${toUrl(page.path)}\n\n${toMarkdown(page)}`),
  ].join("\n\n");

  writeFileSync(join(outDir, "llms.txt"), llmsTxt + "\n");
  writeFileSync(join(outDir, "llms-full.txt"), llmsFullTxt + "\n");
};
