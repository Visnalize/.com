<template>
    <IndexSection id="ultimate">
        <AeroWindow id="ultimate" class="window">
            <WindowText>
                <template #title>Free to use, with more in Ultimate</template>
                <p>The free desktop is complete and has no ads. Ultimate adds the programs and every look.</p>
                <div class="editions">
                    <section class="edition">
                        <h3>Free</h3>
                        <p class="price">$0 <small>with no ads and no account</small></p>
                        <ul>
                            <li v-for="item in freeItems" :key="item">{{ item }}</li>
                        </ul>
                    </section>
                    <section class="edition is-ultimate">
                        <div class="edition-head">
                            <h3><img :src="starIcon" alt="" width="24" height="24" loading="lazy" />Ultimate</h3>
                            <fieldset class="plans">
                                <legend class="visually-hidden">How to pay for Ultimate</legend>
                                <label v-for="option in plans" :key="option.name">
                                    <input v-model="plan" type="radio" name="ultimate-plan" :value="option" />
                                    {{ option.name }}
                                </label>
                            </fieldset>
                        </div>
                        <p class="price" aria-live="polite">{{ plan.price }} <small>{{ plan.note }}</small></p>
                        <ul>
                            <li>Everything in Free</li>
                            <li>
                                Calculator, Notepad, Paint, Sticky Notes and Easy Transfer
                                <span class="samples">
                                    <img v-for="program in programs" :key="program.name" :src="program.icon" alt="" width="32"
                                        height="32" loading="lazy" />
                                </span>
                            </li>
                            <li>
                                All themes and wallpapers
                                <span class="samples">
                                    <img v-for="theme in themes" :key="theme.id" class="thumb" :src="theme.thumb" alt="" width="48"
                                        height="30" loading="lazy" />
                                </span>
                            </li>
                            <li>
                                All {{ glassColors.length }} glass colors
                                <span class="samples colors">
                                    <GlassSwatch v-for="color in glassColors" :key="color.name" :color="color.value" />
                                </span>
                            </li>
                            <li>Your own themes, icons and Start button</li>
                        </ul>
                    </section>
                </div>
                <p class="small">Prices are for the US. The app shows yours.</p>
            </WindowText>
        </AeroWindow>
    </IndexSection>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import AeroWindow from '../AeroWindow.vue';
import starIcon from '../assets/icon-star.webp';
import { glassColors, themes } from '../desktop';
import GlassSwatch from '../GlassSwatch.vue';
import { programs } from '../programs';
import WindowText from '../WindowText.vue';
import IndexSection from './IndexSection.vue';

const plans = [
    { name: 'Yearly', price: '$4.99', note: 'per year, cancel anytime' },
    { name: 'Lifetime', price: '$12.99', note: 'pay once, keep it forever' },
]
const plan = ref(plans[0])

const freeItems = [
    'Start menu, taskbar, widgets and gestures',
    'File Explorer',
    'Aero icon pack',
    'Aero theme with 3 wallpapers',
    '2 glass colors',
]
</script>

<style scoped>
.window {
    width: 100%;
    max-width: 920px;
    margin: 0 auto;
}

.editions {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
    margin-top: 1.5rem;
}

.edition {
    padding: 1.25rem;
    border: 1px solid var(--window-line);
    border-radius: 3px;
    line-height: 1.4;
}

.is-ultimate {
    background: var(--window-foot);
}

h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 24px;
    color: var(--heading);
    font-size: 1.25rem;
}

.edition-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1rem;
}

.plans {
    display: flex;
    gap: 1.25rem;
    border: 0;
    font-size: 1rem;
}

.plans label {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    line-height: 24px;
    cursor: pointer;
}

/* The art holds normal, hot, pressed and disabled from top to bottom, then the same four when chosen. */
.plans input {
    --state: 0;
    --chosen: 0;
    width: 18px;
    height: 18px;
    margin: 0;
    appearance: none;
    background: url("../assets/radio.webp") 0 calc((var(--chosen) + var(--state)) * -18px) / 18px 144px no-repeat;
    cursor: pointer;
}

.plans input:checked {
    --chosen: 4;
}

.plans label:hover input {
    --state: 1;
}

.plans label:active input {
    --state: 2;
}

.plans input:focus-visible {
    outline: 1px dotted currentcolor;
    outline-offset: 2px;
}

.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
}

.price {
    margin-top: 0.25rem;
    font-size: 2rem;
    font-weight: 300;
    line-height: 1.2;
}

.price small {
    display: block;
    color: var(--window-text-2);
    font-size: 0.9375rem;
    font-weight: 400;
}

ul {
    display: grid;
    gap: 0.75rem;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid var(--window-line);
}

li {
    position: relative;
    padding-left: 1.75rem;
}

/* A check mark. */
li::before {
    content: "";
    position: absolute;
    top: 0.2em;
    left: 0.35rem;
    width: 0.4em;
    height: 0.75em;
    border: solid #3c9a2e;
    border-width: 0 2.5px 2.5px 0;
    transform: rotate(42deg);
}

.samples {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.5rem;
}

.thumb {
    border: 1px solid rgba(0, 0, 0, 0.33);
}

.colors {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 24px));
    gap: 4px;
}

.colors .glass-swatch {
    height: 20px;
    border-radius: 3px;
}

.small {
    margin-top: 1rem;
    color: var(--window-text-2);
    font-size: 0.875rem;
}

/* No room next to the name, so the choice goes below it. */
@media (max-width: 479px) {
    .plans {
        margin: 0.25rem 0;
    }
}

@media (min-width: 768px) {
    .editions {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
    }

    .edition {
        padding: 1.5rem;
    }
}
</style>
