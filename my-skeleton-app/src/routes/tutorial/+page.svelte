<script lang="ts">
    import Bigintro from '$lib/components/CodeBlock/Bigintro.svelte';
</script>

<!-- Tutorial Home Page with Modern Design -->
<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50">
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <!-- Hero Section -->
        <div class="text-center mb-16">
            <div class="mb-8">
                <Bigintro />
            </div>
            
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-surface-900 mb-6">
                <span class="bg-gradient-to-r from-primary-600 via-secondary-600 to-tertiary-600 bg-clip-text text-transparent">
                    Svelte 5 Tutorials
                </span>
            </h1>
            
            <p class="text-lg md:text-xl text-surface-800 max-w-3xl mx-auto leading-relaxed">
                Master modern web development with interactive, hands-on tutorials. 
                Learn Svelte 5's revolutionary <strong>runes system</strong>, build dynamic components, 
                and create beautiful user interfaces.
            </p>
        </div>

        <!-- Tutorial Cards Grid -->
        <div class="max-w-6xl mx-auto">
            <h2 class="text-3xl font-bold text-center mb-12 text-surface-900">
                Choose Your Learning Path 🎯
            </h2>
            
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Reactivity Card -->
                <a href="/tutorial/reactivity" class="tutorial-card group">
                    <div class="text-4xl mb-4">⚡</div>
                    <h3 class="text-xl font-bold mb-2 text-surface-900">Reactivity</h3>
                    <p class="text-surface-700 text-sm mb-4">Master <code class="code">$state</code>, <code class="code">$derived</code>, and <code class="code">$effect</code></p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-primary text-black">Core Concept</span>
                    </div>
                </a>

                <!-- Props Card -->
                <a href="/tutorial/props" class="tutorial-card group">
                    <div class="text-4xl mb-4">📦</div>
                    <h3 class="text-xl font-bold mb-2 text-surface-900">Props</h3>
                    <p class="text-surface-700 text-sm mb-4">Modern component props with <code class="code">$props()</code></p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-secondary text-black">Components</span>
                    </div>
                </a>

                <!-- Logic Card -->
                <a href="/tutorial/logic" class="tutorial-card group">
                    <div class="text-4xl mb-4">🔀</div>
                    <h3 class="text-xl font-bold mb-2 text-surface-900">Logic</h3>
                    <p class="text-surface-700 text-sm mb-4">Control flow with <code class="code">{'{#if}'}</code> and <code class="code">{'{#each}'}</code></p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-tertiary text-black">Templates</span>
                    </div>
                </a>

                <!-- Events Card -->
                <a href="/tutorial/events" class="tutorial-card group">
                    <div class="text-4xl mb-4">🖱️</div>
                    <h3 class="text-xl font-bold mb-2 text-surface-900">Events</h3>
                    <p class="text-surface-700 text-sm mb-4">Handle user interactions and custom events</p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-warning text-black">Interactivity</span>
                    </div>
                </a>

                <!-- Bindings Card -->
                <a href="/tutorial/bindings" class="tutorial-card group">
                    <div class="text-4xl mb-4">🔗</div>
                    <h3 class="text-xl font-bold mb-2 text-surface-900">Bindings</h3>
                    <p class="text-surface-700 text-sm mb-4">Two-way data binding with forms</p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-success text-black">Forms</span>
                    </div>
                </a>

                <!-- Classes & Styles Card -->
                <a href="/tutorial/classes-styles" class="tutorial-card group">
                    <div class="text-4xl mb-4">💅</div>
                    <h3 class="text-xl font-bold mb-2 text-surface-900">Classes & Styles</h3>
                    <p class="text-surface-700 text-sm mb-4">Dynamic styling and CSS bindings</p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-primary text-black">Styling</span>
                    </div>
                </a>

                <!-- Motion Card -->
                <a href="/tutorial/motion" class="tutorial-card group">
                    <div class="text-4xl mb-4">🎬</div>
                    <h3 class="text-xl font-bold mb-2 text-surface-900">Motion</h3>
                    <p class="text-surface-700 text-sm mb-4">Transitions, animations, and effects</p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-secondary text-black">Animations</span>
                    </div>
                </a>

                <!-- Pokemon Card -->
                <a href="/tutorial/pokemon" class="tutorial-card group">
                    <div class="text-4xl mb-4">🎮</div>
                    <h3 class="text-xl font-bold mb-2 text-surface-900">Pokédex</h3>
                    <p class="text-surface-700 text-sm mb-4">API fetching, routing, and data visualization</p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-tertiary text-black">Real-World App</span>
                    </div>
                </a>
            </div>
        </div>

        <!-- Info Section -->
        <div class="mt-20 max-w-4xl mx-auto">
            <div class="bg-surface-50/50 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <h2 class="text-2xl font-bold text-center mb-6 text-surface-900">
                    💡 Why These Tutorials?
                </h2>
                
                <div class="grid md:grid-cols-2 gap-6 text-surface-800">
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">🎯</span>
                        <div>
                            <h3 class="font-semibold mb-1">Hands-On Learning</h3>
                            <p class="text-sm">Interactive examples you can modify and experiment with in real-time</p>
                        </div>
                    </div>
                    
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">📚</span>
                        <div>
                            <h3 class="font-semibold mb-1">Progressive Difficulty</h3>
                            <p class="text-sm">Start with basics and advance to complex real-world applications</p>
                        </div>
                    </div>
                    
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">⚡</span>
                        <div>
                            <h3 class="font-semibold mb-1">Modern Svelte 5</h3>
                            <p class="text-sm">Learn the latest features including the revolutionary runes system</p>
                        </div>
                    </div>
                    
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">🎨</span>
                        <div>
                            <h3 class="font-semibold mb-1">Beautiful UI</h3>
                            <p class="text-sm">Built with Skeleton UI and TailwindCSS for professional designs</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</div>

<style>
    .tutorial-card {
        display: flex;
        flex-direction: column;
        padding: 1.5rem;
        background-color: rgba(248 250 252 / 0.5);
        backdrop-filter: blur(8px);
        border-radius: 1rem;
        border: 1px solid rgba(203 213 225 / 0.2);
        transition: all 0.3s;
        min-height: 200px;
    }
    
    .tutorial-card:hover {
        border-color: rgba(190 18 60 / 0.3);
        box-shadow: 0 10px 15px -3px rgba(0 0 0 / 0.1);
        transform: translateY(-0.25rem);
        background-color: rgba(254 242 242 / 0.5);
    }
    
    .code {
        padding: 0.25rem 0.5rem;
        background-color: rgba(226 232 240 / 0.5);
        border-radius: 0.25rem;
        font-size: 0.75rem;
        font-family: ui-monospace, SFMono-Regular, "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        color: rgb(67 56 202);
    }
</style>