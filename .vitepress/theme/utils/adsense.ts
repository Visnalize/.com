import { ADSENSE_ID } from "../constants";

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

let script: Promise<void> | undefined;

/**
 * Call only after hydration: Auto ads insert nodes into the page, and if that
 * happens before Vue hydrates, Vue drops the page content.
 */
export const loadAdSense = () => {
  script ??= new Promise((resolve) => {
    const el = document.createElement("script");
    el.async = true;
    el.crossOrigin = "anonymous";
    el.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-${ADSENSE_ID}`;
    el.onload = el.onerror = () => resolve();
    document.head.appendChild(el);
  });
  return script;
};

export const pushAd = () => {
  (window.adsbygoogle = window.adsbygoogle || []).push({});
};
