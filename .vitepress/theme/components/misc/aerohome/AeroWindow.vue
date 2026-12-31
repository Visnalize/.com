<template>
    <section v-show="!isClosed" :id="id" ref="root" :class="['aero-window', { 'is-open': isShown }]"
        :aria-label="title">
        <header class="title-bar">
            <img v-if="icon" :src="icon" alt="" width="18" height="18" />
            <span class="title">{{ title }}</span>
            <button v-if="id" type="button" class="close" :aria-label="`Close ${title}`" @click="close" />
        </header>
        <div class="client">
            <slot />
        </div>
    </section>
</template>

<script setup lang="ts">
import { useInView } from 'motion-v';
import { computed, ref } from 'vue';
import { useDesktop, WindowId, windows } from './desktop';

const props = defineProps<{
    /** Set for a window that has a taskbar button, which brings it back after Close. */
    id?: WindowId
    title: string
}>()

const { closed } = useDesktop()
const icon = windows.find((w) => w.id === props.id)?.icon
const isClosed = computed(() => !!props.id && closed.has(props.id))

const root = ref<HTMLElement | null>(null)
const isShown = useInView(root, { margin: '0px 0px -35% 0px', once: true })

const close = () => props.id && closed.add(props.id)
</script>

<style scoped>
.aero-window {
    position: relative;
    padding: 0 7px 7px;
    border: 1px solid rgba(8, 20, 36, 0.75);
    border-radius: 8px;
    background:
        url("./assets/glass-streaks.webp") top left / 802px 604px no-repeat,
        color-mix(in srgb, var(--glass) 48%, transparent);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.55), 0 12px 40px rgba(0, 10, 28, 0.5);
    -webkit-backdrop-filter: blur(12px) saturate(1.3);
    backdrop-filter: blur(12px) saturate(1.3);
    scroll-margin-top: calc(var(--vp-nav-height) + 1.5rem);
    opacity: 0;
    transition: background-color 0.4s;
}

.is-open {
    opacity: 1;
    transform-origin: 50% 0;
    animation: window-open 0.8s cubic-bezier(0.3, 0.7, 0.2, 1);
}

/* Windows rise from the taskbar, like a restored window in the app. */
@keyframes window-open {
    from {
        opacity: 0;
        transform: perspective(1200px) translateY(140px) rotateX(-18deg) scale(0.6);
    }
}

.title-bar {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    height: 34px;
    padding-left: 0.25rem;
}

.title {
    flex: 1;
    overflow: hidden;
    color: #000;
    font-size: 0.875rem;
    text-overflow: ellipsis;
    text-shadow: 0 0 6px #fff, 0 0 10px #fff, 0 0 14px #fff, 0 0 18px #fff;
    white-space: nowrap;
}

/* The art holds four states from top to bottom: normal, hot, pressed, inactive. */
.close {
    position: relative;
    align-self: flex-start;
    width: 49px;
    height: 20px;
    background: url("./assets/caption-close-alone.webp") 0 0 / 49px 80px no-repeat;
}

.close:hover {
    background-position-y: -20px;
}

.close:active {
    background-position-y: -40px;
}

.close::before {
    content: "";
    position: absolute;
    top: 4px;
    left: 18px;
    width: 12.5px;
    height: 11px;
    background: url("./assets/glyph-close.webp") 0 0 / 12.5px 44px no-repeat;
}

/* Larger touch area than the small classic button. */
.close::after {
    content: "";
    position: absolute;
    inset: -6px -6px -14px -12px;
}

.client {
    overflow: hidden;
    border: 1px solid rgba(8, 20, 36, 0.6);
    border-radius: 2px;
    background: var(--window);
    color: var(--window-text);
}

@media (prefers-reduced-motion: reduce) {
    .is-open {
        animation: none;
    }
}
</style>
