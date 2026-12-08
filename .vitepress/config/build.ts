import { SiteConfig } from "vitepress";
import { generateAdsTxt, generateAppAdsTxt } from "../server/ads-txt";
import { generateLlmsTxt } from "../server/llms-txt";

export const runBuildEndScripts = async (siteConfig: SiteConfig) => {
  generateAdsTxt();
  generateAppAdsTxt();
  generateLlmsTxt(siteConfig);
};
