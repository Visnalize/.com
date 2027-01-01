<template>
    <IndexSection id="explorer">
        <PinnedTrack on="all">
            <DeviceReveal class="device">
                <SceneExplorer />
            </DeviceReveal>
            <AeroWindow id="explorer" class="window">
                <WindowText>
                    <template #title>A real file manager, free and built in</template>
                    <p>Hold a photo and drag it to another folder, or to a second window next to it.</p>
                    <p>Made a mistake? Undo it, or restore deleted files for 30 days.</p>
                    <p class="small">Restoring needs Android 11 or later.</p>
                </WindowText>
            </AeroWindow>
        </PinnedTrack>
    </IndexSection>
</template>

<script setup lang="ts">
import AeroWindow from '../AeroWindow.vue';
import DeviceReveal from '../DeviceReveal.vue';
import PinnedTrack from '../PinnedTrack.vue';
import WindowText from '../WindowText.vue';
import IndexSection from './IndexSection.vue';
import SceneExplorer from './SceneExplorer.vue';
</script>

<style scoped>
.window {
    width: min(560px, 94%);
    margin: -1.5rem auto 0;
}

.small {
    color: var(--window-text-2);
    font-size: 0.875rem;
}

@media (min-width: 960px) {
    .device {
        width: 80%;
    }

    .window {
        margin: -14rem 0 0 auto;
    }
}
</style>
