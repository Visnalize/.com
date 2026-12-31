<template>
    <div :class="['desktop', { 'on-dark': theme.isDark, 'is-ready': isReady }]" :style="{ '--glass': glass }">
        <div class="backdrop" aria-hidden="true">
            <div class="wallpaper">
                <Transition name="fade">
                    <img :key="theme.id" :class="{ 'is-whole': theme.isWholePicture }"
                        :src="theme.wallpaper" alt="" />
                </Transition>
            </div>
        </div>

        <div class="content">
            <IndexSectionHero />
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
import AeroTaskbar from '../AeroTaskbar.vue';
import { provideDesktop } from '../desktop';
import IndexSectionCta from './IndexSectionCta.vue';
import IndexSectionExplorer from './IndexSectionExplorer.vue';
import IndexSectionHero from './IndexSectionHero.vue';
import IndexSectionPersonalize from './IndexSectionPersonalize.vue';
import IndexSectionPrograms from './IndexSectionPrograms.vue';
import IndexSectionStart from './IndexSectionStart.vue';
import IndexSectionUltimate from './IndexSectionUltimate.vue';

const { theme, glass, isReady } = provideDesktop()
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
    --select: linear-gradient(#f2f8fe, #d4e8fc);
    --select-border: #84acdd;
    --ink: #06264a;
    --ink-glow: rgba(255, 255, 255, 0.7);

    position: relative;
    font-family: "Selawik", "Segoe UI", sans-serif;
}

/* The site's dark mode uses the app's own dark look, Aero Noir. */
.dark .desktop {
    --window: #202124;
    --window-foot: #2a2c30;
    --window-line: #42464d;
    --window-text: #f0f0f0;
    --window-text-2: #b4bac2;
    --heading: #9cc4ff;
    --link: #8ab8ff;
    --field-line: #6d747d;
    --select: linear-gradient(#3b4654, #2f3a48);
    --select-border: #6787ad;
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
    background: #000;
}

.wallpaper img {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* Fits the picture between the site's navbar and the taskbar. */
.wallpaper img.is-whole {
    padding: calc(var(--vp-nav-height) + 1.5rem) 0 calc(48px + 1.5rem);
    background: #000;
    object-fit: contain;
}

/* Keeps the light wallpaper from flashing before the dark theme is set. */
.dark .desktop:not(.is-ready) {
    --ink: #fff;
    --ink-glow: rgba(0, 0, 0, 0.75);
}

.dark .desktop:not(.is-ready) .wallpaper img {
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

.fade-enter-active {
    transition: opacity 0.6s;
}

.fade-leave-active {
    transition: opacity 0s 0.6s;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.fade-enter-active {
    z-index: 1;
}

.content {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: clamp(6rem, 14vw, 11rem);
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem 8rem;
    overflow-x: clip;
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
