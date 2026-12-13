<template>
    <div class="top-aside">
        <SponsorAd v-if="enableAds && mounted && asideVisible" :format="outline ? 'rectangle' : ['rectangle', 'vertical']" :key="route.path" />
    </div>
</template>

<script setup lang="ts">
import { useMediaQuery, useMounted } from '@vueuse/core';
import { useData, useRoute } from 'vitepress';
import { computed } from 'vue';
import SponsorAd from '../components/global/SponsorAd.vue';
import useCustomData from '../composables/useCustomData';

const { frontmatter } = useData()
const { enableAds } = useCustomData()
const route = useRoute()
// Matches VitePress, which hides the aside below this width. useMediaQuery
// reads the real width during hydration, so wait for mount to match the SSR HTML.
const mounted = useMounted()
const asideVisible = useMediaQuery('(min-width: 1280px)')
const outline = computed(() => frontmatter.value.outline ?? true);
</script>

<style scoped></style>
