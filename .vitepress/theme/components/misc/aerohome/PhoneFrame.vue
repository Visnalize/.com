<template>
    <div class="phone-frame">
        <div class="screen">
            <CrossfadeImage :src="src" :alt="alt" :loading="eager ? 'eager' : 'lazy'" />
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
import CrossfadeImage from './CrossfadeImage.vue';

defineProps<{
    src: string
    alt: string
    eager?: boolean
}>()
</script>

<style scoped>
.phone-frame {
    position: relative;
    padding: 8px;
    border-radius: 36px;
    background: #10151b;
    box-shadow: 0 0 0 1px #46525e, 0 30px 60px -12px rgba(0, 12, 32, 0.6);
}

.screen {
    position: relative;
    overflow: hidden;
    aspect-ratio: 9 / 20;
    border-radius: 28px;
}
</style>
