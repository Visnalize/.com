<template>
    <div class="tablet">
        <div class="screen">
            <img class="desktop-picture" :src="explorer" width="1600" height="1000" loading="lazy"
                alt="Two File Explorer windows side by side on a tablet, with a photo dragged from one to the other" />
            <img :class="['target', { 'is-shown': isOverFolder }]" :src="held" alt="" loading="lazy" />
            <div class="drag" :style="{ transform: `translate(${568.5 * moved}%, ${-141.5 * moved}%)` }">
                <img :class="['photo', { 'is-lifted': progress >= 0.14 && !isOverFolder }]" :src="photo" alt="" loading="lazy"
                    :style="{ transform: `scale(${1.12 - 0.446 * moved})` }" />
                <TouchDot class="finger" :is-down="progress >= 0.1 && progress < 0.9" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import explorer from '../assets/scene/explorer-clean.webp';
import held from '../assets/scene/explorer-held.webp';
import photo from '../assets/scene/explorer-photo.webp';
import TouchDot from '../TouchDot.vue';
import { getPart, useSceneProgress } from '../sceneProgress';

const progress = useSceneProgress()
const moved = computed(() => getPart(progress.value, 0.22, 0.7))
const isOverFolder = computed(() => moved.value === 1)
</script>

<style scoped>
.tablet {
    padding: clamp(6px, 1.2vw, 14px);
    border-radius: clamp(12px, 2vw, 24px);
    background: #10151b;
    box-shadow: 0 0 0 1px #46525e, 0 30px 60px -12px rgba(0, 12, 32, 0.6);
}

.screen {
    position: relative;
    overflow: hidden;
    border-radius: clamp(6px, 1vw, 12px);
}

.desktop-picture {
    display: block;
    width: 100%;
    height: auto;
}

/* The folder lit up, with the app's own "Move to Trips" tip and the small photo held over it. */
.target {
    position: absolute;
    top: 29.875%;
    left: 66.328%;
    width: 9.688%;
    height: 17.75%;
    opacity: 0;
    transition: opacity 0.15s;
}

.target.is-shown {
    opacity: 1;
}

.drag {
    position: absolute;
    top: 48.188%;
    left: 36.758%;
    width: 5.547%;
    height: 8.938%;
    transition: transform 0.15s ease-out;
}

.photo {
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 0.15s, transform 0.15s ease-out;
}

.photo.is-lifted {
    opacity: 0.85;
}

.finger {
    top: 62%;
    left: 60%;
}

@media (max-width: 639px) {
    .finger {
        width: 18px;
        height: 18px;
        margin: -9px 0 0 -9px;
    }
}
</style>
