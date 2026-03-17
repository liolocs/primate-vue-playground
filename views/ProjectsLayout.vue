<script setup lang="ts"></script>

<template>
    <div class="projects-layout">
        <slot />
    </div>
</template>

<style scoped>
.projects-layout {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}
.loading {
    padding: 2rem;
    text-align: center;
    color: #6b7280;
}
</style>
