<template>
    <section id="aerohome" class="home-section">
        <div class="demo-wrapper">
            <HomeIntroSection app="aerohome" title="Aero Home">
                A classic glass desktop for your Android home screen, with a Start menu, a taskbar and windows you can move.
            </HomeIntroSection>
            <div ref="demo" class="phone-demo">
                <Motion :initial="{ opacity: 0, x: -50, scale: 1.1 }"
                    :animate="isShown ? { opacity: 1, x: 0, scale: 1 } : undefined" :transition="{ duration: 0.6 }">
                    <PhoneFrame :src="theme.phone" :alt="`Aero Home on a phone, with the ${theme.name} theme`" />
                </Motion>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { useIntervalFn, usePreferredReducedMotion } from '@vueuse/core';
import { Motion, useInView } from 'motion-v';
import { ref, shallowRef, watch } from 'vue';
import { loadImage, themes } from '../aerohome/desktop';
import PhoneFrame from '../aerohome/PhoneFrame.vue';
import HomeIntroSection from './HomeIntroSection.vue';

const demo = ref<HTMLElement | null>(null)
const isShown = useInView(demo, { amount: 0.4, once: true })
const isInView = useInView(demo)
const motion = usePreferredReducedMotion()
const theme = shallowRef(themes[0])

const showNextTheme = async () => {
    const next = themes[(themes.indexOf(theme.value) + 1) % themes.length]
    await loadImage(next.phone)
    theme.value = next
}

const { pause, resume } = useIntervalFn(showNextTheme, 3000, { immediate: false })
watch([isInView, motion], () => isInView.value && motion.value !== 'reduce' ? resume() : pause())
</script>

<style scoped>
.home-section {
    margin-bottom: 5rem;
    padding: 2rem 0;
    /* Keeps the section clear of the navbar when the hero button scrolls to it. */
    scroll-margin-top: calc(var(--vp-nav-height) + 2rem);
}

.demo-wrapper {
    display: flex;
    flex-direction: column-reverse;
    align-items: center;
    justify-content: center;
}

.phone-demo {
    width: 220px;
}

@media (min-width: 960px) {
    .home-section {
        margin-bottom: 10rem;
        padding: 5rem 0;
    }

    .demo-wrapper {
        flex-direction: row-reverse;
        gap: 4rem;
    }

    .phone-demo {
        width: 280px;
    }
}
</style>
