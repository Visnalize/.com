<template>
    <div ref="track" :class="['pinned-track', `on-${on}`]">
        <div ref="pin" class="pin" :style="{ '--pin-height': height ? `${height}px` : undefined }">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
import { useElementSize, useEventListener, usePreferredReducedMotion } from '@vueuse/core';
import { computed, inject, onMounted, provide, ref, watch } from 'vue';
import { PINNED_SCROLL } from './sceneProgress';

/** Holds its content in place for a while, so the scroll can play the scenes inside. */
defineProps<{ on: 'all' | 'wide' | 'narrow' }>()

const track = ref<HTMLElement | null>(null)
const pin = ref<HTMLElement | null>(null)
const { height } = useElementSize(pin)
const motion = usePreferredReducedMotion()
const parent = inject(PINNED_SCROLL, undefined)

// Complete pictures for the server and for reduced motion.
const ownProgress = ref(1)
const isPinning = ref(false)

const update = () => {
    if (!track.value || !pin.value) return
    const room = track.value.offsetHeight - pin.value.offsetHeight
    isPinning.value = room > 1
    if (motion.value === 'reduce') {
        ownProgress.value = 1
        return
    }
    // Starts a little before the pin. Without room to pin, it plays on the way in.
    const lead = window.innerHeight * (isPinning.value ? 0.1 : 0.5)
    const scrolled = parseFloat(getComputedStyle(pin.value).top) - track.value.getBoundingClientRect().top
    ownProgress.value = Math.min(1, Math.max(0, (scrolled + lead) / (room + lead)))
}

useEventListener('scroll', update, { passive: true })
useEventListener('resize', update, { passive: true })
watch([height, motion], update, { flush: 'post' })
onMounted(update)

provide(PINNED_SCROLL, {
    isPinning,
    progress: computed(() => parent?.isPinning.value ? parent.progress.value : ownProgress.value),
})
</script>

<style scoped>
.pinned-track {
    --room: 0px;
}

.pinned-track::after {
    content: "";
    display: block;
    height: var(--room);
}

/* Centered between the navbar and the taskbar. */
.pin {
    position: sticky;
    top: calc(var(--vp-nav-height) + (100vh - var(--vp-nav-height) - 52px - var(--pin-height, 600px)) / 2);
}

/* Not on very short screens, where a pinned phone would stay cut off. */
@media (min-height: 560px) and (prefers-reduced-motion: no-preference) {
    .on-all {
        --room: 110vh;
    }

    @media (max-width: 959px) {
        .on-narrow {
            --room: 110vh;
        }
    }

    @media (min-width: 960px) {
        .on-wide {
            --room: 110vh;
        }
    }
}
</style>
