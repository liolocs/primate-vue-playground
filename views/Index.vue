<script setup lang="ts">
// Home page - simple navigation hub
</script>

<template>
    <div class="home">
        <h1>Vue Playground</h1>

        <p class="intro">Everything async is happening in the routes</p>

        <div class="card">
            <ol>
                <li>
                    Navigate to a project:
                    <a href="/projects/proj-1">Project Alpha</a>
                </li>
                <li>
                    <strong>Click "Back to Projects"</strong> (or "Projects" in
                    the navbar)
                </li>
            </ol>
        </div>

        <div class="card">
            <h2>Links</h2>
            <ul>
                <li>
                    <a
                        href="https://primate.run"
                        target="_blank"
                        rel="noopener noreferrer"
                        >Primate run documentation</a
                    >
                </li>
            </ul>
        </div>
    </div>
</template>

<style scoped>
.home {
    max-width: 800px;
}

h1 {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: #111827;
}

.intro {
    font-size: 1.125rem;
    color: #4b5563;
    margin-bottom: 2rem;
    line-height: 1.7;
}

.card {
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
}

.card h2 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: #111827;
}

ol,
ul {
    padding-left: 1.5rem;
}

li {
    margin-bottom: 0.5rem;
    line-height: 1.6;
}

li strong {
    color: #111827;
}

li em {
    color: #ef4444;
    font-style: normal;
    font-weight: 500;
}
</style>
