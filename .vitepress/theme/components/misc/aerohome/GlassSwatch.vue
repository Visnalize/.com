<template>
    <span :class="['glass-swatch', themeId]" :style="{ '--color': color }" />
</template>

<script setup lang="ts">
import { ThemeId } from './desktop';

withDefaults(defineProps<{
    color: string
    themeId?: ThemeId
}>(), { themeId: 'sea' })
</script>

<style scoped>
.glass-swatch {
    display: block;
    border: 1px solid rgba(0, 0, 0, 0.6);
    border-radius: 5px;
    background:
        linear-gradient(rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.2) 45%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.15)),
        color-mix(in srgb, var(--color) 78%, transparent);
    background-clip: padding-box;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.5);
}

.noir {
    --color: #404040 !important;
}

.onyx {
    background: linear-gradient(#8b8c8c, #48494a 49.9%, #1b1d1f 50%, #131415);
}

/* Clear glass, with the accent that the theme gives to buttons. */
.crystal {
    border-color: rgba(0, 0, 0, 0.12);
    border-radius: 10px;
    background: radial-gradient(circle, #0b7bf3 7.5px, transparent 8.5px), rgba(255, 255, 255, 0.6);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.8), 0 2px 5px rgba(0, 0, 0, 0.3);
    -webkit-backdrop-filter: blur(3px);
    backdrop-filter: blur(3px);
}
</style>
