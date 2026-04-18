<script lang="ts">
</script>

<!-- Tutorial Home Page with Modern Design -->
<div class="min-h-screen bg-[#0c0916] text-white">
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <!-- Tutorial Cards Grid -->
        <div class="max-w-6xl mx-auto">
            <h2 class="text-3xl font-bold text-center mb-12 text-white">
                Choose Your Learning Path
            </h2>
            
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Reactivity Card -->
                <a href="/tutorial/reactivity" class="tutorial-card group">
                    <h3 class="text-xl font-bold mb-2 text-white">Reactivity</h3>
                    <p class="text-purple-300/70 text-sm mb-4">Master <code class="code">$state</code>, <code class="code">$derived</code>, and <code class="code">$effect</code></p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-primary">Core Concept</span>
                    </div>
                </a>

                <!-- Props Card -->
                <a href="/tutorial/props" class="tutorial-card group">
                    <h3 class="text-xl font-bold mb-2 text-white">Props</h3>
                    <p class="text-purple-300/70 text-sm mb-4">Modern component props with <code class="code">$props()</code></p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-secondary">Components</span>
                    </div>
                </a>

                <!-- Logic Card -->
                <a href="/tutorial/logic" class="tutorial-card group">
                    <h3 class="text-xl font-bold mb-2 text-white">Logic</h3>
                    <p class="text-purple-300/70 text-sm mb-4">Control flow with <code class="code">{'{#if}'}</code> and <code class="code">{'{#each}'}</code></p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-tertiary">Templates</span>
                    </div>
                </a>

                <!-- Events Card -->
                <a href="/tutorial/events" class="tutorial-card group">
                    <h3 class="text-xl font-bold mb-2 text-white">Events</h3>
                    <p class="text-purple-300/70 text-sm mb-4">Handle user interactions and custom events</p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-warning">Interactivity</span>
                    </div>
                </a>

                <!-- Bindings Card -->
                <a href="/tutorial/bindings" class="tutorial-card group">
                    <h3 class="text-xl font-bold mb-2 text-white">Bindings</h3>
                    <p class="text-purple-300/70 text-sm mb-4">Two-way data binding with forms</p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-success">Forms</span>
                    </div>
                </a>

                <!-- Classes & Styles Card -->
                <a href="/tutorial/classes-styles" class="tutorial-card group">
                    <h3 class="text-xl font-bold mb-2 text-white">Classes & Styles</h3>
                    <p class="text-purple-300/70 text-sm mb-4">Dynamic styling and CSS bindings</p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-primary">Styling</span>
                    </div>
                </a>

                <!-- Motion Card -->
                <a href="/tutorial/motion" class="tutorial-card group">
                    <h3 class="text-xl font-bold mb-2 text-white">Motion</h3>
                    <p class="text-purple-300/70 text-sm mb-4">Transitions, animations, and effects</p>
                    <div class="mt-auto">
                        <span class="badge variant-soft-secondary">Animations</span>
                    </div>
                </a>

            </div>
        </div>

        <!-- Info Section -->
        <div class="mt-20 max-w-4xl mx-auto">
            <div class="rounded-3xl p-8 border border-purple-800/30 bg-white/[0.03] shadow-xl">
                <h2 class="text-2xl font-bold text-center mb-6 text-white">
                    Why These Tutorials?
                </h2>
                
                <div class="grid md:grid-cols-2 gap-6 text-purple-200/70">
                    <div class="flex items-start gap-3">
                        
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Hands-On Learning</h3>
                            <p class="text-sm">Interactive examples you can modify and experiment with in real-time</p>
                        </div>
                    </div>
                    
                    <div class="flex items-start gap-3">
                        
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Progressive Difficulty</h3>
                            <p class="text-sm">Start with basics and advance to complex real-world applications</p>
                        </div>
                    </div>
                    
                    <div class="flex items-start gap-3">
                        
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Modern Svelte 5</h3>
                            <p class="text-sm">Learn the latest features including the revolutionary runes system</p>
                        </div>
                    </div>
                    
                    <div class="flex items-start gap-3">
                        
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Beautiful UI</h3>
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
        background-color: rgba(255 255 255 / 0.025);
        border-radius: 1rem;
        border: 1px solid rgba(88 28 163 / 0.35);
        transition: all 0.25s;
        min-height: 200px;
        text-decoration: none;
    }
    
    .tutorial-card:hover {
        border-color: rgba(139 92 246 / 0.55);
        box-shadow: 0 0 30px rgba(139 92 246 / 0.15), 0 20px 40px rgba(0 0 0 / 0.4);
        transform: translateY(-4px);
        background-color: rgba(109 40 217 / 0.12);
    }
    
    .code {
        padding: 0.2rem 0.45rem;
        background: rgba(139 92 246 / 0.18);
        border-radius: 0.25rem;
        font-size: 0.8em;
        font-family: ui-monospace, 'SF Mono', monospace;
        color: #c4b5fd;
    }
</style>