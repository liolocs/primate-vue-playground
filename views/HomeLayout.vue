<script setup lang="ts">
import { onErrorCaptured } from "vue";

// Capture errors from async setup functions
onErrorCaptured((err, _instance, info) => {
    console.error("[App] Error captured:", err, "Info:", info);
    if (info !== "setup function") return true;
    return false; // Stop propagation
});
</script>

<template>
    <nav class="navbar">
        <div class="navbar-brand">
            <a href="/">Playground</a>
        </div>
        <div class="navbar-links">
            <a href="/">Home</a>
            <a href="/projects">Projects</a>
        </div>
    </nav>

    <main>
        <slot />
    </main>
</template>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family:
        -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu,
        Cantarell, sans-serif;
    background: #f5f5f5;
    color: #333;
    line-height: 1.5;
}

/* Global styles */
a {
    color: #3b82f6;
    text-decoration: none;
}

a:hover {
    text-decoration: underline;
}

/* Navbar */
.navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 2rem;
    background: white;
    border-bottom: 1px solid #e5e7eb;
}

.navbar-brand a {
    font-size: 1.25rem;
    font-weight: 700;
    color: #111827;
}

.navbar-brand a:hover {
    text-decoration: none;
}

.navbar-links {
    display: flex;
    gap: 1.5rem;
}

.navbar-links a {
    color: #6b7280;
    font-weight: 500;
}

.navbar-links a:hover {
    color: #111827;
    text-decoration: none;
}

.navbar-links a.router-link-active {
    color: #3b82f6;
}

/* Main content */
main {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
}
</style>
