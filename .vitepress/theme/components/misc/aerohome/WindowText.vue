<template>
    <div class="window-text">
        <h2>
            <slot name="title" />
        </h2>
        <slot />
    </div>
</template>

<style scoped>
.window-text {
    padding: 1.75rem 1.5rem;
    font-size: 1.0625rem;
    line-height: 1.6;
}

h2 {
    margin-bottom: 0.75rem;
    color: var(--heading);
    font-size: clamp(1.625rem, 3.2vw, 2.25rem);
    font-weight: 300;
    line-height: 1.2;
    text-wrap: balance;
}

.window-text :deep(p + p) {
    margin-top: 0.75rem;
}

@media (min-width: 768px) {
    .window-text {
        padding: 2.25rem 2.25rem 2.5rem;
    }
}
</style>
