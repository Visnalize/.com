<template>
    <section v-show="!closed.has(id)" ref="root"
        :class="['aero-window', { 'is-open': isShown, 'is-minimized': minimized.has(id) }]" :aria-label="title">
        <header class="title-bar">
            <img :src="icon" alt="" width="18" height="18" />
            <span class="title">{{ title }}</span>
            <div class="buttons">
                <button type="button" class="minimize" :aria-label="`Minimize ${title}`" @click="leave(minimized)">
                    <span class="hot" />
                </button>
                <button type="button" class="maximize" :aria-label="`Maximize ${title}`" disabled />
                <button type="button" class="close" :aria-label="`Close ${title}`" @click="leave(closed)">
                    <span class="hot" />
                </button>
            </div>
        </header>
        <div class="client">
            <slot />
        </div>
    </section>
</template>

<script setup lang="ts">
import { useInView } from 'motion-v';
import { ref } from 'vue';
import { getTaskButtonId, useDesktop, WindowId, windows } from './desktop';

const props = defineProps<{ id: WindowId }>()

const { closed, minimized } = useDesktop()
const { title, icon } = windows.find((w) => w.id === props.id)!

const root = ref<HTMLElement | null>(null)
const isShown = useInView(root, { margin: '0px 0px -35% 0px', once: true })

/** Moves the focus to the taskbar button, which brings the window back. */
const leave = (state: Set<WindowId>) => {
    state.add(props.id)
    document.getElementById(getTaskButtonId(props.id))?.focus({ preventScroll: true })
}
</script>

<style scoped>
.aero-window {
    position: relative;
    padding: 0 7px 7px;
    border: 1px solid rgba(8, 20, 36, 0.75);
    border-radius: 8px;
    background:
        url("./assets/glass-streaks.webp") top left / 802px 604px no-repeat,
        var(--frame-tint, color-mix(in srgb, var(--glass) 48%, transparent));
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.55), 0 12px 40px rgba(0, 10, 28, 0.5);
    -webkit-backdrop-filter: blur(12px) saturate(1.3);
    backdrop-filter: blur(12px) saturate(1.3);
    opacity: 0;
    transition: background-color 0.4s, opacity 0.25s, transform 0.25s, visibility 0.25s;
}

/* Crystal glass is mostly clear white, with a hint of the chosen color. */
.theme-crystal .aero-window {
    --frame-tint: color-mix(in srgb, color-mix(in srgb, var(--glass) 35%, #fff) 55%, transparent);
}

.is-open {
    opacity: 1;
    animation: window-open 0.4s ease-out;
}

/* Keeps its place on the page, so nothing jumps when it goes or comes back. */
.is-minimized {
    visibility: hidden;
    opacity: 0;
    transform: translateY(160px) scale(0.7);
}

@keyframes window-open {
    from {
        opacity: 0;
        transform: translateY(32px) scale(0.95);
    }
}

.title-bar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    height: 34px;
    padding-left: 0.25rem;
}

/* The glow is one soft patch of light behind the text. */
.title {
    position: relative;
    z-index: 0;
    color: #000;
    font-size: 0.875rem;
    line-height: 1.2;
    white-space: nowrap;
}

.title::before {
    content: "";
    position: absolute;
    inset: -1px -6px;
    z-index: -1;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.75);
    filter: blur(6px);
}

.buttons {
    display: flex;
    align-self: flex-start;
    margin-left: auto;
}

/* The art holds four states from top to bottom: normal, hot, pressed, disabled. */
.buttons button {
    --state: 0;
    position: relative;
    width: 29px;
    height: 20px;
    background: var(--art) 0 calc(var(--state) * -20px) / 100% 80px no-repeat;
}

.buttons button:disabled {
    --state: 3;
    cursor: default;
}

/* As in Windows 7, a button lights up with a soft glow around it, and goes out more slowly. */
.hot {
    position: absolute;
    inset: 0;
    border-radius: 0 0 5px 5px;
    background: var(--art) 0 -20px / 100% 80px no-repeat;
    box-shadow: 0 0 10px 2px var(--halo);
    opacity: 0;
    transition: opacity 0.4s;
}

.buttons button:hover .hot,
.buttons button:focus-visible .hot {
    opacity: 1;
    transition-duration: 0.2s;
}

.buttons button:active .hot {
    background-position-y: -40px;
}

.buttons button::before {
    content: "";
    position: absolute;
    z-index: 1;
    top: 4px;
    left: calc(50% - 6.25px);
    width: 12.5px;
    height: 11px;
    background: var(--glyph) 0 calc(var(--state) * -11px) / 12.5px 44px no-repeat;
}

.buttons .minimize {
    --art: url("./assets/caption-min.webp");
    --glyph: url("./assets/glyph-min.webp");
    --halo: rgba(90, 200, 255, 0.85);
}

.buttons .maximize {
    --art: url("./assets/caption-max.webp");
    --glyph: url("./assets/glyph-max.webp");
}

.buttons .close {
    --art: url("./assets/caption-close.webp");
    --glyph: url("./assets/glyph-close.webp");
    --halo: rgba(255, 90, 50, 0.85);
    width: 49px;
}

/* Larger touch areas than the small classic buttons. */
.minimize::after,
.close::after {
    content: "";
    position: absolute;
    inset: -6px 0 -14px -12px;
}

.close::after {
    inset: -6px -6px -14px 0;
}

.client {
    overflow: hidden;
    border: 1px solid rgba(8, 20, 36, 0.6);
    border-radius: 2px;
    background: var(--window);
    color: var(--window-text);
    transition: background-color 0.4s, color 0.4s;
}

@media (prefers-reduced-motion: reduce) {
    .aero-window {
        transition: none;
    }

    .is-open {
        animation: none;
    }
}
</style>
