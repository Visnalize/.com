// https://vitepress.dev/guide/custom-theme
import FloatingVue from "floating-vue";
import "floating-vue/dist/style.css";
import "iconify-icon";
import { inBrowser, type Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import AccessLinks from "./components/global/AccessLinks.vue";
import AppRating from "./components/global/AppRating.vue";
import DocMeta from "./components/global/DocMeta.vue";
import NavApps from "./components/global/NavApps.vue";
import ReleaseNotes from "./components/global/ReleaseNotes.vue";
import ReleaseSection from "./components/global/ReleaseSection.vue";
import SponsorAd from "./components/global/SponsorAd.vue";
import { DISQUS } from "./constants";
import Layout from "./layout/Layout.vue";
import { registerWebMcpTools } from "./utils/webmcp";
import "./style.custom.css";
import "./style.palette.css";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app, router, siteData }) {
    app.use(FloatingVue);
    app.component("SponsorAd", SponsorAd);
    app.component("AccessLinks", AccessLinks);
    app.component("AppRating", AppRating);
    app.component("DocMeta", DocMeta);
    app.component("NavApps", NavApps);
    app.component("ReleaseNotes", ReleaseNotes);
    app.component("ReleaseSection", ReleaseSection);
    app.provide(DISQUS, "visnalize");
    if (inBrowser) registerWebMcpTools();
  },
} satisfies Theme;
