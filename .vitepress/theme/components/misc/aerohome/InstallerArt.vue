<template>
    <svg class="installer-art" viewBox="0 0 920 620" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
            <linearGradient id="installer-white" x1="0" x2="1">
                <stop offset="0" stop-color="#fff" stop-opacity="0.9" />
                <stop offset="0.6" stop-color="#fff" stop-opacity="0.25" />
                <stop offset="1" stop-color="#fff" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="installer-green" x1="0" x2="1">
                <stop offset="0" stop-color="#9be15d" stop-opacity="0" />
                <stop offset="0.6" stop-color="#9be15d" stop-opacity="0.5" />
                <stop offset="1" stop-color="#c8f76a" stop-opacity="0.95" />
            </linearGradient>
            <linearGradient id="installer-light" x1="0" x2="1">
                <stop offset="0" stop-color="#fff" stop-opacity="0" />
                <stop offset="1" stop-color="#fff" stop-opacity="0.75" />
            </linearGradient>
        </defs>
        <path v-for="line in lines" :key="line.d" class="line" :d="line.d" pathLength="1" :stroke="`url(#installer-${line.color})`"
            :stroke-width="line.width" />
        <g class="lights" fill="#fff">
            <circle v-for="[x, y, r, opacity] in lights" :key="x" :cx="x" :cy="y" :r="r" :opacity="opacity" />
        </g>
    </svg>
</template>

<script setup lang="ts">
const lines = [
    { d: 'M0 96C130 168 250 150 372 214S560 330 700 352', color: 'white', width: 1.6 },
    { d: 'M0 124C150 190 260 168 400 226', color: 'white', width: 4 },
    { d: 'M470 0C530 190 690 300 920 470', color: 'green', width: 1.2 },
    { d: 'M40 420C260 340 560 380 920 590', color: 'light', width: 1.2 },
    { d: 'M380 500C560 540 720 500 920 606', color: 'green', width: 2.4 },
    { d: 'M640 360C760 390 850 440 920 520', color: 'green', width: 1.8 },
    { d: 'M720 330C770 430 830 520 920 600', color: 'light', width: 1.2 },
]

/** x, y, radius, opacity */
const lights = [
    [742, 470, 1.5, 0.8], [768, 524, 2, 0.7], [790, 448, 1.5, 0.9], [806, 496, 2.5, 0.8], [824, 548, 2, 0.9], [838, 470, 1.5, 0.8],
    [852, 512, 11, 0.22], [866, 444, 2, 0.8], [880, 560, 17, 0.25], [892, 490, 2.5, 0.9], [906, 530, 1.5, 0.9], [700, 506, 1.5, 0.6],
]
</script>

<style scoped>
.installer-art {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    fill: none;
    pointer-events: none;
}

.line {
    stroke-dasharray: 1 2;
}
</style>
