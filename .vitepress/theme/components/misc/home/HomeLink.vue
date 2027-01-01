<template>
    <a class="link" :href="href">
        <span>
            <slot />
        </span>
        <iconify-icon icon="fluent:arrow-up-right-24-regular" />
    </a>
</template>

<script setup lang="ts">
defineProps<{
    href: string
}>()
</script>

<style scoped>
.link {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    border-bottom: 1px solid;
    font-weight: 500;
    transition: color 0.2s;
}

.link iconify-icon {
    font-size: 0.75rem;
    transition: transform 0.2s;
}

@media (hover: hover) {
    .link:hover {
        color: var(--vp-c-brand-2);
    }

    .link:hover iconify-icon {
        transform: translate(0.125rem, -0.125rem);
    }
}
</style>
