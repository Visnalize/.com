import { useData } from "vitepress";
import { inject, InjectionKey, onMounted, provide, reactive, ref, watch } from "vue";
import explorerIcon from "./assets/icon-explorer.webp";
import magnifierIcon from "./assets/icon-magnifier.webp";
import personalizeIcon from "./assets/icon-personalize.webp";
import programsIcon from "./assets/icon-programs.webp";
import starIcon from "./assets/icon-star.webp";
import phoneCrystal from "./assets/phone-crystal.webp";
import phoneHomeNoNote from "./assets/phone-home-no-note.webp";
import phoneHome from "./assets/phone-home.webp";
import phoneNoirNoNote from "./assets/phone-noir-no-note.webp";
import phoneNoir from "./assets/phone-noir.webp";
import phoneOnyx from "./assets/phone-onyx.webp";
import thumbAurora from "./assets/thumb-aurora.webp";
import thumbDew from "./assets/thumb-dew.webp";
import thumbEarth from "./assets/thumb-earth.webp";
import thumbSea from "./assets/thumb-sea.webp";
import wallpaperAurora from "./assets/wallpaper-aurora.webp";
import wallpaperDew from "./assets/wallpaper-dew.webp";
import wallpaperEarth from "./assets/wallpaper-earth.webp";
import wallpaperSea from "./assets/wallpaper-sea.webp";

export type ThemeId = "sea" | "crystal" | "noir" | "onyx";

export interface DesktopTheme {
  id: ThemeId;
  name: string;
  wallpaper: string;
  /** The wallpaper's main colors, shown until it loads, so text on it stays readable. */
  wallpaperColors: string;
  thumb: string;
  /** Capture of the app with this theme on. */
  phone: string;
  /** The same capture without its sticky note, for the hero, which has a real one there. */
  phoneWithoutNote?: string;
  glass: string;
  isDark: boolean;
  /** Shows the whole picture on black, for one that looks bad when cropped. */
  isWholePicture?: boolean;
}

export const getHeroPhone = (theme: DesktopTheme) => theme.phoneWithoutNote ?? theme.phone;

export const themes: DesktopTheme[] = [
  { id: "sea", name: "Aero", wallpaper: wallpaperSea, wallpaperColors: "linear-gradient(#9ed2fe 10%, #c1e1fb 30%, #dde6f0 50%, #8eacd4 70%, #406ea9 90%)", thumb: thumbSea, phone: phoneHome, phoneWithoutNote: phoneHomeNoNote, glass: "#aad1fb", isDark: false },
  { id: "crystal", name: "Crystal", wallpaper: wallpaperDew, wallpaperColors: "linear-gradient(#3d6021 10%, #497027 30%, #6b9149 50%, #7ba84f 70%)", thumb: thumbDew, phone: phoneCrystal, glass: "#aad1fb", isDark: true },
  { id: "noir", name: "Aero Noir", wallpaper: wallpaperEarth, wallpaperColors: "#000", thumb: thumbEarth, phone: phoneNoir, phoneWithoutNote: phoneNoirNoNote, glass: "#ababab", isDark: true, isWholePicture: true },
  { id: "onyx", name: "Onyx", wallpaper: wallpaperAurora, wallpaperColors: "linear-gradient(#70a497 10%, #51767c 30%, #4c6082 50%, #697393 70%, #9990a2 90%)", thumb: thumbAurora, phone: phoneOnyx, glass: "#aad1fb", isDark: true },
];

const [lightTheme] = themes;
const darkTheme = themes.find(({ id }) => id === "noir")!;

/** The app's own glass colors, in the order it lists them. */
export const glassColors = [
  { name: "Sky", value: "#aad1fb" },
  { name: "Twilight", value: "#5986ca" },
  { name: "Sea", value: "#61d4d7" },
  { name: "Leaf", value: "#6bc35b" },
  { name: "Lime", value: "#b3e165" },
  { name: "Sun", value: "#fcec8a" },
  { name: "Pumpkin", value: "#f0b85b" },
  { name: "Ruby", value: "#d35352" },
  { name: "Fuchsia", value: "#fb83cb" },
  { name: "Blush", value: "#fbd7f9" },
  { name: "Violet", value: "#9f81bf" },
  { name: "Lavender", value: "#d9c8db" },
  { name: "Taupe", value: "#cbc2a5" },
  { name: "Chocolate", value: "#8c6a6b" },
  { name: "Slate", value: "#ababab" },
  { name: "Frost", value: "#e9e9e9" },
];

export type WindowId = "start" | "explorer" | "programs" | "personalize" | "ultimate" | "install";

/** `glow` is the light that follows the pointer on the taskbar button, in the icon's main color. */
export const windows: { id: WindowId; title: string; icon: string; glow: string }[] = [
  { id: "start", title: "Start menu", icon: magnifierIcon, glow: "#bfe3ff" },
  { id: "explorer", title: "File Explorer", icon: explorerIcon, glow: "#ffe28a" },
  { id: "programs", title: "Programs", icon: programsIcon, glow: "#a8d4ff" },
  { id: "personalize", title: "Personalization", icon: personalizeIcon, glow: "#7fd0ff" },
  { id: "ultimate", title: "Free and Ultimate", icon: starIcon, glow: "#ffe14d" },
  { id: "install", title: "Install Aero Home", icon: "/assets/logo-aerohome.png", glow: "#8ec4ff" },
];

export const getTaskButtonId = (id: WindowId) => `task-${id}`;

export const loadImage = (src: string) => {
  const image = new Image();
  image.src = src;
  return image.decode().catch(() => undefined);
};

const createDesktop = () => {
  const { isDark } = useData();
  const theme = ref(lightTheme);
  const glass = ref(lightTheme.glass);
  const isReady = ref(false);
  const isStartOpen = ref(false);
  const closed = reactive(new Set<WindowId>());
  const minimized = reactive(new Set<WindowId>());
  let latestPick = 0;

  /** Waits for the pictures, so the page never fades to an empty desktop or phone. */
  const pickTheme = async (next: DesktopTheme) => {
    const pick = ++latestPick;
    await Promise.all([next.wallpaper, next.phone, getHeroPhone(next)].map(loadImage));
    if (pick !== latestPick) return;
    theme.value = next;
    glass.value = next.glass;
  };

  const matchSite = () => pickTheme(isDark.value ? darkTheme : lightTheme);

  // The server does not know the visitor's mode, so the first match waits for mount.
  onMounted(async () => {
    if (isDark.value) await matchSite();
    isReady.value = true;
  });
  watch(isDark, matchSite);

  return { theme, glass, isReady, isStartOpen, closed, minimized, pickTheme };
};

type Desktop = ReturnType<typeof createDesktop>;

const DESKTOP: InjectionKey<Desktop> = Symbol("aerohome-desktop");

export const provideDesktop = () => {
  const desktop = createDesktop();
  provide(DESKTOP, desktop);
  return desktop;
};

export const useDesktop = () => inject(DESKTOP)!;
