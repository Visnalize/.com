<template>
    <IndexSection id="install">
        <AeroWindow id="install" class="window">
            <div class="installer">
                <InstallerArt />
                <div class="start">
                    <img :src="orb" alt="" width="148" height="148" loading="lazy" />
                    <h2>Aero Home</h2>
                    <a class="install" :href="PLAY_LINK" target="_blank">
                        <span><u>I</u>nstall now</span>
                        <span class="arrow" />
                    </a>
                    <p>Free on Google Play, for Android 8 or later</p>
                </div>
                <div class="links">
                    <button type="button" @click="notes?.open()">{{ NOTES_TITLE }}</button>
                    <a :href="AeroHome.Terms.link">{{ AeroHome.Terms.text }}</a>
                    <a :href="AeroHome.Privacy.link">{{ AeroHome.Privacy.text }}</a>
                    <small>Aero Home is an independent app. It is not made by, endorsed by or connected with Microsoft.</small>
                </div>
            </div>
        </AeroWindow>
        <AeroDialog ref="notes" :title="NOTES_TITLE" icon="/assets/logo-aerohome.png">
            <ul>
                <li>Set Aero Home as your home app when it asks. Your apps, widgets and notifications are there from the start.</li>
                <li>There is no account, no ads and no tracking. Your files and notes stay on your device.</li>
                <li>You can go back to your old home screen at any time. In the Start menu, tap the arrow next to Lock, then "Switch home app".</li>
            </ul>
        </AeroDialog>
    </IndexSection>
</template>

<script setup lang="ts">
import { AeroHome } from '@/.vitepress/config/sitelinks';
import { ref } from 'vue';
import AeroDialog from '../AeroDialog.vue';
import AeroWindow from '../AeroWindow.vue';
import orb from '../assets/orb-normal.webp';
import InstallerArt from '../InstallerArt.vue';
import IndexSection from './IndexSection.vue';

const PLAY_LINK = 'https://play.google.com/store/apps/details?id=com.visnalize.aerohome'
const NOTES_TITLE = 'What to know before installing'

const notes = ref<InstanceType<typeof AeroDialog> | null>(null)
</script>

<style scoped>
.window {
    width: 100%;
    max-width: 920px;
    margin: 0 auto;
}

/* Modelled on the classic installer: deep blue, with light coming from the bottom right. */
.installer {
    --glow: #e4fbff;
    --glow-size: 34% 40%;
    --light: #18b4f5;
    --middle: #0a55c8;
    --deep: #042c6e;

    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
    justify-content: space-between;
    min-height: 600px;
    padding: 2.5rem 1.5rem 1.5rem;
    background:
        radial-gradient(ellipse var(--glow-size) at 100% 100%, var(--glow), transparent),
        radial-gradient(ellipse 80% 62% at 92% 104%, var(--light), transparent),
        linear-gradient(165deg, var(--deep), var(--middle) 60%);
    color: #fff;
    text-shadow: 0 1px 4px rgba(0, 20, 60, 0.6);
}

.theme-noir .installer,
.dark .desktop:not(.is-ready) .installer {
    --glow: #b9c6d2;
    --light: #56697b;
    --middle: #262d36;
    --deep: #0e1115;
}

.start {
    position: relative;
    text-align: center;
}

.start img {
    margin: 0 auto;
}

h2 {
    font-size: clamp(2.5rem, 7vw, 3.75rem);
    font-weight: 300;
    letter-spacing: -0.02em;
    line-height: 1.1;
}

/* Shape, color and arrow follow the classic installer's button. */
.install {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 18px;
    width: 250px;
    height: 54px;
    margin-top: 1.75rem;
    padding-right: 27px;
    border: 1px solid #c89a93;
    font-size: 1.375rem;
}

.install:focus-visible {
    outline: 1px dotted #fff;
    outline-offset: -5px;
}

.install u {
    text-underline-offset: 3px;
}

/* The art holds three states from top to bottom: normal, hot, pressed. */
.arrow {
    --state: 0;
    width: 38px;
    height: 38px;
    background: url("../assets/install-arrow.webp") 0 calc(var(--state) * -38px) / 38px 114px no-repeat;
}

.install:hover .arrow,
.install:focus-visible .arrow {
    --state: 1;
}

.install:active .arrow {
    --state: 2;
}

.start p {
    margin-top: 0.75rem;
    text-wrap: balance;
}

.links {
    position: relative;
    display: grid;
    gap: 0.6rem;
    justify-items: start;
}

.links button {
    font: inherit;
    text-shadow: inherit;
}

.links button:hover,
.links a:hover {
    text-decoration: underline;
}

small {
    margin-top: 0.25rem;
    font-size: 0.8125rem;
    line-height: 1.45;
}

ul {
    display: grid;
    gap: 0.75rem;
    padding-left: 1.25rem;
    list-style: disc;
}

/* The lines draw themselves as the window opens, then the lights come up. */
.window.is-open :deep(.line) {
    animation: draw 1.8s cubic-bezier(0.23, 1, 0.32, 1) 0.2s backwards;
}

.window.is-open :deep(.lights) {
    animation: light-up 1s 1s backwards;
}

@keyframes draw {
    from {
        stroke-dashoffset: 1;
    }
}

@keyframes light-up {
    from {
        opacity: 0;
    }
}

/* On small screens the text reaches the bright corner. */
@media (max-width: 767px) {
    .installer {
        --glow-size: 30% 9%;
        --light: #0f86dd;
    }

    .theme-noir .installer,
    .dark .desktop:not(.is-ready) .installer {
        --light: #465665;
    }

    .window :deep(.lights) {
        display: none;
    }
}

@media (min-width: 768px) {
    .installer {
        padding: 2.5rem 2.5rem 2rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .window.is-open :deep(.line),
    .window.is-open :deep(.lights) {
        animation: none;
    }
}
</style>
