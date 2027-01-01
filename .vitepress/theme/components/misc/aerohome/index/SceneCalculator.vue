<template>
    <PhoneFrame :src="phoneCalc" alt="Calculator open over Notepad, adding up a trip budget">
        <span v-for="line in 3" :key="line" :class="['line', { 'is-shown': line === frame?.line }]"
            :style="{ top: `${14.5 + line * 1.92}%` }" />
        <img v-for="display in displays" :key="display" :src="display" alt="" loading="lazy"
            :class="['display', { 'is-shown': display === frame?.display }]" />
        <TouchDot class="on-plus" :is-down="frame?.key === 'plus'" />
        <TouchDot class="on-equals" :is-down="frame?.key === 'equals'" />
    </PhoneFrame>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import phoneCalc from '../assets/phone-calc.webp';
import start from '../assets/scene/calc-0.webp';
import flights from '../assets/scene/calc-1.webp';
import flightsPlus from '../assets/scene/calc-2.webp';
import hotel from '../assets/scene/calc-3.webp';
import hotelPlus from '../assets/scene/calc-4.webp';
import food from '../assets/scene/calc-5.webp';
import PhoneFrame from '../PhoneFrame.vue';
import TouchDot from '../TouchDot.vue';
import { useSceneProgress } from '../sceneProgress';

interface Frame {
    display: string
    /** The Notepad line being added. */
    line?: number
    key?: 'plus' | 'equals'
}

/** As in the app, the equation so far stands in small above the number. */
const displays = [start, flights, flightsPlus, hotel, hotelPlus, food]

/** The picture itself shows the end: 950, the sum of the three lines in Notepad. */
const frames: Frame[] = [
    { display: start },
    { display: flights, line: 1 },
    { display: flightsPlus, line: 1, key: 'plus' },
    { display: hotel, line: 2 },
    { display: hotelPlus, line: 2, key: 'plus' },
    { display: food, line: 3 },
    { display: food, line: 3, key: 'equals' },
]

const progress = useSceneProgress()
const frame = computed<Frame | undefined>(() => frames[Math.floor(progress.value / 0.9 * frames.length)])
</script>

<style scoped>
.line {
    position: absolute;
    left: 4%;
    width: 30%;
    height: 1.9%;
    background: rgba(51, 153, 255, 0.35);
    opacity: 0;
    transition: opacity 0.15s;
}

.display {
    position: absolute;
    top: 40%;
    left: 24.167%;
    width: 68.426%;
    height: 7.333%;
    opacity: 0;
}

.line.is-shown,
.display.is-shown {
    opacity: 1;
}

.on-plus {
    top: 77.2%;
    left: 72.8%;
}

.on-equals {
    top: 74.7%;
    left: 87.1%;
}
</style>
