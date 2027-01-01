<template>
    <IndexSection id="programs">
        <PinnedTrack on="wide">
            <div class="programs-section">
                <AeroWindow id="programs" class="window">
                    <WindowText>
                        <template #title>The programs came along too</template>
                        <p>Rebuilt for touch screens. Each one downloads the first time you open it, so the launcher stays small.</p>
                        <ul>
                            <li v-for="program in programs" :key="program.name">
                                <img :src="program.icon" alt="" width="44" height="44" loading="lazy" />
                                <div>
                                    <h3>{{ program.name }}</h3>
                                    <p>{{ program.text }}</p>
                                </div>
                            </li>
                        </ul>
                        <p class="small">These programs are part of Aero Home Ultimate.</p>
                    </WindowText>
                </AeroWindow>
                <PinnedTrack on="narrow">
                    <div class="phones">
                        <DeviceReveal>
                            <ScenePaint />
                        </DeviceReveal>
                        <DeviceReveal>
                            <SceneCalculator />
                        </DeviceReveal>
                    </div>
                </PinnedTrack>
            </div>
        </PinnedTrack>
    </IndexSection>
</template>

<script setup lang="ts">
import AeroWindow from '../AeroWindow.vue';
import DeviceReveal from '../DeviceReveal.vue';
import PinnedTrack from '../PinnedTrack.vue';
import { programs } from '../programs';
import WindowText from '../WindowText.vue';
import IndexSection from './IndexSection.vue';
import SceneCalculator from './SceneCalculator.vue';
import ScenePaint from './ScenePaint.vue';
</script>

<style scoped>
.programs-section {
    display: grid;
    gap: 2.5rem;
}

ul {
    display: grid;
    gap: 1.1rem;
    margin: 1.5rem 0;
}

li {
    display: flex;
    align-items: center;
    gap: 1rem;
}

li img {
    flex-shrink: 0;
}

h3 {
    font-weight: 600;
    line-height: 1.4;
}

li p {
    color: var(--window-text-2);
    font-size: 0.9375rem;
    line-height: 1.45;
}

.small {
    color: var(--window-text-2);
    font-size: 0.875rem;
}

.phones {
    display: flex;
    align-items: flex-start;
    justify-content: center;
}

.phones > * {
    width: min(250px, 48%);
}

.phones > :last-child {
    --reveal-delay: 0.12s;
    margin: 4rem 0 0 -1.5rem;
}

@media (min-width: 960px) {
    .programs-section {
        grid-template-columns: 1fr 1fr;
        align-items: center;
    }
}
</style>
