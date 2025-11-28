<script lang="ts">
    import Counter from '$lib/components/CodeBlock/Counter.svelte';
    import { counter } from '$lib/global/globalState.svelte';
    import { faker } from '@faker-js/faker';
    import { Switch } from '@skeletonlabs/skeleton-svelte';
    import { getRandomNumber } from '$lib/utils/delayFunction';
    import { ProgressRing } from '@skeletonlabs/skeleton-svelte';

    let visibleState = $state(false);
    let promise = $state(getRandomNumber(1, 100));

    const twentyFiveAvatars = [...Array(25)].map(() => {
        const fullName = faker.person.fullName()
        const avatarUrl = faker.image.avatar()
        return {fullName, avatarUrl}
	});

    function reloadPromise() {
        promise = getRandomNumber(1, 100);
    }
</script>

<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50 py-12 px-4">
    <div class="max-w-6xl mx-auto">
        <!-- Hero Section -->
        <div class="text-center mb-12">
            <h1 class="text-5xl font-bold mb-4">
                <span class="bg-gradient-to-r from-primary-600 via-secondary-600 to-tertiary-600 bg-clip-text text-transparent">
                    Logic & Control Flow
                </span>
            </h1>
            <p class="text-xl text-surface-800 max-w-3xl mx-auto leading-relaxed">
                Master conditional rendering, loops, and async patterns in Svelte
            </p>
        </div>

        <!-- What You'll Learn Section -->
        <div class="mb-12">
            <div class="card variant-ghost-surface p-6">
                <h2 class="text-2xl font-bold mb-4 text-center text-surface-900">What You'll Learn 🎯</h2>
                <div class="grid md:grid-cols-3 gap-4 text-surface-800">
                    <div class="text-center">
                        <div class="text-3xl mb-2">🔀</div>
                        <h3 class="font-semibold mb-1">Conditionals</h3>
                        <p class="text-sm">Show/hide content with <code class="code">{`{#if}`}</code></p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">🔄</div>
                        <h3 class="font-semibold mb-1">Loops</h3>
                        <p class="text-sm">Iterate with <code class="code">{`{#each}`}</code></p>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl mb-2">⏳</div>
                        <h3 class="font-semibold mb-1">Async</h3>
                        <p class="text-sm">Handle promises with <code class="code">{`{#await}`}</code></p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Demo Sections -->
        <div class="space-y-8">
            <!-- Conditional Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">🔀</span>
                        Conditional Rendering with <code class="code">{`{#if}`}</code>
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Click the counter to see conditional messages appear
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="text-center space-y-4">
                        <div class="w-64 mx-auto">
                            <Counter />
                        </div>
                        
                        <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 min-h-[80px] flex items-center justify-center">
                            {#if counter.count === 0}
                                <p class="text-surface-700">👆 Click the button to start counting!</p>
                            {:else if counter.count < 10}
                                <p class="text-primary-700 font-semibold">Keep going! ({counter.count}/10)</p>
                            {:else if counter.count === 10}
                                <p class="text-secondary-700 font-semibold text-xl">🎉 You reached 10!</p>
                            {:else}
                                <p class="text-tertiary-700 font-semibold text-xl">✨ {counter.count} is greater than 10!</p>
                            {/if}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Each Loop Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">🔄</span>
                        Loop Through Data with <code class="code">{`{#each}`}</code>
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Toggle the switch to show/hide 25 randomly generated avatars
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="space-y-6">
                        <!-- Toggle Switch -->
                        <div class="flex items-center justify-center gap-4 mb-6">
                            <span class="text-surface-900 font-semibold">
                                {visibleState ? '👁️ Visible' : '🙈 Hidden'}
                            </span>
                            <Switch 
                                name="avatarsSwitch" 
                                checked={visibleState} 
                                onCheckedChange={(e) => visibleState = !visibleState} 
                            />
                        </div>

                        <!-- Conditional Content -->
                        {#if visibleState}
                            <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6">
                                <p class="text-surface-900 font-semibold mb-4 text-center">
                                    Showing {twentyFiveAvatars.length} avatars
                                </p>
                                <div class="flex flex-wrap justify-center gap-4">
                                    {#each twentyFiveAvatars as avatar}
                                        <div class="flex flex-col items-center gap-2 p-3 bg-white/50 rounded-lg hover:bg-white/80 transition-all">
                                            <img 
                                                src={avatar.avatarUrl} 
                                                alt={avatar.fullName} 
                                                class="h-16 w-16 rounded-full border-2 border-primary-500 shadow-lg"
                                            />
                                            <p class="text-sm font-medium text-surface-800 text-center max-w-[100px] truncate">
                                                {avatar.fullName}
                                            </p>
                                        </div>
                                    {/each}
                                </div>
                            </div>
                        {:else}
                            <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 text-center py-12">
                                <div class="text-6xl mb-4">🙈</div>
                                <p class="text-surface-700 text-lg">
                                    Toggle the switch to see avatars
                                </p>
                            </div>
                        {/if}
                    </div>
                </div>
            </div>

            <!-- Await Block Demo -->
            <div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-surface-900">
                        <span class="text-3xl mr-2">⏳</span>
                        Handle Promises with <code class="code">{`{#await}`}</code>
                    </h2>
                    <p class="text-surface-700 mt-2">
                        Click the button to fetch a random number asynchronously
                    </p>
                </div>
                <div class="bg-white/50 rounded-2xl p-6">
                    <div class="text-center space-y-6">
                        <button 
                            class="btn variant-filled-primary btn-lg !text-surface-700"
                            onclick={reloadPromise}
                        >
                            🎲 Get Random Number
                        </button>

                        <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 min-h-[120px] flex items-center justify-center">
                            {#await promise}
                                <div class="flex flex-col items-center gap-4">
                                    <ProgressRing 
                                        value={null} 
                                        size="size-14" 
                                        meterStroke="stroke-tertiary-600-400" 
                                        trackStroke="stroke-tertiary-50-950" 
                                    />
                                    <p class="text-surface-700">Loading random number...</p>
                                </div>
                            {:then number}
                                <div class="flex flex-col items-center gap-2">
                                    <div class="text-6xl font-bold text-primary-600">
                                        {number}
                                    </div>
                                    <p class="text-surface-700">
                                        Random number between 1-100
                                    </p>
                                </div>
                            {:catch error}
                                <div class="flex flex-col items-center gap-2">
                                    <div class="text-4xl">❌</div>
                                    <p class="text-error-700">Error: {error.message}</p>
                                </div>
                            {/await}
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
                            <h3 class="font-semibold mb-1">If/Else Blocks</h3>
                            <p class="text-sm">Use <code class="code">{`{#if}`}</code>, <code class="code">{`:else if}`}</code>, and <code class="code">{`:else}`}</code> for conditions</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Each Loops</h3>
                            <p class="text-sm">Iterate arrays with <code class="code">{`{#each items as item}`}</code></p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Await Blocks</h3>
                            <p class="text-sm">Handle loading, success, and error states elegantly</p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                        <span class="text-2xl">✅</span>
                        <div>
                            <h3 class="font-semibold mb-1">Reactive Logic</h3>
                            <p class="text-sm">All logic blocks update automatically with state changes</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>