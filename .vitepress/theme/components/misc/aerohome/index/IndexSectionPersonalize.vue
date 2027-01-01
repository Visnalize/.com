<template>
    <IndexSection id="personalize">
        <AeroWindow id="personalize">
            <div class="layout">
                <WindowText>
                    <template #title>Change the look of this page</template>
                    <p>These are the app's own themes and glass colors. Pick one and watch the desktop behind this window.</p>

                    <h3 id="themes-label">Themes</h3>
                    <div class="themes" role="group" aria-labelledby="themes-label">
                        <button v-for="option in themes" :key="option.id" type="button" class="tile"
                            :aria-pressed="option.id === theme.id" @click="pickTheme(option)">
                            <span class="picture">
                                <img :class="{ 'is-whole': option.isWholePicture }" :src="option.thumb" alt="" width="240" height="150" loading="lazy" />
                                <span class="chip" :style="{ background: option.glass }" />
                            </span>
                            {{ option.name }}
                        </button>
                    </div>

                    <h3 id="colors-label">Glass color: {{ colorName }}</h3>
                    <div class="colors" role="group" aria-labelledby="colors-label">
                        <button v-for="color in glassColors" :key="color.name" type="button" class="color"
                            :style="{ '--color': color.value }" :aria-label="color.name" :title="color.name"
                            :aria-pressed="color.value === glass" @click="glass = color.value" />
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
import PhoneFrame from '../PhoneFrame.vue';
import WindowText from '../WindowText.vue';
import IndexSection from './IndexSection.vue';

const { theme, glass, pickTheme } = useDesktop()
const colorName = computed(() => glassColors.find((color) => color.value === glass.value)?.name ?? theme.value.name)
</script>

<style scoped>
h3 {
    margin: 1.75rem 0 0.6rem;
    color: var(--heading);
}

.themes {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
}

.tile {
    padding: 0.6rem 0.6rem 0.4rem;
    border: 1px solid transparent;
    border-radius: 3px;
    font-size: 0.9375rem;
}

.tile:hover,
.tile[aria-pressed="true"] {
    border-color: var(--select-border);
    background: var(--select);
}

.picture {
    position: relative;
    display: block;
    margin-bottom: 0.4rem;
}

.picture img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    border: 1px solid rgba(8, 20, 36, 0.6);
    object-fit: cover;
}

.picture img.is-whole {
    background: #000 padding-box;
    object-fit: contain;
}

.chip {
    position: absolute;
    bottom: -4px;
    left: -4px;
    width: 34%;
    aspect-ratio: 1;
    border: 1px solid rgba(8, 20, 36, 0.7);
    border-radius: 4px;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.7);
    opacity: 0.88;
}

.colors {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 44px));
    gap: 0.4rem;
}

.color {
    aspect-ratio: 1;
    border: 1px solid var(--field-line);
    border-radius: 4px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.65), rgba(255, 255, 255, 0) 55%), var(--color);
}

.color:hover {
    border-color: var(--heading);
}

.color[aria-pressed="true"] {
    box-shadow: 0 0 0 2px var(--window), 0 0 0 4px var(--heading);
}

.tile:focus-visible,
.color:focus-visible {
    outline: 2px solid var(--heading);
    outline-offset: 2px;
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

@media (min-width: 640px) {
    .themes {
        grid-template-columns: repeat(4, 1fr);
    }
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
