<template>
    <div ref="root" :class="['device-reveal', { 'is-shown': isShown }]">
        <slot />
    </div>
</template>

<script setup lang="ts">
import { useInView } from 'motion-v';
import { ref } from 'vue';

const root = ref<HTMLElement | null>(null)
const isShown = useInView(root, { margin: '0px 0px -25% 0px', once: true })
</script>

<style scoped>
/* Rises like the windows do, so a device and its window arrive as one group. */
.device-reveal {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.5s, transform 0.7s cubic-bezier(0.23, 1, 0.32, 1);
    transition-delay: var(--reveal-delay, 0s);
}

.is-shown {
    opacity: 1;
    transform: none;
}

@media (prefers-reduced-motion: reduce) {
    .device-reveal {
        transform: none;
        transition: opacity 0.3s;
    }
}
</style>
