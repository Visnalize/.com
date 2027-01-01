<template>
    <PhoneFrame :src="paintBlank" alt="A drawing of a house in Paint">
        <img v-for="{ name, src, fill } in shapes" :key="name" :src="src" alt="" loading="lazy" :class="['fill', name]"
            :style="{ '--hidden': `${100 - 100 * getPart(progress, ...fill)}%` }" />
        <svg class="outlines" viewBox="0 0 1080 2400" aria-hidden="true">
            <path v-for="{ name, outline, draw, fill } in outlined" :key="name" :d="outline" pathLength="1"
                :style="{ strokeDashoffset: 1 - getPart(progress, ...draw), opacity: 1 - getPart(progress, fill[1] - 0.03, fill[1]) }" />
        </svg>
    </PhoneFrame>
</template>

<script setup lang="ts">
import paintBlank from '../assets/scene/paint-blank.webp';
import clouds from '../assets/scene/paint-clouds.webp';
import hills from '../assets/scene/paint-hills.webp';
import house from '../assets/scene/paint-house.webp';
import sky from '../assets/scene/paint-sky.webp';
import sun from '../assets/scene/paint-sun.webp';
import { cloudsOutline, hillsOutline, houseOutline, sunOutline } from '../paintOutlines';
import PhoneFrame from '../PhoneFrame.vue';
import { getPart, useSceneProgress } from '../sceneProgress';

interface Shape {
    name: string
    src: string
    /** Start and end of the coloring, in scroll progress. */
    fill: [number, number]
}

interface OutlinedShape extends Shape {
    outline: string
    draw: [number, number]
}

const outlined: OutlinedShape[] = [
    { name: 'hills', src: hills, outline: hillsOutline, draw: [0.06, 0.2], fill: [0.62, 0.72] },
    { name: 'house', src: house, outline: houseOutline, draw: [0.18, 0.36], fill: [0.72, 0.83] },
    { name: 'sun', src: sun, outline: sunOutline, draw: [0.34, 0.4], fill: [0.83, 0.9] },
    // White on the white canvas, so the clouds only show once the sky is filled in.
    { name: 'clouds', src: clouds, outline: cloudsOutline, draw: [0.38, 0.48], fill: [0.48, 0.62] },
]

const shapes: Shape[] = [{ name: 'sky', src: sky, fill: [0.5, 0.62] }, ...outlined]

const progress = useSceneProgress()
</script>

<style scoped>
/* Each shape is colored from one side to the other, like a brush stroke. */
.fill {
    position: absolute;
    clip-path: inset(0 var(--hidden) 0 0);
    transition: clip-path 0.15s ease-out;
}

.outlines {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    fill: none;
    stroke: #222;
    stroke-width: 5;
    stroke-linejoin: round;
}

.outlines path {
    stroke-dasharray: 1 2;
    transition: stroke-dashoffset 0.15s ease-out, opacity 0.15s;
}

.sky {
    top: 25.527%;
    left: 1.875%;
    width: 96.25%;
    height: 61.252%;
}

.hills {
    top: 54.208%;
    left: 1.852%;
    width: 96.204%;
    height: 32.583%;
}

.house {
    top: 56.583%;
    left: 28.148%;
    width: 39.815%;
    height: 18.5%;
    clip-path: inset(var(--hidden) 0 0);
}

.sun {
    top: 30.625%;
    left: 71.389%;
    width: 16.759%;
    height: 7.5%;
}

.clouds {
    top: 31.708%;
    left: 16.296%;
    width: 47.037%;
    height: 14.625%;
}
</style>
