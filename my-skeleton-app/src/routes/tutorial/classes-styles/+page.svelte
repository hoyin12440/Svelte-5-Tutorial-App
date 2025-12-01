<script lang="ts">
    let flipped = $state(false)
    let rotation = $state(0)
    let cardColor = $state('#fef3c7')
</script>

<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50 py-12 px-4">
    <div class="max-w-6xl mx-auto">
        <!-- Hero Section -->
        <div class="text-center mb-12">
            <h1 class="text-5xl font-bold mb-4">
                <span class="bg-gradient-to-r from-primary-600 via-secondary-600 to-tertiary-600 bg-clip-text text-transparent">
                    Classes & Styles
                </span>
                <span class="text-surface-900"> in Svelte</span>
            </h1>
            <p class="text-xl text-surface-800 max-w-3xl mx-auto leading-relaxed">
                Learn dynamic styling with <code class="code">class:</code> and <code class="code">style:</code> directives
            </p>
        </div>

        <!-- What You'll Learn Section -->
        <div class="mb-12">
            <div class="card variant-ghost-surface p-6">
                <h2 class="text-2xl font-bold mb-4 text-center text-surface-900">What You'll Learn 🎯</h2>
                <div class="grid md:grid-cols-3 gap-4 text-surface-800">
                    <div class="text-center">
                        <div class="text-3xl mb-2">🎨</div>
                        <h3 class="font-semibold mb-1">Class Directive</h3>
                        <p class="text-sm">Toggle classes conditionally with <code class="code">class:</code></p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">✨</div>
                        <h3 class="font-semibold mb-1">Style Directive</h3>
                        <p class="text-sm">Apply inline styles dynamically with <code class="code">style:</code></p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">🔄</div>
                        <h3 class="font-semibold mb-1">Transitions</h3>
                        <p class="text-sm">Smooth animations with CSS transitions</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Demo Sections -->
        <div class="space-y-8">
            <!-- Card Flip Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">🃏</span>
                        Conditional Classes with <code class="code">class:</code>
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Click the card to flip it and see conditional classes in action
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="flex flex-col items-center gap-6 [perspective:100vh]">
                        <button 
                            class="relative text-9xl h-80 w-[15rem] bg-white border-4 border-surface-900 rounded-2xl transition-transform duration-700 [transform-style:preserve-3d] hover:scale-105 shadow-2xl"
                            class:preset-filled-primary-50-950={flipped}
                            class:[transform:rotateY(180deg)]={flipped}
                            onclick={() => flipped = !flipped}
                        >
                            <div class="front absolute inset-0 [backface-visibility:hidden] flex items-center justify-center bg-white rounded-xl">
                                <span class="symbol text-surface-900">♠</span>
                            </div>
                            <div class="back absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center rounded-xl">
                                <div class="pattern text-4xl">🎴</div>
                            </div>
                        </button>
                        <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-4">
                            <p class="text-surface-900 font-semibold text-center">
                                Status: <span class="text-primary-600">{flipped ? 'Flipped' : 'Front'}</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Rotation Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">🔄</span>
                        Dynamic Transform with <code class="code">style:</code>
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Rotate the square using the buttons to see dynamic style binding
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="flex flex-col items-center gap-6">
                        <div class="flex gap-2">
                            <button 
                                class="btn variant-filled-primary !text-surface-900"
                                onclick={() => rotation -= 45}
                            >
                                ↺ Left
                            </button>
                            <button 
                                class="btn variant-filled-primary !text-surface-900"
                                onclick={() => rotation += 45}
                            >
                                Right ↻
                            </button>
                            <button 
                                class="btn variant-filled-secondary !text-surface-900"
                                onclick={() => rotation = 0}
                            >
                                Reset
                            </button>
                        </div>
                        <div 
                            class="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-lg flex items-center justify-center text-white font-bold text-2xl transition-transform duration-300"
                            style:transform="rotate({rotation}deg)"
                        >
                            {rotation}°
                        </div>
                        <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-4">
                            <p class="text-surface-700 text-sm text-center">
                                Current rotation: <code class="code">{rotation}deg</code>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Color Picker Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">🎨</span>
                        Dynamic Color with <code class="code">style:</code>
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Pick a color to see the background change dynamically
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="flex flex-col items-center gap-6">
                        <div class="flex items-center gap-4">
                            <label class="text-surface-900 font-semibold">Choose Color:</label>
                            <input 
                                type="color" 
                                bind:value={cardColor}
                                class="w-20 h-10 cursor-pointer rounded border-2 border-surface-300"
                            />
                        </div>
                        <div 
                            class="w-64 h-48 rounded-2xl shadow-xl flex items-center justify-center text-2xl font-bold transition-colors duration-300"
                            style:background-color={cardColor}
                        >
                            <span class="mix-blend-difference text-white">Pick a color!</span>
                        </div>
                        <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-4 w-full max-w-md">
                            <p class="text-surface-700 text-center">
                                Selected color: <code class="code font-mono">{cardColor}</code>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Key Takeaways -->
            <div class="card variant-ghost-surface p-8">
                <h2 class="text-2xl font-bold mb-6 text-center text-surface-900">
                    Key Takeaways 💡
                </h2>
                <div class="grid md:grid-cols-2 gap-4 text-surface-800">
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Class Directive</h3>
                            <p class="text-sm">Use <code class="code">class:name={`{condition}`}</code> to toggle classes</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Style Directive</h3>
                            <p class="text-sm">Use <code class="code">style:property={`{value}`}</code> for inline styles</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">CSS Transitions</h3>
                            <p class="text-sm">Combine with CSS transitions for smooth animations</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Reactive Styling</h3>
                            <p class="text-sm">Styles update automatically when state changes</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>