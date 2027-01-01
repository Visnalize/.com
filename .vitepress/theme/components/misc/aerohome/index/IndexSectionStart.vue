<template>
    <IndexSection id="start">
        <PinnedTrack on="wide">
            <div class="start-section">
                <DeviceReveal class="phone">
                    <PinnedTrack on="narrow">
                        <SceneStartMenu />
                    </PinnedTrack>
                </DeviceReveal>
                <AeroWindow id="start" class="window">
                    <WindowText>
                        <template #title>Type two letters, open any app</template>
                        <p>
                            The apps you use most are at the top, and search finds the rest.
                            Swipe up anywhere on the desktop to open it.
                        </p>
                        <AeroButton class="try" data-opens-start @click="isStartOpen = true">
                            Try the Start menu on this page
                        </AeroButton>
                    </WindowText>
                </AeroWindow>
            </div>
        </PinnedTrack>
    </IndexSection>
</template>

<script setup lang="ts">
import AeroButton from '../AeroButton.vue';
import AeroWindow from '../AeroWindow.vue';
import { useDesktop } from '../desktop';
import DeviceReveal from '../DeviceReveal.vue';
import PinnedTrack from '../PinnedTrack.vue';
import WindowText from '../WindowText.vue';
import IndexSection from './IndexSection.vue';
import SceneStartMenu from './SceneStartMenu.vue';

const { isStartOpen } = useDesktop()
</script>

<style scoped>
.start-section {
    display: grid;
    justify-items: center;
}

.phone {
    width: min(270px, 72vw);
}

.window {
    max-width: 480px;
    margin-top: -1rem;
}

.try {
    margin-top: 1.5rem;
}

@media (min-width: 960px) {
    .start-section {
        grid-template-columns: auto auto;
        align-items: center;
        justify-content: center;
    }

    .phone {
        width: 300px;
    }

    .window {
        margin: 0 0 0 -2rem;
    }
}
</style>
