<template>
    <PhoneFrame :src="phoneHome" alt="The Start menu with &quot;ph&quot; typed in the search box, which finds Phone and Photos">
        <img class="menu" :src="startOpen" alt="" :style="{ opacity: getPart(progress, 0.16, 0.3) }" />
        <img class="menu" :src="startTyping" alt="" :style="{ opacity: getPart(progress, 0.42, 0.46) }" />
        <img class="menu" :src="startTyped" alt="" :style="{ opacity: getPart(progress, 0.52, 0.6) }" />
        <img class="menu results" :src="startResults" alt="" :style="{ '--found': getPart(progress, 0.6, 0.88) }" />
        <TouchDot class="finger" :is-down="progress >= 0.08 && progress < 0.24" />
    </PhoneFrame>
</template>

<script setup lang="ts">
import phoneHome from '../assets/phone-home.webp';
import startOpen from '../assets/scene/start-open.webp';
import startResults from '../assets/scene/start-results.webp';
import startTyped from '../assets/scene/start-typed.webp';
import startTyping from '../assets/scene/start-typing.webp';
import PhoneFrame from '../PhoneFrame.vue';
import TouchDot from '../TouchDot.vue';
import { getPart, useSceneProgress } from '../sceneProgress';

const progress = useSceneProgress()
</script>

<style scoped>
.menu {
    position: absolute;
    top: 30.417%;
    left: 0;
    width: 100%;
    height: 69.583%;
    transition: opacity 0.15s ease-out;
}

/* Uncovers the list from its first row to its last. */
.results {
    clip-path: inset(7% 0 calc(93% - 34% * var(--found)) 0);
    transition: clip-path 0.15s ease-out;
}

.finger {
    top: 93.5%;
    left: 7.9%;
}
</style>
