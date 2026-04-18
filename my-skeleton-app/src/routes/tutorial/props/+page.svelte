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

<div class="min-h-screen bg-[#0c0916] text-white py-12 px-4">
    <div class="max-w-6xl mx-auto">
        <!-- Hero Section -->
        <div class="text-center mb-12">
            <h1 class="text-5xl font-bold mb-4">
                <span class="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                    Props
                </span>
                <span class="text-white"> in Svelte 5</span>
            </h1>
            <p class="text-xl text-purple-200/70 max-w-3xl mx-auto leading-relaxed">
                Learn how to pass data between components using <code class="code">$props()</code> rune
            </p>
        </div>

        <!-- What You'll Learn Section -->
        <div class="mb-12">
            <div class="rounded-2xl border border-purple-800/30 bg-purple-900/10 p-6">
                <h2 class="text-2xl font-bold mb-4 text-center text-white">What You'll Learn</h2>
                <div class="grid md:grid-cols-3 gap-4 text-purple-200/70">
                    <div class="text-center">
                        <div class="text-3xl mb-2"></div>
                        <h3 class="font-semibold mb-1">Declaring Props</h3>
                        <p class="text-sm">Use <code class="code">$props()</code> to receive data</p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2"></div>
                        <h3 class="font-semibold mb-1">Default Values</h3>
                        <p class="text-sm">Set fallback values with destructuring</p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2"></div>
                        <h3 class="font-semibold mb-1">Passing Data</h3>
                        <p class="text-sm">Send props from parent to child</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Demo Sections -->
        <div class="space-y-8">
            <!-- Child Component Code -->
            <div class="rounded-3xl p-8 border border-purple-800/30 bg-white/[0.03] shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-white">
                        Child Component Example
                    </h2>
                    <p class="text-purple-200/70 mt-2">
                        This is how you declare props in a child component using <code class="code">$props()</code>
                    </p>
                </div>
                <div class="rounded-2xl p-6 bg-purple-950/40">
                    <CodeBlock code={exampleHtml} lang="html" />
                </div>
            </div>

            <!-- Parent Component Code -->
            <div class="rounded-3xl p-8 border border-purple-800/30 bg-white/[0.03] shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-white">
                        Parent Component Example
                    </h2>
                    <p class="text-purple-200/70 mt-2">
                        Pass props to child components from the parent
                    </p>
                </div>
                <div class="rounded-2xl p-6 bg-purple-950/40">
                    <CodeBlock code={parentExample} lang="html" />
                </div>
            </div>

            <!-- Interactive Demo -->
            <div class="rounded-3xl p-8 border border-purple-800/30 bg-white/[0.03] shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-white">
                        Try It Yourself!
                    </h2>
                    <p class="text-purple-200/70 mt-2">
                        Change the input to see how props work in real-time
                    </p>
                </div>
                <div class="rounded-2xl p-6 bg-purple-950/40">
                    <div class="space-y-6">
                        <!-- Input Section -->
                        <div class="flex flex-col items-center gap-4">
                            <label class="text-white font-semibold">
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
                            <div class="rounded-2xl p-6 border border-violet-700/40 bg-violet-900/10">
                                <h3 class="text-lg font-bold mb-3 text-white text-center">
                                    With Custom Prop
                                </h3>
                                <div class="bg-violet-900/15 rounded-xl p-6 text-center text-purple-200">
                                    {#if customName}
                                        <Child name={customName} />
                                    {:else}
                                        <Child {name} />
                                    {/if}
                                </div>
                                <p class="text-sm text-purple-400/70 text-center mt-3">
                                    {customName ? `Prop: "${customName}"` : `Prop: "${name}"`}
                                </p>
                            </div>

                            <!-- Default Value -->
                            <div class="rounded-2xl p-6 border border-fuchsia-700/40 bg-fuchsia-900/10">
                                <h3 class="text-lg font-bold mb-3 text-white text-center">
                                    Default Value
                                </h3>
                                <div class="bg-violet-900/15 rounded-xl p-6 text-center text-purple-200">
                                    <Child />
                                </div>
                                <p class="text-sm text-purple-400/70 text-center mt-3">
                                    No prop passed (uses "Jacky")
                                </p>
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
                            <h3 class="font-semibold mb-1 text-white">Modern Syntax</h3>
                            <p class="text-sm">Use <code class="code">$props()</code> instead of <code class="code">export let</code></p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Type Safety</h3>
                            <p class="text-sm">Destructuring provides better TypeScript support</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Default Values</h3>
                            <p class="text-sm">Set fallbacks with <code class="code">{`{ name = 'default' }`}</code></p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        
                        <div>
                            <h3 class="font-semibold mb-1 text-white">Clean Code</h3>
                            <p class="text-sm">More explicit and easier to understand</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>