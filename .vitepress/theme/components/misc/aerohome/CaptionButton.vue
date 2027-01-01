<template>
    <button type="button" :class="['caption-button', kind]">
        <span v-if="kind !== 'maximize'" class="hot" />
    </button>
</template>

<script setup lang="ts">
defineProps<{ kind: 'minimize' | 'maximize' | 'close' }>()
</script>

<style scoped>
/* The art holds four states from top to bottom: normal, hot, pressed, disabled. */
.caption-button {
    --state: 0;
    position: relative;
    width: 29px;
    height: 20px;
    background: var(--art) 0 calc(var(--state) * -20px) / 100% 80px no-repeat;
}

.caption-button:disabled {
    --state: 3;
    cursor: default;
}

/* As in Windows 7, a button lights up with a soft glow around it, and goes out more slowly. */
.hot {
    position: absolute;
    inset: 0;
    border-radius: 0 0 5px 5px;
    background: var(--art) 0 -20px / 100% 80px no-repeat;
    box-shadow: 0 0 10px 2px var(--halo);
    opacity: 0;
    transition: opacity 0.4s;
}

.caption-button:hover .hot,
.caption-button:focus-visible .hot {
    opacity: 1;
    transition-duration: 0.2s;
}

.caption-button:active .hot {
    background-position-y: -40px;
}

.caption-button::before {
    content: "";
    position: absolute;
    z-index: 1;
    top: 4px;
    left: calc(50% - 6.25px);
    width: 12.5px;
    height: 11px;
    background: var(--glyph) 0 calc(var(--state) * -11px) / 12.5px 44px no-repeat;
}

.minimize {
    --art: url("./assets/caption-min.webp");
    --glyph: url("./assets/glyph-min.webp");
    --halo: rgba(90, 200, 255, 0.85);
}

.maximize {
    --art: url("./assets/caption-max.webp");
    --glyph: url("./assets/glyph-max.webp");
}

.close {
    --art: url("./assets/caption-close.webp");
    --glyph: url("./assets/glyph-close.webp");
    --halo: rgba(255, 90, 50, 0.85);
    width: 49px;
}

/* Larger touch areas than the small classic buttons. */
.minimize::after,
.close::after {
    content: "";
    position: absolute;
    inset: -6px 0 -14px -12px;
}

.close::after {
    inset: -6px -6px -14px 0;
}
</style>
