<template>
    <div class="start-menu" role="dialog" aria-label="Start menu" @keydown.esc="emit('close')">
        <div class="glass" />
        <div class="programs">
            <div class="panel">
                <div class="list">
                    <ul>
                        <template v-if="query.trim()">
                            <li v-if="results.length" class="group">Apps ({{ results.length }})</li>
                            <StartMenuRow v-for="item in results" :key="item.name" v-bind="item" is-compact
                                @open="openWindow(item.window)" />
                            <li v-if="!results.length" class="empty">No items match your search.</li>
                        </template>
                        <template v-else-if="isAllShown">
                            <StartMenuRow v-for="item in sortedWindows" :key="item.name" v-bind="item" is-compact
                                @open="openWindow(item.window)" />
                            <StartMenuRow name="Accessories" :icon="folderIcon" is-compact :is-expanded="isFolderOpen"
                                @open="isFolderOpen = !isFolderOpen" />
                            <li v-if="isFolderOpen" class="folder">
                                <ul>
                                    <StartMenuRow v-for="item in programItems" :key="item.name" v-bind="item" is-compact
                                        @open="openWindow(item.window)" />
                                </ul>
                            </li>
                        </template>
                        <template v-else>
                            <StartMenuRow v-for="item in windowItems" :key="item.name" v-bind="item"
                                :has-jump="item.window in jumpLists" :is-jump-open="jumpFor === item.window"
                                @open="openWindow(item.window)"
                                @jump="jumpFor = jumpFor === item.window ? undefined : item.window" />
                        </template>
                    </ul>
                    <button v-if="!query.trim()" type="button" class="all-programs list-item" @click="toggleAll">
                        <img :src="isAllShown ? backArrow : programsArrow" alt="" width="18" height="18" />
                        {{ isAllShown ? 'Back' : 'All Programs' }}
                    </button>
                </div>
                <form class="search" @submit.prevent="results[0] && openWindow(results[0].window)">
                    <input ref="input" v-model="query" type="search" placeholder="Search programs"
                        aria-label="Search programs" autocomplete="off" />
                </form>
            </div>
        </div>
        <div class="places">
            <template v-if="jumpFor && jumpLists[jumpFor]">
                <div class="tasks">Tasks</div>
                <button v-for="task in jumpLists[jumpFor]" :key="task.name" type="button" class="place"
                    @click="task.run">
                    <img :src="task.icon" alt="" width="22" height="22" />
                    {{ task.name }}
                </button>
            </template>
            <template v-else>
                <a class="place" href="/">Visnalize</a>
                <a class="place" :href="Win7Simu.Index.link">{{ APP_NAMES.win7simu }}</a>
                <a class="place" :href="Brick1100.Overview.link">{{ APP_NAMES.brick1100 }}</a>
                <a class="place" :href="BrickPals.Overview.link">{{ APP_NAMES.brickpals }}</a>
                <hr>
                <button type="button" class="place" @click="openWindow('personalize')">Personalization</button>
                <hr>
                <a class="place" :href="AeroHome.Terms.link">{{ AeroHome.Terms.text }}</a>
                <a class="place" :href="AeroHome.Privacy.link">{{ AeroHome.Privacy.text }}</a>
            </template>
            <a class="get-app" href="https://play.google.com/store/apps/details?id=com.visnalize.aerohome"
                target="_blank">
                <iconify-icon icon="simple-icons:googleplay" />
                Get the app
            </a>
        </div>
        <div class="account" aria-hidden="true">
            <img :src="accountPicture" alt="" width="52" height="52" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { AeroHome, Brick1100, BrickPals, Win7Simu } from '@/.vitepress/config/sitelinks';
import { computed, onMounted, ref } from 'vue';
import { APP_NAMES } from '../../../constants';
import accountPicture from './assets/account-flower.webp';
import backArrow from './assets/art/programs-back.webp';
import programsArrow from './assets/art/programs-arrow.webp';
import folderIcon from './assets/icon-folder.webp';
import { themes, useDesktop, WindowId, windows } from './desktop';
import { programs } from './programs';
import StartMenuRow from './StartMenuRow.vue';
import { useOpenWindow } from './useOpenWindow';

const emit = defineEmits<{ close: [] }>()
const { pickTheme } = useDesktop()
const openWindow = useOpenWindow()

const KEYWORDS: Record<WindowId, string> = {
    start: 'search apps gestures taskbar',
    explorer: 'files folders photos recycle bin sd card',
    programs: 'apps accessories',
    personalize: 'themes wallpaper glass colors',
    ultimate: 'price cost pro upgrade',
    welcome: 'download install get google play',
}

const windowItems = windows.map(({ id, title, icon }) => ({ name: title, icon, window: id }))
const sortedWindows = [...windowItems].sort((a, b) => a.name.localeCompare(b.name))
const programItems = programs.map(({ name, icon }) => ({ name, icon, window: 'programs' as WindowId }))

const jumpLists: Partial<Record<WindowId, { name: string, icon: string, run: () => void }[]>> = {
    programs: programItems.map(({ name, icon }) => ({ name, icon, run: () => openWindow('programs') })),
    personalize: themes.map((theme) => ({ name: theme.name, icon: theme.thumb, run: () => pickTheme(theme) })),
}

const isAllShown = ref(false)
const isFolderOpen = ref(false)
const jumpFor = ref<WindowId>()

const toggleAll = () => {
    isAllShown.value = !isAllShown.value
    jumpFor.value = undefined
}

const query = ref('')
const results = computed(() => {
    const text = ` ${query.value.trim().toLowerCase()}`
    const isMatch = (value: string) => ` ${value.toLowerCase()}`.includes(text)
    const items = [...windowItems, ...programItems]
    const byName = items.filter((item) => isMatch(item.name))
    const byKeyword = windowItems.filter((item) => !byName.includes(item) && isMatch(KEYWORDS[item.window]))
    return [...byName, ...byKeyword]
})

// On touch screens, focus would open the keyboard over the menu.
const input = ref<HTMLInputElement | null>(null)
onMounted(() => matchMedia('(hover: hover)').matches && input.value?.focus({ preventScroll: true }))
</script>

<style scoped>
/* Sizes, layers and art follow the app's Start menu. */
.start-menu {
    --panel: #fff;
    --panel-text: #000;
    --panel-subtext: #5a5a5a;
    --panel-border: rgba(0, 0, 0, 0.67);
    --panel-line: #d6e5f5;
    --panel-group: #1e395b;
    --search-band: #f1f5fb;
    --search-line: #e8eef7;
    --list-alpha: 1;
    --row-height: 40px;
    --button-hot: url("./assets/art/button-hot.webp");

    position: absolute;
    bottom: 52px;
    left: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 39.5%;
    gap: 6px;
    width: min(420px, 100vw);
    height: min(546px, 100vh - var(--vp-nav-height) - 52px - 36px);
    padding: 7px;
    animation: menu-open 0.15s ease-out;
}

.glass {
    position: absolute;
    inset: 0;
    border: 1px solid rgba(40, 40, 40, 0.9);
    border-radius: 8px 8px 0 0;
    background:
        linear-gradient(rgba(0, 0, 0, 0.33), rgba(0, 0, 0, 0.5) 15%, rgba(0, 0, 0, 0.5) 60%, rgba(0, 0, 0, 0.125)),
        url("./assets/glass-streaks.webp") left bottom -52px / 100vw 100vh no-repeat,
        var(--glass-tint);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.33), 0 6px 20px rgba(0, 0, 0, 0.45);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
}

@keyframes menu-open {
    from {
        opacity: 0;
        transform: translateY(8px);
    }
}

.programs,
.places {
    position: relative;
    min-height: 0;
}

.panel {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
    border: 1px solid var(--panel-border);
    border-radius: 4px;
    background: var(--panel);
    color: var(--panel-text);
}

.list {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
}

.list > ul {
    flex: 1;
    overflow-y: auto;
    padding: 6px;
}

.folder {
    padding: 1px 0 0 18px;
}

.group,
.empty {
    padding: 6px;
    color: var(--panel-group);
}

.empty {
    color: var(--panel-subtext);
}

.all-programs {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 10px;
    height: 40px;
    margin: 9px 6px 4px;
    padding-left: 6px;
    font-size: inherit;
}

.all-programs::after {
    content: "";
    position: absolute;
    inset: -5px 0 auto;
    height: 1px;
    background: var(--panel-line);
}

.theme-noir .all-programs img {
    filter: brightness(0) invert(1);
}

.search {
    padding: 9px;
    border-top: 1px solid var(--search-line);
    background: var(--search-band);
}

.search input {
    width: 100%;
    height: 38px;
    padding: 0 30px 0 6px;
    border: 3px solid transparent;
    border-image: url("./assets/art/search-frame.webp") 3;
    background: url("./assets/art/search-glyph.webp") right 6px center / 17px no-repeat, #fff;
    color: #000;
    font-family: inherit;
    /* Below 16px, iOS zooms the page when the field gets focus. */
    font-size: 1rem;
    outline: none;
}

.search input::-webkit-search-cancel-button {
    display: none;
}

.search input::placeholder {
    color: #6d6d6d;
    font-style: italic;
}

.places {
    display: flex;
    flex-direction: column;
    padding-top: 44px;
    color: #fff;
    text-shadow: 0 1.5px 4px #000;
}

.place {
    position: relative;
    z-index: 0;
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 4px 10px;
    font-size: inherit;
    line-height: 1.2;
    text-align: left;
    text-shadow: inherit;
}

.place::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border: 4px solid transparent;
}

.place:hover::before,
.place:focus-visible::before {
    border-image: var(--button-hot) 4 fill;
}

.place img {
    width: 22px;
    height: 22px;
    object-fit: cover;
}

.tasks {
    padding: 6px 9px;
}

hr {
    flex-shrink: 0;
    height: 1px;
    margin: 6px 10px;
    border: 0;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4) 33%, rgba(255, 255, 255, 0.4) 66%, transparent);
}

/* Stands out on purpose: it is the one action the page is for. */
.get-app {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 48px;
    margin: auto 4px 4px;
    border: 1px solid #0b3a66;
    border-radius: 4px;
    background: linear-gradient(#7cc0ee, #3d93d3 49%, #1a6fb5 50%, #2f9be0);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.5);
    color: #fff;
    font-size: 1.0625rem;
    font-weight: 600;
    text-shadow: 0 1px 2px rgba(0, 20, 50, 0.7);
    transition: box-shadow 0.2s, filter 0.2s;
}

.get-app:hover,
.get-app:focus-visible {
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.75), 0 0 12px rgba(120, 210, 255, 0.9);
    filter: brightness(1.12);
    outline: none;
}

.get-app:active {
    filter: brightness(0.9);
}

/* The account picture stands out over the top edge of the menu. */
.account {
    position: absolute;
    top: -28px;
    right: calc(7px + 19.75% - 36px);
    display: grid;
    place-items: center;
    width: 72px;
    height: 72px;
    pointer-events: none;
}

.account::after {
    content: "";
    position: absolute;
    inset: 0;
    background: url("./assets/art/user-frame.webp") center / contain no-repeat;
}

.theme-noir .start-menu {
    --panel: linear-gradient(#555, #333);
    --panel-text: #fff;
    --panel-subtext: #ccc;
    --panel-border: #ababab;
    --panel-line: rgba(255, 255, 255, 0.27);
    --panel-group: #bfe0ff;
    --search-band: #2b2b2b;
    --search-line: #3a3a3a;
    --list-alpha: 0.3;
}

.theme-onyx .start-menu {
    --button-hot: url("./assets/art/onyx-button-hot.webp");
}

/* Vista's search box stands on the glass, under the list. */
.theme-onyx .panel {
    gap: 6px;
    border: 0;
    border-radius: 0;
    background: none;
}

.theme-onyx .list {
    border: 1px solid var(--panel-border);
    border-radius: 4px;
    background: var(--panel);
}

.theme-onyx .search {
    padding: 0;
    border: 0;
    background: none;
}

.theme-onyx .glass {
    background: linear-gradient(rgba(134, 134, 134, 0.88), rgba(90, 90, 90, 0.83) 12%, rgba(62, 62, 62, 0.79) 23%, rgba(47, 47, 47, 0.77) 34%, rgba(32, 32, 32, 0.76) 56%, rgba(16, 16, 16, 0.74) 78%, rgba(0, 0, 0, 0.72));
}

.theme-crystal .start-menu {
    --panel-border: transparent;
    --panel-line: #e5e5ea;
    --panel-subtext: #55555a;
    --search-band: transparent;
    --search-line: transparent;
}

.theme-crystal .glass {
    border-color: rgba(0, 0, 0, 0.12);
    background: rgba(255, 255, 255, 0.8);
}

.theme-crystal .places {
    color: #1c1c1e;
    text-shadow: none;
}

.theme-crystal hr {
    background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.1) 33%, rgba(0, 0, 0, 0.1) 66%, transparent);
}

.theme-crystal .get-app {
    border-radius: 10px;
}

.theme-crystal .place:hover::before,
.theme-crystal .place:focus-visible::before {
    border-image: none;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.7) border-box;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}

/* An upright phone gives the menu its whole width and keeps touch-sized rows. */
@media (orientation: portrait) {
    .start-menu {
        --row-height: 48px;
    }
}

@media (orientation: portrait) and (max-width: 640px) {
    .start-menu {
        width: 100vw;
        height: min(130vw, 100vh - var(--vp-nav-height) - 52px - 36px);
    }
}

@media (prefers-reduced-motion: reduce) {
    .start-menu {
        animation: none;
    }
}
</style>
