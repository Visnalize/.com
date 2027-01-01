<template>
    <div :id="id" class="index-section">
        <slot />
    </div>
</template>

<script setup lang="ts">
import { WindowId } from '../desktop';

defineProps<{ id: WindowId }>()
</script>

<style scoped>
.index-section {
    scroll-margin-top: calc(var(--vp-nav-height) + 1.5rem);
}
</style>
