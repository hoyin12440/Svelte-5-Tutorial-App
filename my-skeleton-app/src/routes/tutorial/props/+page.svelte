<script lang="ts">
    import Child from '$lib/components/CodeBlock/Child.svelte'
    import CodeBlock from '$lib/components/CodeBlock/CodeBlock.svelte';

    let name = "Svelte"
    let customName = $state("")

    const exampleHtml = `<${'script'} lang='ts'>
    let { name = 'Thor' } = $props()
</${'script'}>

<p>Hello {name}!</p>`

    const parentExample = `<${'script'} lang='ts'>
    import Child from './Child.svelte'
    let name = "Svelte"
</${'script'}>

<Child {name} />
<Child /> <!-- Uses default value -->`
</script>

<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50 py-12 px-4">
    <div class="max-w-6xl mx-auto">
        <!-- Hero Section -->
        <div class="text-center mb-12">
            <h1 class="text-5xl font-bold mb-4">
                <span class="bg-gradient-to-r from-primary-600 via-secondary-600 to-tertiary-600 bg-clip-text text-transparent">
                    Props
                </span>
                <span class="text-surface-900"> in Svelte 5</span>
            </h1>
            <p class="text-xl text-surface-800 max-w-3xl mx-auto leading-relaxed">
                Learn how to pass data between components using <code class="code">$props()</code> rune
            </p>
        </div>

        <!-- What You'll Learn Section -->
        <div class="mb-12">
            <div class="card variant-ghost-surface p-6">
                <h2 class="text-2xl font-bold mb-4 text-center text-surface-900">What You'll Learn 🎯</h2>
                <div class="grid md:grid-cols-3 gap-4 text-surface-800">
                    <div class="text-center">
                        <div class="text-3xl mb-2">📦</div>
                        <h3 class="font-semibold mb-1">Declaring Props</h3>
                        <p class="text-sm">Use <code class="code">$props()</code> to receive data</p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">⚙️</div>
                        <h3 class="font-semibold mb-1">Default Values</h3>
                        <p class="text-sm">Set fallback values with destructuring</p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">🔄</div>
                        <h3 class="font-semibold mb-1">Passing Data</h3>
                        <p class="text-sm">Send props from parent to child</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Demo Sections -->
        <div class="space-y-8">
            <!-- Child Component Code -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">📝</span>
                        Child Component Example
                    </h2>
                    <p class="text-surface-700 mt-2">
                        This is how you declare props in a child component using <code class="code">$props()</code>
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <CodeBlock code={exampleHtml} lang="html" />
                </div>
            </div>

            <!-- Parent Component Code -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">👨‍👧</span>
                        Parent Component Example
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Pass props to child components from the parent
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <CodeBlock code={parentExample} lang="html" />
                </div>
            </div>

            <!-- Interactive Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">🎮</span>
                        Try It Yourself!
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Change the input to see how props work in real-time
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="space-y-6">
                        <!-- Input Section -->
                        <div class="flex flex-col items-center gap-4">
                            <label class="text-surface-900 font-semibold">
                                Enter a name to pass as prop:
                            </label>
                            <input 
                                type="text" 
                                bind:value={customName}
                                placeholder="Type a name..."
                                class="input w-full max-w-md text-center"
                            />
                        </div>

                        <!-- Results Section -->
                        <div class="grid md:grid-cols-2 gap-6">
                            <!-- With Prop -->
                            <div class="card p-6 variant-ghost-primary">
                                <h3 class="text-lg font-bold mb-3 text-surface-900 text-center">
                                    With Custom Prop
                                </h3>
                                <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 text-center text-surface-700">
                                    {#if customName}
                                        <Child name={customName} />
                                    {:else}
                                        <Child {name} />
                                    {/if}
                                </div>
                                <p class="text-sm text-surface-700 text-center mt-3">
                                    {customName ? `Prop: "${customName}"` : `Prop: "${name}"`}
                                </p>
                            </div>

                            <!-- Default Value -->
                            <div class="card p-6 variant-ghost-secondary">
                                <h3 class="text-lg font-bold mb-3 text-surface-900 text-center">
                                    Default Value
                                </h3>
                                <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 text-center text-surface-700">
                                    <Child />
                                </div>
                                <p class="text-sm text-surface-700 text-center mt-3">
                                    No prop passed (uses "Jacky")
                                </p>
                            </div>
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
                            <h3 class="font-semibold mb-1">Modern Syntax</h3>
                            <p class="text-sm">Use <code class="code">$props()</code> instead of <code class="code">export let</code></p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Type Safety</h3>
                            <p class="text-sm">Destructuring provides better TypeScript support</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Default Values</h3>
                            <p class="text-sm">Set fallbacks with <code class="code">{`{ name = 'default' }`}</code></p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Clean Code</h3>
                            <p class="text-sm">More explicit and easier to understand</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>