<script lang="ts">
    import BigGreenButton from '$lib/components/CodeBlock/BigGreenButton.svelte'
    import Stepper from '$lib/components/CodeBlock/Stepper.svelte'

    let stepValue = $state(0)
    let m = $state({x: 0, y: 0})
    let clicks = $state(0)
    let keyPressed = $state('')
    let lastInputKey = $state('')

    function handleMouseMove(event: MouseEvent) {
        m.x = event.clientX
        m.y = event.clientY
    }

    function handleClick() {
        clicks += 1
    }

    function honk() {
        alert("Honk! ")
    }
</script>

<div class="min-h-screen bg-[#0c0916] text-white py-12 px-4">
    <div class="max-w-6xl mx-auto">
        <!-- Hero Section -->
        <div class="text-center mb-12">
            <h1 class="text-5xl font-bold mb-4">
                <span class="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                    Events
                </span>
                <span class="text-white"> in Svelte</span>
            </h1>
            <p class="text-xl text-purple-200/70 max-w-3xl mx-auto leading-relaxed">
                Learn how to handle user interactions with DOM events
            </p>
        </div>

        <!-- What You'll Learn Section -->
        <div class="mb-12">
            <div class="rounded-2xl border border-purple-800/30 bg-purple-900/10 p-6">
                <h2 class="text-2xl font-bold mb-4 text-center text-white">What You'll Learn</h2>
                <div class="grid md:grid-cols-3 gap-4 text-purple-200/70">
                    <div class="text-center">
                        <div class="text-3xl mb-2"></div>
                        <h3 class="font-semibold mb-1">Mouse Events</h3>
                        <p class="text-sm">Track clicks, moves, and hovers</p>
                    </div>
                    <div class="text-center">
                        <h3 class="font-semibold mb-1">Keyboard Events</h3>
                        <p class="text-sm">Capture key presses and shortcuts</p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2"></div>
                        <h3 class="font-semibold mb-1">Custom Events</h3>
                        <p class="text-sm">Pass events between components</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Demo Sections -->
        <div class="space-y-8">
            <!-- Mouse Move Demo -->
            <div class="rounded-3xl p-8 border border-purple-800/30 bg-white/[0.03] shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-white">
                        Mouse Movement Tracking
                    </h2>
                    <p class="text-purple-200/70 mt-2">
                        Move your mouse over the area to see coordinates update
                    </p>
                </div>
                <div class="rounded-2xl p-6 bg-purple-950/40">
                    <div 
                        class="relative h-96 bg-violet-900/20 rounded-2xl border border-violet-700/40 cursor-crosshair overflow-hidden"
                        onpointermove={handleMouseMove}
                    >
                        <!-- Coordinates Display -->
                        <div class="absolute top-4 left-4 bg-purple-950/80 backdrop-blur rounded-lg px-4 py-2 border border-purple-700/40">
                            <p class="text-violet-300 font-mono font-semibold">
                                X: {Math.round(m.x)} / Y: {Math.round(m.y)}
                            </p>
                        </div>
                        
                        <!-- Center Info -->
                        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div class="bg-purple-950/70 backdrop-blur rounded-2xl p-6 text-center border border-purple-700/30">
                                <p class="text-purple-200 text-lg">
                                    The pointer is at {Math.round(m.x)} x {Math.round(m.y)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Click Event Demo -->
            <div class="rounded-3xl p-8 border border-purple-800/30 bg-white/[0.03] shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-white">
                        Click Events & Custom Components
                    </h2>
                    <p class="text-purple-200/70 mt-2">
                        Click the buttons to trigger events
                    </p>
                </div>
                <div class="rounded-2xl p-6 bg-purple-950/40">
                    <div class="space-y-6">
                        <!-- Click Counter -->
                        <div class="text-center">
                            <button 
                                class="btn variant-filled-primary btn-lg mb-4"
                                onclick={handleClick}
                            >
                                 Click Me!
                            </button>
                            <div class="bg-violet-900/15 rounded-xl p-6">
                                <p class="text-3xl font-bold text-violet-400">
                                    {clicks}
                                </p>
                                <p class="text-purple-300/70 mt-2">
                                    {clicks === 0 ? 'No clicks yet' : clicks === 1 ? '1 click' : `${clicks} clicks`}
                                </p>
                            </div>
                        </div>

                        <!-- Stepper Component -->
                        <div class="text-center">
                            <p class="text-white font-semibold mb-4">
                                Step Value: <span class="text-2xl text-violet-400">{stepValue}</span>
                            </p>
                            <Stepper 
                                twClass="preset-filled-primary-50-950" 
                                increment={() => (stepValue += 1)} 
                                decrement={() => (stepValue -= 1)}
                            />
                        </div>

                        <!-- Custom Event Button -->
                        <div class="text-center">
                            <BigGreenButton onclick={honk}/>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Keyboard Events Demo -->
            <div class="rounded-3xl p-8 border border-purple-800/30 bg-white/[0.03] shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-white">
                        Keyboard Events
                    </h2>
                    <p class="text-purple-200/70 mt-2">
                        Click inside the areas and press any key to see event handling
                    </p>
                </div>
                <div class="rounded-2xl p-6 bg-purple-950/40">
                    <div class="grid md:grid-cols-2 gap-6">
                        <!-- Div Keyboard -->
                        <div 
                            class="bg-violet-900/20 rounded-xl p-6 border border-violet-700/40 cursor-pointer hover:bg-violet-900/30 transition-all"
                            onkeydown={(e) => keyPressed = e.key}
                            role="button"
                            tabindex="0"
                        >
                            <h3 class="text-lg font-bold text-white mb-3 text-center">
                                Div Element
                            </h3>
                            <p class="text-sm text-purple-300/70 text-center mb-4">
                                Click here and press any key
                            </p>
                            <div class="bg-purple-950/50 rounded-xl p-6 min-h-[60px] flex items-center justify-center">
                                {#if keyPressed}
                                    <p class="text-2xl font-bold text-violet-400">
                                        Key: "{keyPressed}"
                                    </p>
                                {:else}
                                    <p class="text-purple-400/60">No key pressed yet</p>
                                {/if}
                            </div>
                        </div>

                        <!-- Input Keyboard -->
                        <div class="bg-fuchsia-900/20 rounded-xl p-6 border border-fuchsia-700/40">
                            <h3 class="text-lg font-bold text-white mb-3 text-center">
                                Input Element
                            </h3>
                            <p class="text-sm text-purple-300/70 text-center mb-4">
                                Type in the input field
                            </p>
                            <input 
                                class="input w-full mb-4 bg-purple-950/60 border-purple-700/50 text-white placeholder-purple-500" 
                                placeholder="Type something..."
                                onkeydown={(e) => lastInputKey = e.key}
                            />
                            <div class="bg-purple-950/50 rounded-xl p-6 min-h-[60px] flex items-center justify-center">
                                {#if lastInputKey}
                                    <p class="text-2xl font-bold text-fuchsia-400">
                                        Last Key: "{lastInputKey}"
                                    </p>
                                {:else}
                                    <p class="text-purple-400/60">Start typing...</p>
                                {/if}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Key Takeaways -->
            <div class="rounded-2xl border border-purple-800/30 bg-purple-900/10 p-8">
                <h2 class="text-2xl font-bold mb-6 text-center text-white">
                    Key Takeaways
                </h2>
                <div class="grid md:grid-cols-2 gap-4 text-purple-200/70">
                    <div class="flex gap-3">
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Inline Handlers</h3>
                            <p class="text-sm">Use <code class="code">onclick={`{}`}</code> for simple actions</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Function Handlers</h3>
                            <p class="text-sm">Pass functions like <code class="code">onclick={`{handleClick}`}</code></p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Event Object</h3>
                            <p class="text-sm">Access event data with <code class="code">(e) => e.key</code></p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Component Events</h3>
                            <p class="text-sm">Pass event handlers as props to child components</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>