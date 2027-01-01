<template>
    <button type="button" class="aero-button">
        <slot />
    </button>
</template>

<style scoped>
.aero-button {
    padding: 0.5rem 1.1rem;
    border: 1px solid #3c7fb1;
    border-radius: 3px;
    background: linear-gradient(#eaf6fd 48%, #bee6fd 50%, #a7d9f5);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.8);
    color: #10243a;
}

.aero-button:hover {
    background: linear-gradient(#f3fbff 48%, #cdeeff 50%, #b8e4fb);
}

.aero-button:active {
    background: linear-gradient(#d5edfa 48%, #98d1ef 50%, #7fc0e4);
}
</style>
