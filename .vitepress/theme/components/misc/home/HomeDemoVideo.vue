<template>
    <video ref="video" loop muted playsinline :controls="motion === 'reduce'">
        <slot />
    </video>
</template>

<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';
import { useInView } from 'motion-v';
import { ref, watch } from 'vue';

const video = ref<HTMLVideoElement | null>(null)
const motion = usePreferredReducedMotion()
const isInView = useInView(video, { amount: 0.4 })

watch([isInView, motion], () => {
    // A browser may refuse to play, for example in battery saver mode.
    if (isInView.value && motion.value !== 'reduce') video.value?.play().catch(() => undefined)
    else video.value?.pause()
})
</script>
