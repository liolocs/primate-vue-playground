<script setup lang="ts">
interface Project {
    id: string;
    name: string;
}

const props = defineProps<{ project: Project }>();
</script>

<template>
    <div class="project-layout">
        <div class="project-header">
            <a href="/projects" class="back-link">← Back to Projects </a>
            <h2 style="display: flex; width: 100%">
                {{ project.name }}
            </h2>
        </div>

        <slot />
    </div>
</template>

<style scoped>
.project-layout {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}
.project-header {
    display: flex;
    flex-flow: column;
    width: 100%;
    background: white;
    padding: 1rem;
    border-radius: 8px;
    border: 1px solid #e5e7eb;
}
.back-link {
    color: #6b7280;
    font-size: 0.875rem;
}
h2 {
    margin: 0.5rem 0;
}
.loading {
    padding: 2rem;
    text-align: center;
    color: #6b7280;
}
</style>
