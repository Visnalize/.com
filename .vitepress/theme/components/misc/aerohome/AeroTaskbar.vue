<template>
    <div ref="root" class="taskbar-area">
        <Transition name="menu" :duration="{ enter: 120, leave: 100 }">
            <AeroStartMenu v-if="isStartOpen" @close="closeStart" />
        </Transition>
        <nav class="taskbar" aria-label="Page sections">
            <button ref="orb" type="button" :class="['orb', { 'is-open': isStartOpen }]" aria-label="Start"
                :aria-expanded="isStartOpen" @click="isStartOpen = !isStartOpen" />
            <div class="band">
                <div ref="buttons" class="buttons" @scroll.passive="updateArrows">
                    <button v-for="w in windows" :id="getTaskButtonId(w.id)" :key="w.id" type="button"
                        :class="['task', { 'is-open': !closed.has(w.id), 'is-active': w.id === activeId && !closed.has(w.id) && !minimized.has(w.id) }]" :aria-label="w.title"
                        :title="w.title" :style="{ '--glow': w.glow }" @pointermove="movePointerGlow" @click="openWindow(w.id)">
                        <span class="front" />
                        <img :src="w.icon" alt="" width="30" height="30" />
                    </button>
                </div>
            </div>
            <template v-if="canGoBack || canGoForward">
                <button type="button" class="arrow back" aria-label="Earlier buttons" :disabled="!canGoBack" @click="turnPage(-1)" />
                <button type="button" class="arrow forward" aria-label="More buttons" :disabled="!canGoForward" @click="turnPage(1)" />
            </template>
            <time class="clock">{{ time }}<br>{{ date }}</time>
        </nav>
    </div>
</template>

<script setup lang="ts">
import { onClickOutside, useEventListener, useIntervalFn, useResizeObserver } from '@vueuse/core';
import { onMounted, ref, watch } from 'vue';
import AeroStartMenu from './AeroStartMenu.vue';
import { getTaskButtonId, useDesktop, WindowId, windows } from './desktop';
import { useOpenWindow } from './useOpenWindow';

/** From one button to the next: 54px and a 2px gap. */
const BUTTON_STEP = 56

const { isStartOpen, closed, minimized } = useDesktop()
const openWindow = useOpenWindow()

const root = ref<HTMLElement | null>(null)
const orb = ref<HTMLElement | null>(null)
const buttons = ref<HTMLElement | null>(null)
const canGoBack = ref(false)
const canGoForward = ref(false)
const activeId = ref<WindowId>()
const time = ref('')
const date = ref('')

const closeStart = () => {
    isStartOpen.value = false
    orb.value?.focus()
}

const movePointerGlow = (event: PointerEvent) => {
    const button = event.currentTarget as HTMLElement
    button.style.setProperty('--pointer', `${event.clientX - button.getBoundingClientRect().left}px`)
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

const updateArrows = () => {
    if (!buttons.value) return
    const { scrollLeft, scrollWidth, clientWidth } = buttons.value
    canGoBack.value = scrollLeft > 1
    canGoForward.value = scrollLeft < scrollWidth - clientWidth - 1
}

const scrollButtons = (left: number) => {
    const isReduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    buttons.value?.scrollTo({ left, behavior: isReduced ? 'auto' : 'smooth' })
}

/** One button of the old page stays in view, as in the app. */
const turnPage = (direction: 1 | -1) => {
    if (!buttons.value) return
    const page = Math.max(BUTTON_STEP, buttons.value.clientWidth - BUTTON_STEP)
    scrollButtons(buttons.value.scrollLeft + direction * page)
}

// Not scrollIntoView, which would also stop the page's own smooth scroll.
watch(activeId, (id) => {
    if (!id || !buttons.value) return
    const { scrollLeft, clientWidth } = buttons.value
    const start = windows.findIndex((w) => w.id === id) * BUTTON_STEP
    if (start < scrollLeft) scrollButtons(start)
    else if (start + BUTTON_STEP > scrollLeft + clientWidth) scrollButtons(start + BUTTON_STEP - clientWidth)
})

useResizeObserver(buttons, updateArrows)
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
    font-size: 0.9375rem;
}

/* The parts fade, not the menu itself: a see-through parent would turn off the glass blur. */
.menu-enter-active :deep(> *) {
    transition: opacity 0.12s;
}

.menu-leave-active :deep(> *) {
    transition: opacity 0.1s;
}

.menu-enter-from :deep(> *),
.menu-leave-to :deep(> *) {
    opacity: 0;
}

/* Sizes, layers and art follow the app's taskbar. */
.taskbar {
    position: relative;
    display: flex;
    align-items: center;
    height: 52px;
    padding-left: 64px;
    background:
        linear-gradient(rgba(0, 0, 0, 0.6) 1px, rgba(255, 255, 255, 0.4) 1px 2px, rgba(0, 0, 0, 0.23) 2px 3px, transparent 3px),
        linear-gradient(rgba(255, 255, 255, 0.19), rgba(255, 255, 255, 0.06) 45%, rgba(0, 0, 0, 0.08) 50%, rgba(0, 0, 0, 0.2)),
        linear-gradient(90deg, rgba(0, 0, 0, 0.24) 70%, rgba(0, 0, 0, 0.4) 95%),
        url("./assets/glass-streaks.webp") left bottom / 100vw 100vh no-repeat,
        var(--glass-tint);
    color: #fff;
    text-shadow: 0 1.5px 4px #000;
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
}

/* Above the Start menu, and a little taller than the bar. The art includes the orb's soft shadow. */
.orb {
    position: absolute;
    bottom: 6px;
    left: 4px;
    z-index: 2;
    width: 56px;
    height: 56px;
    border-radius: 50%;
}

.orb::before,
.orb::after {
    content: "";
    position: absolute;
    inset: -10px;
    background: url("./assets/orb-normal.webp") center / contain no-repeat;
    pointer-events: none;
}

.orb::after {
    background-image: url("./assets/orb-hot.webp");
    opacity: 0;
    transition: opacity 0.2s linear;
}

.orb:hover::after,
.orb:focus-visible::after,
.orb:active::after,
.orb.is-open::after {
    opacity: 1;
    transition: none;
}

.orb:active::after,
.orb.is-open::after {
    background-image: url("./assets/orb-open.webp");
}

.band {
    flex: 1;
    min-width: 0;
}

/* Only as wide as whole buttons fill, so none is cut off at the end. */
.buttons {
    display: flex;
    width: 100%;
    width: round(down, 100%, 56px);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
}

.buttons::-webkit-scrollbar {
    display: none;
}

/* The art holds four states from top to bottom: normal, hot, pressed, disabled. The app shows the hot one at rest. */
.arrow {
    --state: 1;
    display: grid;
    flex-shrink: 0;
    place-items: center;
    width: 20px;
    height: 46px;
}

.arrow::before {
    content: "";
    width: 13.5px;
    height: 10.5px;
    background: var(--glyph) 0 calc(var(--state) * -10.5px) / 13.5px 42px no-repeat;
    image-rendering: pixelated;
}

.arrow.back {
    --glyph: url("./assets/glyph-task-left.webp");
}

.arrow.forward {
    --glyph: url("./assets/glyph-task-right.webp");
}

.arrow:active {
    --state: 2;
}

.arrow:disabled {
    --state: 3;
    cursor: default;
}

.theme-crystal .arrow::before {
    filter: invert(0.85);
}

.task {
    --slice: 6;
    --open: url("./assets/art/task-open.webp");
    --open-hot: url("./assets/art/task-open-hot.webp");
    --open-pressed: url("./assets/art/task-open-pressed.webp");
    --front: url("./assets/art/task-front.webp");
    --front-hot: url("./assets/art/task-front-hot.webp");
    --front-pressed: url("./assets/art/task-front-pressed.webp");
    --pinned-hot: url("./assets/art/task-pinned-hot.webp");
    --pinned-pressed: url("./assets/art/task-pinned-pressed.webp");

    --hot: var(--pinned-hot);
    --pressed: var(--pinned-pressed);
    position: relative;
    z-index: 0;
    display: grid;
    flex: 0 0 54px;
    place-items: center;
    margin-right: 2px;
    scroll-snap-align: start;
    height: 46px;
}

.theme-onyx .task {
    --slice: 5;
    --open: url("./assets/art/onyx-task-open.webp");
    --open-hot: url("./assets/art/onyx-task-open-hot.webp");
    --open-pressed: url("./assets/art/onyx-task-open-pressed.webp");
    --front: url("./assets/art/onyx-task-front.webp");
    --front-hot: url("./assets/art/onyx-task-front-hot.webp");
    --front-pressed: url("./assets/art/onyx-task-front-pressed.webp");
    --pinned-hot: url("./assets/art/onyx-task-pinned-hot.webp");
    --pinned-pressed: url("./assets/art/onyx-task-pinned-pressed.webp");
}

.task.is-open {
    --hot: var(--open-hot);
    --pressed: var(--open-pressed);
}

.task.is-active {
    --hot: var(--front-hot);
    --pressed: var(--front-pressed);
}

.task::before,
.task::after,
.front {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border: calc(var(--slice) * 1px) solid transparent;
    opacity: 0;
}

/* The open and front looks crossfade as the page scrolls from window to window. */
.task::before {
    border-image: var(--open) var(--slice) fill;
    transition: opacity 0.35s;
}

.front {
    border-image: var(--front) var(--slice) fill;
    transition: opacity 0.35s;
}

.task.is-open:not(.is-active)::before,
.task.is-active .front {
    opacity: 1;
}

/* Buttons light up at once and go out slowly. */
.task::after {
    border-image: var(--hot) var(--slice) fill;
    transition: opacity 0.2s linear;
}

.task.is-open::after {
    background: radial-gradient(circle 44px at var(--pointer, 50%) 100%, var(--glow), transparent) border-box;
}

.task:hover::after,
.task:focus-visible::after,
.task:active::after {
    opacity: 1;
    transition: none;
}

.task:active::after {
    border-image-source: var(--pressed);
}

.orb:focus-visible,
.arrow:focus-visible,
.task:focus-visible {
    outline: 1px dotted #fff;
    outline-offset: -1px;
}

.clock {
    flex-shrink: 0;
    min-width: 72px;
    margin-left: auto;
    padding: 0 4px;
    font-size: 0.8125rem;
    line-height: 1.2;
    text-align: center;
}

.theme-onyx .taskbar {
    background:
        linear-gradient(#545454 1px, #bbb 1px 2px, transparent 2px),
        linear-gradient(rgba(148, 148, 148, 0.8), rgba(126, 126, 126, 0.76) 25%, rgba(70, 70, 70, 0.71) 49.9%, rgba(0, 0, 0, 0.6) 50%, rgba(0, 0, 0, 0.64));
}

.theme-crystal .taskbar {
    background: rgba(255, 255, 255, 0.53);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
    color: #1c1c1e;
    text-shadow: none;
}

.theme-crystal .task::before,
.theme-crystal .task::after,
.theme-crystal .front {
    border: 0;
    border-image: none;
    border-radius: 10px;
}

.theme-crystal .task::before {
    background: rgba(255, 255, 255, 0.45);
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.15);
}

.theme-crystal .front {
    background: rgba(255, 255, 255, 0.85);
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.15);
}

.theme-crystal .task::after {
    background: rgba(255, 255, 255, 0.4);
}
</style>
