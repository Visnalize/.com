<template>
    <div class="aero-frame">
        <header class="title-bar">
            <img :src="icon" alt="" width="18" height="18" />
            <span class="title">{{ title }}</span>
            <div class="buttons">
                <slot name="buttons" />
            </div>
        </header>
        <div class="client">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    title: string
    icon: string
}>()
</script>

<style scoped>
.aero-frame {
    position: relative;
    padding: 0 7px 7px;
    border: 1px solid rgba(8, 20, 36, 0.75);
    border-radius: 8px;
    background:
        url("./assets/glass-streaks.webp") top left / max(100%, 802px) auto no-repeat,
        var(--frame-tint, color-mix(in srgb, var(--glass) 48%, transparent));
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.55), 0 12px 40px rgba(0, 10, 28, 0.5);
    -webkit-backdrop-filter: blur(12px) saturate(1.3);
    backdrop-filter: blur(12px) saturate(1.3);
    transition: background-color 0.4s;
}

/* Crystal glass is mostly clear white, with a hint of the chosen color. */
.theme-crystal .aero-frame {
    --frame-tint: color-mix(in srgb, color-mix(in srgb, var(--glass) 35%, #fff) 55%, transparent);
}

.title-bar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    height: 34px;
    padding-left: 0.25rem;
}

/* The glow is one soft patch of light behind the text. */
.title {
    position: relative;
    z-index: 0;
    color: #000;
    font-size: 0.875rem;
    line-height: 1.2;
    white-space: nowrap;
}

.title::before {
    content: "";
    position: absolute;
    inset: -1px -6px;
    z-index: -1;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.75);
    filter: blur(6px);
}

.buttons {
    display: flex;
    align-self: flex-start;
    margin-left: auto;
}

.client {
    overflow: hidden;
    border: 1px solid rgba(8, 20, 36, 0.6);
    border-radius: 2px;
    background: var(--window);
    color: var(--window-text);
    transition: background-color 0.4s, color 0.4s;
}
</style>
