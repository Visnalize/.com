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
                            The apps you use most wait at the top of the Start menu, and search finds the rest.
                            Pin your favorites to the taskbar, and open a jump list to go straight to an app's shortcuts.
                        </p>
                        <p>
                            It is made for touch: swipe up for Start, swipe down for notifications, double tap to lock.
                            You choose what each swipe does.
                        </p>
                        <button type="button" class="try" data-opens-start @click="isStartOpen = true">
                            Try the Start menu on this page
                        </button>
                    </WindowText>
                </AeroWindow>
            </div>
        </PinnedTrack>
    </IndexSection>
</template>

<script setup lang="ts">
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
    padding: 0.5rem 1.1rem;
    border: 1px solid #3c7fb1;
    border-radius: 3px;
    background: linear-gradient(#eaf6fd 48%, #bee6fd 50%, #a7d9f5);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.8);
    color: #10243a;
}

.try:hover {
    background: linear-gradient(#f3fbff 48%, #cdeeff 50%, #b8e4fb);
}

.try:active {
    background: linear-gradient(#d5edfa 48%, #98d1ef 50%, #7fc0e4);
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
