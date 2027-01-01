<template>
    <Motion as="h2" :variants="variants" :animate="animate ? 'animate' : 'initial'">
        <slot />
    </Motion>
</template>

<script setup lang="ts">
import { useHeadlineVariants } from '@composables/useMotion';
import { Motion } from 'motion-v';

defineProps<{
    animate?: boolean;
}>()

const variants = useHeadlineVariants()
</script>

<style scoped>
h2 {
    font-size: clamp(1.75rem, 3vw, 2.25rem);
    font-weight: 600;
    line-height: 1.5;
    margin-bottom: 0.5rem;
    text-align: center;
}
</style>
