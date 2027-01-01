<template>
    <IndexSection id="ultimate">
        <AeroWindow id="ultimate" class="window">
            <WindowText>
                <template #title>Free to use, with more in Ultimate</template>
                <p>The free desktop is complete and has no ads. Ultimate adds the programs and every look.</p>
                <table>
                    <thead>
                        <tr>
                            <th scope="col">What you get</th>
                            <th scope="col">Free</th>
                            <th scope="col">Ultimate</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in rows" :key="row.name">
                            <th scope="row">{{ row.name }}</th>
                            <td>{{ row.free }}</td>
                            <td>{{ row.ultimate }}</td>
                        </tr>
                    </tbody>
                </table>
            </WindowText>
            <footer>
                Ultimate is $4.99 a year, or $12.99 once to keep it forever. Prices are for the US; the app shows yours.
            </footer>
        </AeroWindow>
    </IndexSection>
</template>

<script setup lang="ts">
import AeroWindow from '../AeroWindow.vue';
import WindowText from '../WindowText.vue';
import IndexSection from './IndexSection.vue';

const rows = [
    { name: 'Start menu, taskbar, widgets and gestures', free: 'Yes', ultimate: 'Yes' },
    { name: 'File Explorer', free: 'Yes', ultimate: 'Yes' },
    { name: 'Aero icon pack', free: 'Yes', ultimate: 'Yes' },
    { name: 'Glass colors', free: '2', ultimate: '16' },
    { name: 'Themes and wallpapers', free: 'Aero, 3 wallpapers', ultimate: 'All of them' },
    { name: 'Calculator, Notepad, Paint, Sticky Notes, Easy Transfer', free: 'No', ultimate: 'Yes' },
    { name: 'Your own themes, icons and Start button', free: 'No', ultimate: 'Yes' },
]
</script>

<style scoped>
.window {
    width: 100%;
    max-width: 860px;
    margin: 0 auto;
}

table {
    width: 100%;
    margin-top: 1.5rem;
    border-collapse: collapse;
    font-size: 1rem;
    line-height: 1.4;
}

th,
td {
    padding: 0.7rem 0.75rem 0.7rem 0;
    border-bottom: 1px solid var(--window-line);
    text-align: left;
    vertical-align: top;
}

thead th {
    color: var(--heading);
}

tbody th {
    width: 55%;
    font-weight: 400;
}

footer {
    padding: 1rem 1.5rem;
    border-top: 1px solid var(--window-line);
    background: var(--window-foot);
    font-size: 0.9375rem;
}

@media (min-width: 768px) {
    footer {
        padding-inline: 2.25rem;
    }
}
</style>
