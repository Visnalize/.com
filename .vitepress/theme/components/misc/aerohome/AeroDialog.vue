<template>
    <dialog ref="dialog" :aria-label="title" @click.self="close">
        <AeroFrame :title="title" :icon="icon">
            <template #buttons>
                <CaptionButton class="close-button" kind="close" aria-label="Close" @click="close" />
            </template>
            <div class="body">
                <slot />
            </div>
            <footer>
                <AeroButton autofocus @click="close">OK</AeroButton>
            </footer>
        </AeroFrame>
    </dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import AeroButton from './AeroButton.vue';
import AeroFrame from './AeroFrame.vue';
import CaptionButton from './CaptionButton.vue';

defineProps<{
    title: string
    icon: string
}>()

const dialog = ref<HTMLDialogElement | null>(null)
const close = () => dialog.value?.close()

defineExpose({ open: () => dialog.value?.showModal() })
</script>

<style scoped>
dialog {
    width: min(520px, 100vw - 2rem);
    max-width: none;
    max-height: calc(100vh - 2rem);
    margin: auto;
    padding: 0;
    overflow: visible;
    border: 0;
    background: none;
    font-size: 1rem;
}

dialog[open] {
    animation: dialog-open 0.2s cubic-bezier(0.23, 1, 0.32, 1);
}

dialog::backdrop {
    background: rgba(0, 10, 28, 0.4);
}

.body {
    max-height: calc(100vh - 10rem);
    padding: 1.5rem;
    overflow-y: auto;
    line-height: 1.55;
}

footer {
    display: flex;
    justify-content: flex-end;
    padding: 0.75rem 1rem;
    border-top: 1px solid var(--window-line);
    background: var(--window-foot);
}

footer button {
    min-width: 88px;
    padding-block: 0.3rem;
}

@keyframes dialog-open {
    from {
        opacity: 0;
        transform: scale(0.95);
    }
}

@media (prefers-reduced-motion: reduce) {
    dialog[open] {
        animation: none;
    }
}
</style>
