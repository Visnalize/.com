<template>
    <ul :class="screenMenu ? 'screen-list' : 'grid'">
        <li v-for="{ app, line, main, links, isNew } in items" :key="app" class="app">
            <a class="main" :href="main.link" @click="closeScreen">
                <AppIcon :app="app" size="40" />
                <span>
                    <span class="name">{{ APP_NAMES[app] }}<span v-if="isNew" class="nav-badge">New</span></span>
                    <span class="line">{{ line }}</span>
                </span>
            </a>
            <div v-if="!screenMenu" class="links">
                <a v-for="{ text, link } in links" :key="link" :href="link">{{ text }}</a>
            </div>
        </li>
    </ul>
</template>

<script setup lang="ts">
import { AeroHome, Brick1100, BrickPals, Link, Win7Simu } from '@/.vitepress/config/sitelinks';
import { App } from '@utils/types';
import { inject } from 'vue';
import { APP_NAMES } from '../../constants';
import AppIcon from '../misc/AppIcon.vue';

interface Item {
    app: App
    line: string
    main: Link
    links: Link[]
    isNew?: boolean
}

/** VitePress sets `screenMenu` when it renders the item in the phone menu. */
defineProps<{ screenMenu?: boolean }>()

const closeScreen = inject<() => void>('close-screen', () => undefined)

const items: Item[] = [
    {
        app: 'win7simu',
        line: 'Windows 7 in your browser or phone',
        main: Win7Simu.Index,
        links: [Win7Simu.Changelog, Win7Simu.Faq, Win7Simu.Themes]
    },
    {
        app: 'brick1100',
        line: 'A classic brick phone with Snake',
        main: Brick1100.Overview,
        links: [Brick1100.About, Brick1100.Changelog, Brick1100.Games]
    },
    {
        app: 'brickpals',
        line: 'A tiny pixel pal for your phone',
        main: BrickPals.Overview,
        links: [BrickPals.Changelog, BrickPals.Terms]
    },
    {
        app: 'aerohome',
        line: 'A glass desktop for Android',
        main: AeroHome.Overview,
        links: [AeroHome.Ultimate, AeroHome.Terms],
        isNew: true
    }
]
</script>

<style scoped>
.grid {
    display: grid;
    gap: 0.25rem;
    width: 18rem;
}

.app {
    position: relative;
    padding: 0.625rem;
    border-radius: 0.5rem;
}

.main {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

/* Stretches the app's link over the whole card. */
.main::after {
    content: '';
    position: absolute;
    inset: 0;
}

.main img {
    flex-shrink: 0;
}

.name,
.line {
    display: block;
}

.name {
    color: var(--vp-c-text-1);
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.5;
    transition: color 0.2s;
}

.line {
    color: var(--vp-c-text-2);
    font-size: 0.8125rem;
    line-height: 1.4;
}

.links {
    display: flex;
    gap: 1rem;
    margin-top: 0.25rem;
    /* Lines up with the app's name, past the icon and its gap. */
    padding-left: calc(40px + 0.75rem);
    font-size: 0.8125rem;
    line-height: 1.75;
}

.links a {
    /* Keeps these links above the stretched one. */
    position: relative;
    z-index: 1;
    color: var(--vp-c-text-2);
    white-space: nowrap;
    transition: color 0.2s;
}

.screen-list .app {
    padding: 0.5rem 0;
}

@media (hover: hover) {
    .grid .app:hover {
        background: var(--vp-c-default-soft);
    }

    .main:hover .name,
    .links a:hover {
        color: var(--vp-c-brand-1);
    }
}

@media (min-width: 960px) {
    .grid {
        grid-template-columns: repeat(2, 1fr);
        width: 37rem;
    }
}
</style>
