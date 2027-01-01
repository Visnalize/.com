<template>
    <div class="home-page">
        <MotionConfig reduced-motion="user">
            <HomeHero ref="hero" />
            <HomeSectionWin7Simu />
            <HomeSectionBrick1100 />
            <HomeSectionBrickPals />
            <HomeSectionAeroHome />
            <HomeSectionTestimonials />
            <HomeSectionNews />
            <HomeSectionChannel />
            <HomeSectionContact />
        </MotionConfig>
    </div>
</template>

<script setup lang="ts">
import { useNavbarVisibility } from '@/.vitepress/theme/composables/useNavbar';
import { dismissToast, toastSitenews } from '@composables/useToast';
import { MotionConfig, useInView } from 'motion-v';
import { onMounted, onUnmounted, ref, toRef, useTemplateRef } from 'vue';
import HomeHero from './HomeHero.vue';
import HomeSectionAeroHome from './HomeSectionAeroHome.vue';
import HomeSectionBrick1100 from './HomeSectionBrick1100.vue';
import HomeSectionBrickPals from './HomeSectionBrickPals.vue';
import HomeSectionChannel from './HomeSectionChannel.vue';
import HomeSectionContact from './HomeSectionContact.vue';
import HomeSectionNews from './HomeSectionNews.vue';
import HomeSectionTestimonials from './HomeSectionTestimonials.vue';
import HomeSectionWin7Simu from './HomeSectionWin7Simu.vue';

const toastId = ref<string | number>(null);
const hero = useTemplateRef('hero');

onMounted(async () => {
    const heroInView = useInView(toRef(hero.value.hero))
    useNavbarVisibility([heroInView]);
    toastId.value = await toastSitenews()
})

onUnmounted(() => {
    dismissToast(toastId.value)
})
</script>

<style scoped></style>
