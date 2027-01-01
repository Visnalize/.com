<template>
    <IndexSection id="personalize">
        <AeroWindow id="personalize">
            <div class="layout">
                <WindowText>
                    <template #title>Change the look of this page</template>
                    <p>These are the app's own themes and glass colors. Pick one and watch the desktop behind this window.</p>

                    <div class="gallery" role="group" aria-labelledby="themes-label">
                        <h3 id="themes-label"><span>Themes ({{ themes.length }})</span></h3>
                        <div class="tiles">
                            <button v-for="option in themes" :key="option.id" type="button" class="theme list-item"
                                :aria-pressed="option.id === theme.id" @click="pickTheme(option)">
                                <span class="picture">
                                    <img :src="option.thumb" alt="" width="80" height="50" loading="lazy" />
                                    <GlassSwatch :color="option.glass" :theme-id="option.id" />
                                </span>
                                {{ option.name }}
                            </button>
                        </div>
                    </div>

                    <div class="gallery" role="group" aria-labelledby="colors-label">
                        <h3 id="colors-label"><span>Window color</span></h3>
                        <div class="tiles">
                            <button v-for="color in glassColors" :key="color.name" type="button" class="color list-item"
                                :aria-label="color.name" :title="color.name" :aria-pressed="color.value === glass"
                                @click="glass = color.value">
                                <GlassSwatch :color="color.value" />
                            </button>
                        </div>
                        <p class="current">Current color: {{ colorName }}</p>
                    </div>

                    <p class="small">
                        The Aero theme, the Sky and Twilight colors and your own photo as wallpaper are free.
                        The rest come with Ultimate.
                    </p>
                </WindowText>
                <div class="preview">
                    <PhoneFrame :src="theme.phone" :alt="`The ${theme.name} theme on a phone`" />
                </div>
            </div>
        </AeroWindow>
    </IndexSection>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import AeroWindow from '../AeroWindow.vue';
import { glassColors, themes, useDesktop } from '../desktop';
import GlassSwatch from '../GlassSwatch.vue';
import PhoneFrame from '../PhoneFrame.vue';
import WindowText from '../WindowText.vue';
import IndexSection from './IndexSection.vue';

const { theme, glass, pickTheme } = useDesktop()
const colorName = computed(() => glassColors.find((color) => color.value === glass.value)?.name)
</script>

<style scoped>
/* Sizes and colors follow the app's Personalization page. */
.gallery {
    margin-top: 1.25rem;
    padding: 9px;
    border: 1px solid #828790;
    font-size: 0.9375rem;
}

h3 {
    display: flex;
    align-items: center;
    gap: 6px;
    padding-bottom: 4px;
    color: var(--heading);
}

h3::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--window-line);
}

.tiles {
    display: flex;
    flex-wrap: wrap;
}

.theme {
    width: 104px;
    margin: 2px;
    padding: 4px 4px 5px;
    font-size: inherit;
    line-height: 1.2;
}

.picture {
    position: relative;
    display: block;
    width: 94px;
    height: 62px;
    margin: 0 auto 4px;
}

.picture img {
    position: absolute;
    top: 0;
    right: 0;
    width: 80px;
    height: 50px;
    border: 1px solid rgba(0, 0, 0, 0.33);
}

.picture .glass-swatch {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 40px;
    height: 36px;
}

.color {
    margin: 2px;
    padding: 4px;
}

.color .glass-swatch {
    width: 52px;
    height: 46px;
}

.current {
    padding: 4px 4px 0;
}

.small {
    margin-top: 1.5rem;
    color: var(--window-text-2);
    font-size: 0.875rem;
}

/* On small screens the page itself is the preview. */
.preview {
    display: none;
}

@media (min-width: 960px) {
    .layout {
        display: grid;
        grid-template-columns: 1fr 340px;
    }

    .preview {
        display: grid;
        place-items: center;
        padding: 2rem;
        border-left: 1px solid var(--window-line);
        background: var(--window-foot);
    }

    .preview > * {
        width: 100%;
    }
}
</style>
