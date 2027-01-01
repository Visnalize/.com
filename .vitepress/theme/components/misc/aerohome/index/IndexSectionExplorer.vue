<template>
    <IndexSection id="explorer" class="explorer-section">
        <div class="tablet">
            <img :src="tabletExplorer" alt="Two File Explorer windows side by side on a tablet, with a photo dragged from one to the other"
                width="1600" height="1000" loading="lazy" />
        </div>
        <AeroWindow id="explorer" class="window">
            <WindowText>
                <template #title>A real file manager, free and built in</template>
                <p>
                    Hold a photo and drag it to another folder, another window or the Recycle Bin.
                    Changed your mind? Undo the move, or restore a deleted file for 30 days.
                </p>
                <p>
                    Keep up to five windows open, snap two side by side on a tablet, and save files
                    from other apps to the folder you choose.
                </p>
                <p class="small">The Recycle Bin needs Android 11 or later.</p>
            </WindowText>
        </AeroWindow>
    </IndexSection>
</template>

<script setup lang="ts">
import AeroWindow from '../AeroWindow.vue';
import tabletExplorer from '../assets/tablet-explorer.webp';
import WindowText from '../WindowText.vue';
import IndexSection from './IndexSection.vue';
</script>

<style scoped>
.tablet {
    padding: clamp(6px, 1.2vw, 14px);
    border-radius: clamp(12px, 2vw, 24px);
    background: #10151b;
    box-shadow: 0 0 0 1px #46525e, 0 30px 60px -12px rgba(0, 12, 32, 0.6);
}

.tablet img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: clamp(6px, 1vw, 12px);
}

.window {
    width: min(560px, 94%);
    margin: -1.5rem auto 0;
}

.small {
    color: var(--window-text-2);
    font-size: 0.875rem;
}

@media (min-width: 960px) {
    .tablet {
        width: 80%;
    }

    .window {
        margin: -14rem 0 0 auto;
    }
}
</style>
