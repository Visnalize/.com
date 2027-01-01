<template>
    <IndexSection id="welcome">
        <AeroWindow id="welcome" class="window">
            <WindowText>
                <template #title>Set up your desktop</template>
                <p>
                    Install Aero Home, set it as your home app, and your apps, widgets and notifications are there.
                    No account, no ads and no tracking: your files and notes stay on your device.
                </p>
                <AccessLinks app="aerohome" />
                <p class="small">
                    For phones and tablets with Android 8 or later.
                    <a :href="AeroHome.Terms.link">{{ AeroHome.Terms.text }}</a> and
                    <a :href="AeroHome.Privacy.link">{{ AeroHome.Privacy.text }}</a>.
                </p>
                <p class="small">
                    Aero Home is an independent app. It is not made by, endorsed by or connected with Microsoft.
                </p>
            </WindowText>
        </AeroWindow>
    </IndexSection>
</template>

<script setup lang="ts">
import { AeroHome } from '@/.vitepress/config/sitelinks';
import AccessLinks from '@components/global/AccessLinks.vue';
import AeroWindow from '../AeroWindow.vue';
import WindowText from '../WindowText.vue';
import IndexSection from './IndexSection.vue';
</script>

<style scoped>
.window {
    max-width: 620px;
    margin: 0 auto;
}

.window :deep(.access) {
    --size: 68px;
    justify-content: flex-start;
    margin: 1.5rem 0;
}

.small {
    color: var(--window-text-2);
    font-size: 0.875rem;
}

.small a {
    color: var(--link);
    text-decoration: underline;
}
</style>
