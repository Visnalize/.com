<template>
    <AeroFrame v-show="!closed.has(id)" ref="frame" role="region" :aria-label="title" :title="title" :icon="icon"
        :class="['aero-window', { 'is-open': isShown, 'is-minimized': minimized.has(id) }]">
        <template #buttons>
            <CaptionButton kind="minimize" :aria-label="`Minimize ${title}`" @click="leave(minimized)" />
            <CaptionButton kind="maximize" :aria-label="`Maximize ${title}`" disabled />
            <CaptionButton kind="close" :aria-label="`Close ${title}`" @click="leave(closed)" />
        </template>
        <slot />
    </AeroFrame>
</template>

<script setup lang="ts">
import { useInView } from 'motion-v';
import { computed, ref } from 'vue';
import AeroFrame from './AeroFrame.vue';
import CaptionButton from './CaptionButton.vue';
import { getTaskButtonId, useDesktop, WindowId, windows } from './desktop';

const props = defineProps<{ id: WindowId }>()

const { closed, minimized } = useDesktop()
const { title, icon } = windows.find((w) => w.id === props.id)!

const frame = ref<InstanceType<typeof AeroFrame> | null>(null)
const root = computed<HTMLElement | null>(() => frame.value?.$el ?? null)
const isShown = useInView(root, { margin: '0px 0px -35% 0px', once: true })

/** Moves the focus to the taskbar button, which brings the window back. */
const leave = (state: Set<WindowId>) => {
    state.add(props.id)
    document.getElementById(getTaskButtonId(props.id))?.focus({ preventScroll: true })
}
</script>

<style scoped>
.aero-window {
    opacity: 0;
    transition: background-color 0.4s, opacity 0.25s, transform 0.25s, visibility 0.25s;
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

@media (prefers-reduced-motion: reduce) {
    .aero-window {
        transition: none;
    }

    .is-open {
        animation: none;
    }
}
</style>
