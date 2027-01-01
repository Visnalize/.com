<template>
    <div ref="root" class="taskbar-area">
        <AeroStartMenu v-if="isStartOpen" @close="closeStart" />
        <nav class="taskbar" aria-label="Page sections">
            <button ref="orb" type="button" :class="['orb', { 'is-open': isStartOpen }]" aria-label="Start"
                :aria-expanded="isStartOpen" @click="isStartOpen = !isStartOpen" />
            <button v-for="w in windows" :id="getTaskButtonId(w.id)" :key="w.id" type="button"
                :class="['task', { 'is-open': !closed.has(w.id), 'is-active': w.id === activeId && !closed.has(w.id) && !minimized.has(w.id) }]" :aria-label="w.title"
                :title="w.title" @click="openWindow(w.id)">
                <img :src="w.icon" alt="" width="30" height="30" />
            </button>
            <time class="clock">{{ time }}<br>{{ date }}</time>
        </nav>
    </div>
</template>

<script setup lang="ts">
import { onClickOutside, useEventListener, useIntervalFn } from '@vueuse/core';
import { onMounted, ref } from 'vue';
import AeroStartMenu from './AeroStartMenu.vue';
import { getTaskButtonId, useDesktop, WindowId, windows } from './desktop';
import { useOpenWindow } from './useOpenWindow';

const { isStartOpen, closed, minimized } = useDesktop()
const openWindow = useOpenWindow()

const root = ref<HTMLElement | null>(null)
const orb = ref<HTMLElement | null>(null)
const activeId = ref<WindowId>()
const time = ref('')
const date = ref('')

const closeStart = () => {
    isStartOpen.value = false
    orb.value?.focus()
}

const updateClock = () => {
    const now = new Date()
    time.value = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    date.value = now.toLocaleDateString()
}

const updateActive = () => {
    const middle = window.innerHeight / 2
    activeId.value = windows.find(({ id }) => {
        const bounds = document.getElementById(id)?.getBoundingClientRect()
        return bounds && bounds.top < middle && bounds.bottom > middle
    })?.id
}

onClickOutside(root, () => isStartOpen.value = false, { ignore: ['[data-opens-start]'] })
useIntervalFn(updateClock, 10_000)
useEventListener('scroll', updateActive, { passive: true })
onMounted(() => {
    updateClock()
    updateActive()
})
</script>

<style scoped>
/* The glass is on the bar and the menu, not here: a backdrop filter on a parent
   stops its children from blurring the page. */
.taskbar-area {
    position: sticky;
    bottom: 0;
    z-index: 10;
}

.taskbar {
    position: relative;
    display: flex;
    align-items: center;
    gap: 3px;
    height: 48px;
    padding-left: 66px;
    border-top: 1px solid rgba(8, 20, 36, 0.8);
    background:
        linear-gradient(rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.08) 45%, rgba(0, 0, 0, 0.12)),
        color-mix(in srgb, color-mix(in srgb, var(--glass) 55%, #0c2038) 72%, transparent);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    transition: background-color 0.4s;
}

.orb {
    position: absolute;
    left: 4px;
    bottom: -4px;
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: url("./assets/orb-normal.webp") center / contain no-repeat;
}

.orb:hover {
    background-image: url("./assets/orb-hot.webp");
}

.orb.is-open {
    background-image: url("./assets/orb-open.webp");
}

.task {
    display: grid;
    flex: 0 1 54px;
    place-items: center;
    min-width: 0;
    height: 42px;
    border: 1px solid transparent;
    border-radius: 3px;
}

.task.is-open {
    border-color: rgba(4, 14, 28, 0.6);
    background: linear-gradient(rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.06));
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
}

.task:hover,
.task.is-active {
    background: linear-gradient(rgba(255, 255, 255, 0.72), rgba(255, 255, 255, 0.3));
}

.orb:focus-visible,
.task:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 1px;
}

.clock {
    flex-shrink: 0;
    margin-left: auto;
    padding-right: 1rem;
    color: #fff;
    font-size: 0.75rem;
    line-height: 1.35;
    text-align: center;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
}

@media (max-width: 480px) {
    .clock {
        padding-right: 0.5rem;
        font-size: 0.6875rem;
    }
}
</style>
