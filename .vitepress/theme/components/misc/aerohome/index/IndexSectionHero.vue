<template>
    <section ref="hero" class="hero">
        <div class="headline">
            <Motion as="h1" v-bind="animateHeadline(0)">The desktop you remember, on your phone</Motion>
            <Motion as="p" v-bind="animateHeadline(1)">
                Aero Home turns your Android home screen into a classic glass desktop, with a Start menu,
                a taskbar and windows you can move.
            </Motion>
            <Motion v-bind="animateHeadline(2)">
                <AccessLinks app="aerohome" />
            </Motion>
        </div>
        <DeviceReveal class="showcase">
            <PhoneFrame :src="getHeroPhone(theme)" :alt="`Aero Home on a phone, with the ${theme.name} theme`" eager />
            <div class="screen-area">
                <Motion class="note" drag :drag-constraints="hero" :drag-momentum="false" :drag-elastic="0"
                    :initial="{ opacity: 0, scale: 0.9 }" :animate="{ opacity: 1, scale: 1 }"
                    :transition="{ delay: 0.9, duration: 0.3, ease: [0.23, 1, 0.32, 1] }">
                    Drag me around,<br>then press Start
                </Motion>
            </div>
        </DeviceReveal>
    </section>
</template>

<script setup lang="ts">
import AccessLinks from '@components/global/AccessLinks.vue';
import { useHeadlineVariants } from '@composables/useMotion';
import { Motion } from 'motion-v';
import { ref } from 'vue';
import { getHeroPhone, useDesktop } from '../desktop';
import DeviceReveal from '../DeviceReveal.vue';
import PhoneFrame from '../PhoneFrame.vue';

const { theme } = useDesktop()
const hero = ref<HTMLElement | null>(null)

const animateHeadline = (index: number) => useHeadlineVariants({ delay: index * 0.15 + 0.1 })
</script>

<style scoped>
.hero {
    display: grid;
    gap: 2rem;
    padding-top: 3rem;
}

.headline {
    color: var(--ink);
    text-align: center;
    text-shadow: 0 0 24px var(--ink-glow), 0 0 6px var(--ink-glow);
    transition: color 0.4s;
}

h1 {
    font-size: clamp(2.5rem, 6.2vw, 4.75rem);
    font-weight: 300;
    letter-spacing: -0.02em;
    line-height: 1.08;
    text-wrap: balance;
}

p {
    max-width: 32em;
    margin: 1.5rem auto 0;
    font-size: clamp(1.0625rem, 1.6vw, 1.25rem);
    line-height: 1.55;
}

.headline :deep(.access) {
    --size: 68px;
}

.showcase {
    --reveal-delay: 0.3s;
    position: relative;
    width: min(270px, 72vw);
    margin: 0 auto;
}

/* Covers the phone's screen, inside its 8px frame. */
.screen-area {
    position: absolute;
    inset: 8px;
}

/* Sits exactly where the app's own screenshots have their sticky note. */
.note {
    position: absolute;
    top: 6.96%;
    left: 52.2%;
    width: 44.5%;
    aspect-ratio: 481 / 466;
    padding: 9% 0.5rem 0;
    background: linear-gradient(#f8f7b6 16%, #fdfbb5 16%, #fcf9a2);
    box-shadow: 1px 3px 8px rgba(0, 10, 28, 0.4);
    color: #1b1a10;
    cursor: grab;
    font-family: "Patrick Hand", "Selawik", sans-serif;
    font-size: clamp(0.9375rem, 1.9vh, 1.125rem);
    line-height: 1.25;
    touch-action: none;
    user-select: none;
}

.note:active {
    cursor: grabbing;
}

@media (min-width: 960px) {
    .hero {
        grid-template-columns: 1.35fr 1fr;
        align-items: center;
        gap: 3rem;
        min-height: calc(100vh - var(--vp-nav-height) - 48px);
        padding-block: 2rem;
    }

    .headline {
        text-align: left;
    }

    p {
        margin-inline: 0;
    }

    .headline :deep(.access) {
        justify-content: flex-start;
    }

    /* Sized by height, so the whole phone fits above the taskbar. */
    .showcase {
        width: clamp(240px, 36vh, 330px);
    }
}
</style>
