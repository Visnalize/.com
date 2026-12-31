<template>
    <div class="phone-frame">
        <img :src="src" :alt="alt" width="640" height="1422" :loading="eager ? 'eager' : 'lazy'" />
    </div>
</template>

<script setup lang="ts">
defineProps<{
    src: string
    alt: string
    eager?: boolean
}>()
</script>

<style scoped>
.phone-frame {
    padding: 8px;
    border-radius: 36px;
    background: #10151b;
    box-shadow: 0 0 0 1px #46525e, 0 30px 60px -12px rgba(0, 12, 32, 0.6);
}

img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 28px;
}
</style>
