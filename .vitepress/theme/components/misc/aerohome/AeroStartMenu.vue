<template>
    <div class="start-menu" role="dialog" aria-label="Start menu" @keydown.esc="emit('close')">
        <div class="programs">
            <ul>
                <li v-for="item in results" :key="item.name">
                    <button type="button" class="program" @click="openWindow(item.window)">
                        <img :src="item.icon" alt="" width="28" height="28" />
                        {{ item.name }}
                    </button>
                </li>
                <li v-if="!results.length" class="empty">No items match your search.</li>
            </ul>
            <form @submit.prevent="results[0] && openWindow(results[0].window)">
                <input ref="input" v-model="query" type="search" placeholder="Search this page"
                    aria-label="Search this page" autocomplete="off" />
            </form>
        </div>
        <div class="places">
            <AppIcon app="aerohome" class="picture" />
            <a :href="AeroHome.Privacy.link">{{ AeroHome.Privacy.text }}</a>
            <a :href="AeroHome.Terms.link">{{ AeroHome.Terms.text }}</a>
            <a href="/">Visnalize</a>
            <a class="get" href="https://play.google.com/store/apps/details?id=com.visnalize.aerohome"
                target="_blank">Get the app</a>
        </div>
    </div>
</template>

<script setup lang="ts">
import { AeroHome } from '@/.vitepress/config/sitelinks';
import AppIcon from '@components/misc/AppIcon.vue';
import { computed, onMounted, ref } from 'vue';
import { WindowId, windows } from './desktop';
import { programs } from './programs';
import { useOpenWindow } from './useOpenWindow';

const emit = defineEmits<{ close: [] }>()
const openWindow = useOpenWindow()

const KEYWORDS: Record<WindowId, string> = {
    start: 'search apps gestures taskbar',
    explorer: 'files folders photos recycle bin sd card',
    programs: 'apps accessories',
    personalize: 'themes wallpaper glass colors',
    ultimate: 'price cost pro upgrade',
    welcome: 'download install get google play',
}

const items = [
    ...windows.map((w) => ({ name: w.title, icon: w.icon, window: w.id, keywords: KEYWORDS[w.id] })),
    ...programs.map((p) => ({ name: p.name, icon: p.icon, window: 'programs' as WindowId, keywords: '' })),
]

const query = ref('')
const results = computed(() => {
    const text = ` ${query.value.trim().toLowerCase()}`
    const isMatch = (value: string) => ` ${value.toLowerCase()}`.includes(text)
    const byName = items.filter((item) => isMatch(item.name))
    const byKeyword = items.filter((item) => !byName.includes(item) && isMatch(item.keywords))
    return [...byName, ...byKeyword]
})

const input = ref<HTMLInputElement | null>(null)
onMounted(() => input.value?.focus({ preventScroll: true }))
</script>

<style scoped>
.start-menu {
    position: absolute;
    bottom: 49px;
    left: 0;
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    width: min(430px, 100vw);
    padding: 7px;
    border: 1px solid rgba(8, 20, 36, 0.75);
    border-radius: 8px 8px 0 0;
    background: color-mix(in srgb, color-mix(in srgb, var(--glass) 45%, #0c2038) 70%, transparent);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.45), 0 8px 30px rgba(0, 10, 28, 0.5);
    -webkit-backdrop-filter: blur(14px);
    backdrop-filter: blur(14px);
    font-size: 0.9375rem;
    animation: menu-open 0.15s ease-out;
}

@keyframes menu-open {
    from {
        opacity: 0;
        transform: translateY(8px);
    }
}

.programs {
    display: flex;
    flex-direction: column;
    height: min(440px, 62vh);
    border-radius: 4px;
    background: var(--window);
    color: var(--window-text);
}

ul {
    flex: 1;
    overflow-y: auto;
    padding: 6px;
}

.program {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    width: 100%;
    padding: 0.35rem 0.5rem;
    border: 1px solid transparent;
    border-radius: 3px;
    text-align: left;
}

.program:hover,
.program:focus-visible {
    border-color: var(--select-border);
    outline: none;
    background: var(--select);
}

.empty {
    padding: 0.5rem;
    color: var(--window-text-2);
}

form {
    padding: 8px;
    border-top: 1px solid var(--window-line);
    background: var(--window-foot);
}

input {
    width: 100%;
    padding: 0.35rem 0.6rem;
    border: 1px solid var(--field-line);
    border-radius: 2px;
    background: var(--window);
    /* Below 16px, iOS zooms the page when the field gets focus. */
    font-size: 1rem;
}

input::placeholder {
    color: var(--window-text-2);
    font-style: italic;
}

.places {
    display: flex;
    flex-direction: column;
    padding: 0 0.5rem 0.25rem;
    color: #fff;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
}

.picture {
    width: 60px;
    height: 60px;
    margin: -30px auto 0.75rem;
    border: 4px solid rgba(255, 255, 255, 0.65);
    border-radius: 6px;
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
}

.places a {
    padding: 0.5rem 0.6rem;
    border: 1px solid transparent;
    border-radius: 3px;
}

.places a:hover,
.places a:focus-visible {
    border-color: rgba(255, 255, 255, 0.5);
    outline: none;
    background: rgba(255, 255, 255, 0.18);
}

.places .get {
    margin-top: auto;
    border-color: rgba(255, 255, 255, 0.5);
    background: rgba(255, 255, 255, 0.14);
    text-align: center;
}

@media (prefers-reduced-motion: reduce) {
    .start-menu {
        animation: none;
    }
}
</style>
