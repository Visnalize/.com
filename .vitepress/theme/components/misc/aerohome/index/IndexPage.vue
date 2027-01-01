<template>
    <div ref="desktop" :class="['desktop', `theme-${theme.id}`, { 'on-dark': theme.isDark, 'is-ready': isReady }]" :style="{ '--glass': glass }">
        <div class="backdrop" aria-hidden="true">
            <div class="wallpaper" :style="{ '--wallpaper-colors': theme.wallpaperColors }">
                <div ref="pictures" :class="['pictures', { 'is-loading': isLoading }]">
                    <CrossfadeImage :class="['picture', { 'is-whole': theme.isWholePicture }]" :src="theme.wallpaper" alt=""
                        fetchpriority="high" @load="isLoading = false" />
                </div>
            </div>
        </div>

        <div class="content">
            <div ref="hero">
                <IndexSectionHero />
            </div>
            <IndexSectionStart />
            <IndexSectionExplorer />
            <IndexSectionPrograms />
            <IndexSectionPersonalize />
            <IndexSectionUltimate />
            <IndexSectionCta />
        </div>

        <AeroTaskbar />
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import AeroTaskbar from '../AeroTaskbar.vue';
import CrossfadeImage from '../CrossfadeImage.vue';
import { provideDesktop } from '../desktop';
import { useNavbarOnScroll } from '../useNavbarOnScroll';
import IndexSectionCta from './IndexSectionCta.vue';
import IndexSectionExplorer from './IndexSectionExplorer.vue';
import IndexSectionHero from './IndexSectionHero.vue';
import IndexSectionPersonalize from './IndexSectionPersonalize.vue';
import IndexSectionPrograms from './IndexSectionPrograms.vue';
import IndexSectionStart from './IndexSectionStart.vue';
import IndexSectionUltimate from './IndexSectionUltimate.vue';

const { theme, glass, isReady } = provideDesktop()

const desktop = ref<HTMLElement | null>(null)
const hero = ref<HTMLElement | null>(null)
const pictures = ref<HTMLElement | null>(null)
const isLoading = ref(false)
useNavbarOnScroll(hero, desktop)

onMounted(() => {
    isLoading.value = !pictures.value?.querySelector('img')?.complete
})
</script>

<style>
@font-face {
    src: url("/assets/fonts/selawik-light.woff2") format("woff2");
    font-family: "Selawik";
    font-weight: 300;
    font-display: swap;
}

@font-face {
    src: url("/assets/fonts/selawik-regular.woff2") format("woff2");
    font-family: "Selawik";
    font-weight: 400;
    font-display: swap;
}

@font-face {
    src: url("/assets/fonts/selawik-semibold.woff2") format("woff2");
    font-family: "Selawik";
    font-weight: 600;
    font-display: swap;
}

@font-face {
    src: url("/assets/fonts/patrick-hand.woff2") format("woff2");
    font-family: "Patrick Hand";
    font-weight: 400;
    font-display: swap;
}

/* Lets the navbar come back on scroll up on small screens too, where it normally stays at the top of the page. */
@media (max-width: 959px) {
    .Layout:has(.taskbar-area) .VPNav {
        position: sticky;
        top: 0;
    }
}

/* The app's highlight for rows and tiles: light when pointed at, stronger when chosen. */
.desktop .list-item {
    position: relative;
    z-index: 0;
}

.desktop .list-item::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border: 3px solid transparent;
    opacity: var(--list-alpha);
}

.desktop .list-item:focus-visible {
    outline: none;
}

.desktop .list-item:hover::before,
.desktop .list-item:focus-visible::before {
    border-image: url("../assets/art/list-hot.webp") 3 fill;
}

.desktop .list-item:active::before,
.desktop .list-item[aria-pressed="true"]::before {
    border-image: url("../assets/art/list-selected.webp") 3 fill;
}

.desktop .list-item[aria-pressed="true"]:hover::before,
.desktop .list-item[aria-pressed="true"]:focus-visible::before {
    border-image: url("../assets/art/list-hot-selected.webp") 3 fill;
}
</style>

<style scoped>
.desktop {
    --window: #fff;
    --window-foot: #f0f5fb;
    --window-line: #d6e1ee;
    --window-text: #1b1b1b;
    --window-text-2: #55606c;
    --heading: #003399;
    --link: #0066cc;
    --field-line: #8e9cab;
    /* Phones and tablets drop frames when they blur what is behind the glass, so theirs is more solid. */
    --glass-blur: none;
    --frame-blur: none;
    --frame-alpha: 68%;
    --glass-tint: color-mix(in srgb, var(--glass) 85%, transparent);
    --list-alpha: 1;
    --ink: #06264a;
    --ink-glow: rgba(255, 255, 255, 0.7);

    position: relative;
    /* Clips at the screen edge, so window shadows stay whole. */
    overflow-x: clip;
    font-family: "Selawik", "Segoe UI", sans-serif;
}

@media (min-width: 960px) and (hover: hover) {
    .desktop {
        --glass-blur: blur(12px);
        --frame-blur: blur(12px) saturate(1.3);
        --frame-alpha: 48%;
        --glass-tint: color-mix(in srgb, var(--glass) 60%, transparent);
    }
}

/* Dark windows belong to Aero Noir, which is also what the site's dark mode starts with. */
.theme-noir,
.dark .desktop:not(.is-ready) {
    --window: #202124;
    --window-foot: #2a2c30;
    --window-line: #42464d;
    --window-text: #f0f0f0;
    --window-text-2: #b4bac2;
    --heading: #9cc4ff;
    --link: #8ab8ff;
    --field-line: #6d747d;
    --list-alpha: 0.3;
}

.on-dark {
    --ink: #fff;
    --ink-glow: rgba(0, 0, 0, 0.75);
}

/* Stays behind the page while it scrolls, and ends with it above the footer. */
.backdrop {
    position: absolute;
    inset: 0;
}

.wallpaper {
    position: sticky;
    top: 0;
    height: 100vh;
    overflow: hidden;
    background: var(--wallpaper-colors);
}

.pictures {
    height: 100%;
    transition: opacity 0.6s;
}

.pictures.is-loading {
    opacity: 0;
    transition: none;
}

.picture {
    object-fit: cover;
}

/* Fits the picture between the site's navbar and the taskbar. */
.picture.is-whole {
    padding: calc(var(--vp-nav-height) + 1.5rem) 0 calc(48px + 1.5rem);
    background: #000;
    object-fit: contain;
}

/* Keeps the light wallpaper from flashing before the dark theme is set. */
.dark .desktop:not(.is-ready) {
    --ink: #fff;
    --ink-glow: rgba(0, 0, 0, 0.75);
}

.dark .desktop:not(.is-ready) .wallpaper {
    background: #000;
}

.dark .desktop:not(.is-ready) .picture {
    visibility: hidden;
}

/* Shades busy pictures, so the white headline stays readable. */
.on-dark .wallpaper::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 2;
    background: rgba(0, 8, 16, 0.5);
}

.content {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: clamp(6rem, 14vw, 11rem);
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem 8rem;
}

@media (min-width: 768px) {
    .content {
        padding-inline: 2rem;
    }
}

@media (min-width: 960px) {
    .on-dark .wallpaper::after {
        background: linear-gradient(90deg, rgba(0, 8, 16, 0.7), rgba(0, 8, 16, 0.55) 40%, transparent 75%);
    }
}
</style>
