<script lang="ts">
    import Counter from '$lib/components/CodeBlock/Counter.svelte';
    let count = $state(0)
    let numbers = $state([1, 2, 3, 4])
    let total = $derived(numbers.reduce((acc, n) => acc + n))
    let m = $state({x:0, y:0})
    let elapsed = $state(0)
    let interval = $state(1000)

    $effect(() => {
        const id = setInterval(() => {
            elapsed += 1
        }, interval)
        return () => {
            clearInterval(id)
        }
    })

    function addNumber() {
        numbers.push(numbers.length + 1)
    }

    function onpointermove(event: any) {
        m.x = event.clientX
        m.y = event.clientY
    }
</script>

<!-- Reactivity Page with Modern Design -->
<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50">
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <!-- Header Section -->
        <div class="text-center mb-12">
            <h1 class="text-4xl md:text-5xl font-extrabold text-surface-900 mb-4">
                <span class="bg-gradient-to-r from-primary-600 via-secondary-600 to-tertiary-600 bg-clip-text text-transparent">
                    ⚡ Reactivity in Svelte 5
                </span>
            </h1>
            <p class="text-lg text-surface-800 max-w-2xl mx-auto">
                Learn Svelte 5's revolutionary <strong>runes system</strong> for managing reactive state
            </p>
        </div>

        <!-- What You'll Learn Section -->
        <div class="mb-12 max-w-4xl mx-auto">
            <div class="card variant-ghost-surface p-6">
                <h2 class="text-2xl font-bold mb-4 text-center text-surface-900">What You'll Learn 🎯</h2>
                <div class="grid md:grid-cols-3 gap-4 text-surface-800">
                    <div class="text-center">
                        <div class="text-3xl mb-2">💾</div>
                        <h3 class="font-semibold mb-1"><code class="code">$state</code></h3>
                        <p class="text-sm">Reactive variables that trigger UI updates</p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">🔄</div>
                        <h3 class="font-semibold mb-1"><code class="code">$derived</code></h3>
                        <p class="text-sm">Computed values from other reactive state</p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">⚡</div>
                        <h3 class="font-semibold mb-1"><code class="code">$effect</code></h3>
                        <p class="text-sm">Side effects when state changes</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Demo Sections -->
        <div class="space-y-8 max-w-6xl mx-auto">
            <!-- Global State Counter Demo -->
            <div class="demo-card">
                <div class="demo-header">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="demo-icon">💾</span>
                        Global State with <code class="code">$state</code>
                    </h2>
                    <p class="text-surface-700 mt-2">
                        These counters share the same global state. Click any counter to see all of them update!
                    </p>
                </div>
                <div class="demo-content">
                    <div class="flex flex-wrap gap-4 justify-center">
                        <Counter />
                        <Counter />
                        <Counter />
                        <Counter />
                    </div>
                </div>
            </div>

            <!-- Derived Values Demo -->
            <div class="demo-card">
                <div class="demo-header">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="demo-icon">🔄</span>
                        Derived Values with <code class="code">$derived</code>
                    </h2>
                    <p class="text-surface-700 mt-2">
                        The total is automatically calculated whenever you add a number. No manual updates needed!
                    </p>
                </div>
                <div class="demo-content">
                    <div class="text-center">
                        <button 
                            class="btn variant-filled-primary btn-lg mb-6 !text-black" 
                            onclick={addNumber}
                        >
                            ➕ Add a Number
                        </button>
                        <div class="result-display">
                            <div class="text-3xl font-bold text-surface-900">
                                {numbers.join(' + ')} = {total}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Mouse Tracking Demo -->
            <div class="demo-card">
                <div class="demo-header">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="demo-icon">🖱️</span>
                        Real-time Mouse Tracking
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Move your mouse over the area below to see reactive coordinates update in real-time
                    </p>
                </div>
                <div class="demo-content">
                    <div 
                        class="tracking-area"
                        {onpointermove}
                    >
                        <div class="tracking-display">
                            <div class="text-6xl mb-4">🎯</div>
                            <p class="text-2xl font-bold">
                                X: {Math.round(m.x)} | Y: {Math.round(m.y)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Effect Timer Demo -->
            <div class="demo-card">
                <div class="demo-header">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="demo-icon">⏱️</span>
                        Side Effects with <code class="code">$effect</code>
                    </h2>
                    <p class="text-surface-700 mt-2">
                        The timer runs automatically and cleans up when the interval changes
                    </p>
                </div>
                <div class="demo-content">
                    <div class="text-center">
                        <div class="timer-display">
                            <div class="text-6xl mb-2">⏱️</div>
                            <div class="text-5xl font-bold text-primary-600 mb-6">
                                {elapsed}s
                            </div>
                        </div>
                        <div class="flex gap-3 justify-center flex-wrap">
                            <button 
                                class="btn variant-filled-secondary !text-black" 
                                onclick={() => interval /= 2}
                            >
                                ⚡ Speed Up
                            </button>
                            <button 
                                class="btn variant-filled-warning !text-black" 
                                onclick={() => interval *= 2}
                            >
                                🐌 Slow Down
                            </button>
                            <button 
                                class="btn variant-ghost-surface !text-surface-900" 
                                onclick={() => elapsed = 0}
                            >
                                🔄 Reset
                            </button>
                        </div>
                        <p class="text-sm text-surface-700 mt-4">
                            Current interval: {interval}ms
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Key Takeaways -->
        <div class="mt-16 max-w-4xl mx-auto">
            <div class="bg-surface-50/50 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <h2 class="text-2xl font-bold text-center mb-6 text-surface-900">
                    🎓 Key Takeaways
                </h2>
                <div class="space-y-4 text-surface-800">
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <strong>$state</strong> creates reactive variables that automatically update the UI when changed
                        </div>
                    </div>
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <strong>$derived</strong> computes values based on other reactive state without manual recalculation
                        </div>
                    </div>
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <strong>$effect</strong> runs side effects when dependencies change and handles cleanup automatically
                        </div>
                    </div>
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            Global state can be shared across components using <strong>globalState.svelte.ts</strong>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</div>

<style>
    .demo-card {
        background-color: rgba(248 250 252 / 0.5);
        backdrop-filter: blur(8px);
        border-radius: 1.5rem;
        border: 1px solid rgba(203 213 225 / 0.2);
        padding: 2rem;
        box-shadow: 0 4px 6px -1px rgba(0 0 0 / 0.1);
    }
    
    .demo-header {
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid rgba(203 213 225 / 0.2);
    }
    
    .demo-icon {
        font-size: 1.5rem;
        margin-right: 0.5rem;
    }
    
    .demo-content {
        padding: 1rem;
    }
    
    .result-display {
        background: rgba(255 255 255 / 0.5);
        border-radius: 1rem;
        padding: 2rem;
        border: 2px solid rgba(190 18 60 / 0.2);
    }
    
    .tracking-area {
        background: linear-gradient(135deg, rgba(190 18 60 / 0.05) 0%, rgba(225 29 72 / 0.05) 100%);
        border: 2px dashed rgba(190 18 60 / 0.3);
        border-radius: 1rem;
        padding: 3rem;
        min-height: 300px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: crosshair;
        transition: all 0.3s;
    }
    
    .tracking-area:hover {
        background: linear-gradient(135deg, rgba(190 18 60 / 0.1) 0%, rgba(225 29 72 / 0.1) 100%);
        border-color: rgba(190 18 60 / 0.5);
    }
    
    .tracking-display {
        text-align: center;
        color: rgb(31 41 55);
    }
    
    .timer-display {
        background: rgba(255 255 255 / 0.5);
        border-radius: 1rem;
        padding: 2rem;
        margin-bottom: 1.5rem;
        border: 2px solid rgba(190 18 60 / 0.2);
    }
    
    .code {
        padding: 0.25rem 0.5rem;
        background-color: rgba(226 232 240 / 0.5);
        border-radius: 0.25rem;
        font-size: 0.875rem;
        font-family: ui-monospace, SFMono-Regular, "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        color: rgb(67 56 202);
    }
</style>

