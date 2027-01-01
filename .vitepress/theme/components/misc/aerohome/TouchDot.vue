<template>
    <span :class="['touch-dot', { 'is-down': isDown }]" />
</template>

<script setup lang="ts">
defineProps<{ isDown: boolean }>()
</script>

<style scoped>
/* A fingertip, centered on the `left` and `top` that the scene gives it. */
.touch-dot {
    position: absolute;
    width: 30px;
    height: 30px;
    margin: -15px 0 0 -15px;
    border: 2px solid rgba(255, 255, 255, 0.9);
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.45);
    box-shadow: 0 1px 8px rgba(0, 10, 28, 0.55);
    opacity: 0;
    pointer-events: none;
    transform: scale(1.5);
    transition: opacity 0.2s, transform 0.2s cubic-bezier(0.23, 1, 0.32, 1);
}

.is-down {
    opacity: 1;
    transform: scale(1);
}
</style>
