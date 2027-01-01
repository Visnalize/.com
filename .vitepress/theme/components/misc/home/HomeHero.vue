<template>
    <section ref="container" class="home-hero-container">
        <Motion class="home-hero" :style="xl ? heroStyle : undefined">
            <HomeHeroIcon class="icon-absolute" @click="reveal" />

            <div class="section-left hero-section">
                <HomeHeroIcon class="icon-relative" @click="reveal" />
                <Motion as="h1" initial="initial" animate="visible" :transition="titleTransition">
                    <Motion as="span" :variants="titleAnimation">
                        Modern apps for
                    </Motion>
                    <Motion as="span" :variants="titleAnimation">
                        Vintage souls
                    </Motion>
                </Motion>
                <Motion as="p" :initial="{ opacity: 0 }" :animate="{ opacity: 1 }"
                    :transition="{ duration: 0.6, delay: 0.8 }">
                    {{ intro }}
                </Motion>
            </div>

            <Motion class="section-right hero-section" initial="initial" animate="visible"
                :transition="buttonTransition">
                <div class="apps">
                    <Motion v-for="app in apps" :key="app" :variants="buttonAnimation">
                        <button @click="() => reveal(app)">
                            <AppIcon :app="app" size="128" />
                            <span>{{ APP_NAMES[app] }}</span>
                        </button>
                    </Motion>
                </div>
            </Motion>
        </Motion>
    </section>
</template>

<script setup lang="ts">
import { useScrollProgress } from '@composables/useMotion';
import { useBreakpoints } from '@composables/useVueUse';
import { App } from '@utils/types';
import { $Transition, Motion, Options, transform } from 'motion-v';
import { inBrowser } from 'vitepress';
import { computed, ref } from 'vue';
import { APP_NAMES } from '../../../constants';
import AppIcon from '../AppIcon.vue';
import HomeHeroIcon from './HomeHeroIcon.vue';

const apps: App[] = ['win7simu', 'brick1100', 'brickpals', 'aerohome']

const container = ref<HTMLElement | null>(null)
const { xl } = useBreakpoints()
const { scrollProgressRef } = useScrollProgress({ element: container, endOffset: 1 })
const heroStyle = computed(() => ({
    opacity: transform(scrollProgressRef.value, [0.5, 1], [1, 0]),
    filter: `blur(${transform(scrollProgressRef.value, [0.5, 0.8], [0, 6])}px)`,
    display: transform(scrollProgressRef.value, [0.9, 1], ['', 'none'])
}))

const sharedIntro = 'Miss the operating systems that you grew up with? Want to experience the old-school brickphone again? Or a tiny pixel pal of your own?'
const intro = computed(() => xl.value ? `Visnalize brings retro products back to life with creative ideas and modern technology. ${sharedIntro} They are at your fingertips, literally.` : `${sharedIntro} Visnalize got you covered.`)

const titleTransition: $Transition = {
    staggerChildren: 0.2,
    delayChildren: 0.3,
}

const buttonTransition: $Transition = {
    staggerChildren: 0.1,
    delayChildren: 1.2,
}

const titleAnimation: Options['variants'] = {
    initial: { opacity: 0, y: 10, filter: 'blur(4px)', scaleX: 1.1 },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', scaleX: 1, transition: { duration: 0.5 } }
}

const buttonAnimation: Options['variants'] = {
    initial: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 }
}

const reveal = (sectionId: App = 'win7simu') => {
    inBrowser && document.querySelector(`#${sectionId}`).scrollIntoView({ behavior: 'smooth' })
}

defineExpose({ hero: container })
</script>

<style scoped>
.home-hero {
    display: flex;
    flex-direction: column;
}

.hero-section {
    padding: 4rem 2rem;
}

.section-left {
    min-height: 90vh;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.section-left h1 {
    font-size: 2rem;
    font-weight: 600;
    line-height: 1.25;
    margin-bottom: 2rem;
    color: var(--vp-c-text-1);
    display: flex;
    flex-direction: column;
    font-family: "fsp-demo";
}

.section-left p {
    color: var(--vp-c-text-2);
    max-width: 550px;
}

.icon-relative {
    --size: 5rem;
    display: flex;
    position: relative;
    margin-bottom: 2rem;
}

.icon-absolute {
    --size: 9rem;
    display: none;
    position: absolute;
    top: calc(50% - var(--size) / 2);
    left: calc(50% - var(--size) / 2);
}

.section-right {
    display: none;
}

.apps {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: clamp(1rem, 2vw, 2rem);
    /* Square tiles, as large as the panel's width and the screen's height allow. */
    width: min(100%, 74vh, 44rem);
}

.section-right button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.25rem;
    width: 100%;
    aspect-ratio: 1;
    border-radius: 1.5rem;
    background: rgba(0, 0, 0, 0.1);
    color: var(--vp-c-bg);
    font-size: clamp(1.25rem, 1.8vw, 2rem);
    font-weight: 600;
    transition: 0.2s;
}

@media (min-width: 640px) {
    .hero-section {
        padding: 6rem 4rem;
    }

    .section-left h1 {
        font-size: 3rem;
    }
}

@media (min-width: 768px) {
    .hero-section>div {
        margin: 0 3rem;
    }
}

@media (min-width: 1200px) {
    .home-hero-container {
        height: 150vh;
        min-height: 1000px;
    }

    .home-hero {
        position: fixed;
        inset: 0;
        flex-direction: row;
    }

    .hero-section {
        flex: 0 0 50%;
        height: 100%;
    }

    .section-left {
        text-align: right;
        align-items: flex-end;
        justify-content: space-between;
    }

    .section-left p {
        text-align: right;
        max-width: 480px;
    }

    .section-right {
        display: flex;
        align-items: center;
        justify-content: center;
        /* Keeps the tiles clear of the round logo on the panel's edge. */
        padding-inline: 6rem;
        background: var(--vp-c-text-1);
    }

    .section-right .apps {
        margin: 0;
    }

    .section-right button>img {
        width: 38%;
        height: auto;
        filter: grayscale(1);
        transition: filter 0.2s;
    }

    .section-right button:focus,
    .section-right button:hover {
        background: var(--vp-c-brand-2);
        color: var(--vp-c-white);
        transform: translateY(-0.5rem);
        outline: none;
    }

    .section-right button:focus>img,
    .section-right button:hover>img {
        filter: grayscale(0);
    }

    .icon-relative {
        display: none;
    }

    .icon-absolute {
        display: flex;
    }
}

@media (min-width: 1440px) {

    .section-left h1 {
        font-size: 4rem;
    }
}

@media (min-width: 1200px) and (min-height: 800px) {
    .section-left {
        justify-content: center;
        gap: 16rem;
    }
}
</style>
