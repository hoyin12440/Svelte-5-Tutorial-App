<script lang="ts">
    import { marked } from "marked";
    import InsecureQuestion from "$lib/components/CodeBlock/InsecureQuestion.svelte";

    let name = $state('world')
    let markdownToShow = $state(`Here is *italics* and **bold** \n\n - And a list item \n\n - Another list item`)

    let scoops = $state(1)
    let availableFlavors = $state(['Vanilla', 'Chocolate', 'Strawberry'])
    let flavors = $state([] as string[])
</script>

<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50 py-12 px-4">
    <div class="max-w-6xl mx-auto">
        <!-- Hero Section -->
        <div class="text-center mb-12">
            <h1 class="text-5xl font-bold mb-4">
                <span class="bg-gradient-to-r from-primary-600 via-secondary-600 to-tertiary-600 bg-clip-text text-transparent">
                    Bindings
                </span>
                <span class="text-surface-900"> in Svelte</span>
            </h1>
            <p class="text-xl text-surface-800 max-w-3xl mx-auto leading-relaxed">
                Learn two-way data binding with form elements using <code class="code">bind:</code>
            </p>
        </div>

        <!-- What You'll Learn Section -->
        <div class="mb-12">
            <div class="card variant-ghost-surface p-6">
                <h2 class="text-2xl font-bold mb-4 text-center text-surface-900">What You'll Learn 🎯</h2>
                <div class="grid md:grid-cols-3 gap-4 text-surface-800">
                    <div class="text-center">
                        <div class="text-3xl mb-2">📝</div>
                        <h3 class="font-semibold mb-1">Text Inputs</h3>
                        <p class="text-sm">Bind text and textarea values</p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">🔘</div>
                        <h3 class="font-semibold mb-1">Form Controls</h3>
                        <p class="text-sm">Radio buttons, checkboxes, selects</p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">🔄</div>
                        <h3 class="font-semibold mb-1">Two-Way Binding</h3>
                        <p class="text-sm">Automatic sync between UI and state</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Demo Sections -->
        <div class="space-y-8">
            <!-- Text Input Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">📝</span>
                        Text Input Binding
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Type in the input to see the greeting update automatically
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="space-y-6">
                        <div class="flex flex-col items-center gap-4">
                            <label class="text-surface-900 font-semibold">
                                Enter your name:
                            </label>
                            <input 
                                class="input w-full max-w-md text-center text-surface-700" 
                                type="text" 
                                bind:value={name}
                                placeholder="Type your name..."
                            />
                        </div>
                        <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 text-center">
                            <h1 class="text-4xl font-bold text-surface-900">Hello {name}!</h1>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Textarea & HTML Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">📄</span>
                        Textarea Binding with Markdown
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Edit the markdown to see the rendered HTML update
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="grid md:grid-cols-2 gap-6">
                        <div>
                            <h3 class="text-lg font-bold text-surface-900 mb-3">Markdown Input</h3>
                            <textarea 
                                class="textarea w-full h-64 text-surface-700" 
                                bind:value={markdownToShow}
                                placeholder="Type markdown here..."
                            ></textarea>
                        </div>
                        <div>
                            <h3 class="text-lg font-bold text-surface-900 mb-3">Rendered Output</h3>
                            <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 h-64 overflow-auto">
                                <div class="prose prose-sm max-w-none text-surface-700">{@html marked(markdownToShow)}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Range Input Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">🎚️</span>
                        Number & Range Binding
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Change the value using either the number input or the slider
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="flex flex-col items-center gap-6">
                        <div class="flex items-center gap-4 text-surface-700">
                            <label class="text-surface-900 font-semibold">Scoops:</label>
                            <input 
                                type="number" 
                                bind:value={scoops} 
                                class="input w-24" 
                                min="1" 
                                max="3"
                            />
                        </div>
                        <input 
                            type="range" 
                            bind:value={scoops} 
                            class="range w-full max-w-md" 
                            min="1" 
                            max="3" 
                            step="1"
                        />
                        <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 text-center">
                            <p class="text-3xl font-bold text-primary-600">{scoops}</p>
                            <p class="text-surface-700 mt-2">Scoop{scoops > 1 ? 's' : ''} selected</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Ice Cream Form Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">🍦</span>
                        Ice Cream Selection Form
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Try different combinations of radio buttons, checkboxes, and select
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <form class="space-y-6">
                        <!-- Radio Buttons -->
                        <div>
                            <h3 class="text-lg font-bold text-surface-900 mb-3">Number of Scoops</h3>
                            <div class="flex gap-6">
                                {#each [1, 2, 3] as scoopNum}
                                    <label class="label flex items-center gap-2 cursor-pointer">
                                        <input 
                                            class="radio" 
                                            type="radio" 
                                            value={scoopNum} 
                                            bind:group={scoops}
                                        />
                                        <span class="text-surface-800">{scoopNum} Scoop{scoopNum > 1 ? 's' : ''}</span>
                                    </label>
                                {/each}
                            </div>
                        </div>

                        <!-- Checkboxes -->
                        <div>
                            <h3 class="text-lg font-bold text-surface-900 mb-3">Select Flavors</h3>
                            <div class="flex flex-wrap gap-4">
                                {#each availableFlavors as flavor}
                                    <label class="label flex items-center gap-2 cursor-pointer">
                                        <input 
                                            class="checkbox" 
                                            type="checkbox" 
                                            value={flavor} 
                                            bind:group={flavors}
                                        />
                                        <span class="text-surface-800">{flavor}</span>
                                    </label>
                                {/each}
                            </div>
                        </div>

                        <!-- Validation Messages -->
                        {#if flavors.length === 0}
                            <div class="bg-error-50 border border-error-300 rounded-lg p-4">
                                <p class="text-error-700 font-semibold">⚠️ You must select at least one flavor!</p>
                            </div>
                        {:else if flavors.length > scoops}
                            <div class="bg-warning-50 border border-warning-300 rounded-lg p-4">
                                <p class="text-warning-700 font-semibold">⚠️ You can only select {scoops} flavor{scoops > 1 ? 's' : ''}!</p>
                            </div>
                        {/if}

                        <!-- Multi-Select -->
                        <div>
                            <h3 class="text-lg font-bold text-surface-900 mb-3">Alternative: Multi-Select</h3>
                            <select class="select w-full !text-surface-900" multiple bind:value={flavors}>
                                {#each availableFlavors as flavor}
                                    <option value={flavor} class="!text-surface-900">{flavor}</option>
                                {/each}
                            </select>
                        </div>

                        <!-- Order Summary -->
                        {#if flavors.length > 0 && flavors.length <= scoops}
                            <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 text-center">
                                <p class="text-2xl font-bold text-surface-900">
                                    Your Order: {scoops} scoop{scoops > 1 ? 's' : ''} of {flavors.join(', ')}
                                </p>
                            </div>
                        {/if}
                    </form>
                </div>
            </div>

            <!-- Security Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">🔒</span>
                        Security: HTML Injection Demo
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Understanding the risks of <code class="code">@html</code> directive
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <InsecureQuestion />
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
                            <h3 class="font-semibold mb-1">Two-Way Binding</h3>
                            <p class="text-sm">Use <code class="code">bind:value</code> for automatic synchronization</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Group Binding</h3>
                            <p class="text-sm">Use <code class="code">bind:group</code> for radio/checkbox groups</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Multiple Inputs</h3>
                            <p class="text-sm">Bind the same value to different input types</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">HTML Safety</h3>
                            <p class="text-sm">Be careful with <code class="code">@html</code> to avoid XSS attacks</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
