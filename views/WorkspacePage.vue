<script setup lang="ts">
interface Props {
    projectId: string;
    workspace: {
        id: string;
        name: string;
        items: string[];
    };
}

const props = defineProps<Props>();
</script>

<template>
    <div class="workspace-page">
        <a :href="`/projects/${projectId}/`" class="back-link">
            &larr; Back to Project
        </a>

        <h3 style="display: flex; width: 100%">
            {{ workspace.name }}
        </h3>

        <div class="info-card">
            <p>
                Project ID: <code>{{ projectId }}</code>
            </p>
            <p>
                Workspace ID: <code>{{ workspace.id }}</code>
            </p>
        </div>

        <div class="items-card">
            <h4>Items</h4>
            <ul>
                <li v-for="item in workspace.items" :key="item">
                    {{ item }}
                </li>
            </ul>
        </div>
    </div>
</template>

<style scoped>
.workspace-page {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}
.back-link {
    color: #6b7280;
    font-size: 0.875rem;
}
h3 {
    margin: 0;
}
.info-card,
.items-card {
    background: white;
    padding: 1rem;
    border-radius: 8px;
    border: 1px solid #e5e7eb;
}
h4 {
    margin: 0 0 0.5rem;
    font-size: 1rem;
}
p {
    margin: 0.25rem 0;
    color: #374151;
}
code {
    background: #f3f4f6;
    padding: 0.125rem 0.5rem;
    border-radius: 4px;
    font-family: monospace;
}
ul {
    margin: 0;
    padding-left: 1.5rem;
}
li {
    margin: 0.25rem 0;
}
</style>
