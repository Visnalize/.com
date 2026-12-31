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
        <div class="showcase">
            <PhoneFrame :src="theme.phone" :alt="`Aero Home on a phone, with the ${theme.name} theme`" eager />
            <Motion class="note" drag :drag-constraints="hero" :drag-momentum="false" :drag-elastic="0">
                This page is a desktop too.<br>
                Drag this note, then press Start.
            </Motion>
        </div>
    </section>
</template>

<script setup lang="ts">
import AccessLinks from '@components/global/AccessLinks.vue';
import { useHeadlineVariants } from '@composables/useMotion';
import { Motion } from 'motion-v';
import { ref } from 'vue';
import { useDesktop } from '../desktop';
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
    position: relative;
    width: min(270px, 72vw);
    margin: 0 auto;
}

.note {
    position: absolute;
    right: -3.5rem;
    bottom: 22%;
    width: 200px;
    min-height: 150px;
    padding: 2rem 0.9rem 1rem;
    background: linear-gradient(#f8f7b6 1.4rem, #fdfdc8 1.4rem, #f6f3a0);
    box-shadow: 2px 4px 12px rgba(0, 10, 28, 0.45);
    color: #2b2a14;
    cursor: grab;
    font-size: 1.0625rem;
    line-height: 1.4;
    touch-action: none;
    user-select: none;
}

.note:active {
    cursor: grabbing;
}

@media (max-width: 480px) {
    .note {
        right: -2.25rem;
        width: 165px;
        min-height: 130px;
        font-size: 0.9375rem;
    }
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
