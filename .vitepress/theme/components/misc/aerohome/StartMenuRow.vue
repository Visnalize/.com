<template>
    <li :class="['row', { 'is-compact': isCompact }]">
        <button type="button" class="open list-item" :aria-expanded="isExpanded" @click="emit('open')">
            <img :src="icon" alt="" />
            <span>{{ name }}</span>
        </button>
        <button v-if="hasJump" type="button" :class="['jump list-item', { 'is-jump-open': isJumpOpen }]"
            :aria-label="`Tasks for ${name}`" :aria-expanded="isJumpOpen" @click="emit('jump')" />
    </li>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
    name: string
    icon: string
    isCompact?: boolean
    hasJump?: boolean
    isJumpOpen?: boolean
    /** Set for a folder, which opens in place. */
    isExpanded?: boolean
}>(), { isExpanded: undefined })

const emit = defineEmits<{ open: [], jump: [] }>()
</script>

<style scoped>
.row {
    display: flex;
    height: var(--row-height);
}

.row + .row {
    margin-top: 1px;
}

.open {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 10px;
    min-width: 0;
    padding-left: 6px;
    font-size: inherit;
    text-align: left;
}

.open img {
    width: 34px;
    height: 34px;
    object-fit: contain;
}

.open span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.is-compact {
    height: 40px;
}

.is-compact img {
    width: 26px;
    height: 26px;
}

.jump {
    width: 36px;
    background: url("./assets/art/jump-caret.webp") center / 6px 10.5px no-repeat;
    image-rendering: pixelated;
}

/* The arrow's frame always shows, so the split is clear without pointing at it. */
.jump:not(:hover, :active, :focus-visible, .is-jump-open)::before {
    border-image: url("./assets/art/list-hot.webp") 3 fill;
}

.jump.is-jump-open::before {
    border-image: url("./assets/art/list-selected.webp") 3 fill;
}

.theme-noir .jump {
    background-image: none;
}

.theme-noir .jump::after {
    content: "";
    position: absolute;
    top: calc(50% - 5px);
    left: calc(50% - 3px);
    border: 5px solid transparent;
    border-right: 0;
    border-left: 6px solid #fff;
}
</style>
