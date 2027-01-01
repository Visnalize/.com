<template>
    <Transition name="crossfade">
        <img :key="src" :src="src" class="crossfade-image" />
    </Transition>
</template>

<script setup lang="ts">
defineProps<{ src: string }>()
</script>

<style scoped>
.crossfade-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

.crossfade-enter-active {
    z-index: 1;
    transition: opacity 0.6s;
}

/* The old picture stays solid below until the new one covers it. */
.crossfade-leave-active {
    transition: opacity 0s 0.6s;
}

.crossfade-enter-from,
.crossfade-leave-to {
    opacity: 0;
}
</style>
