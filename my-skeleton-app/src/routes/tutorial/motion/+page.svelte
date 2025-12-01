<script lang="ts">
	import { fade, fly, slide } from 'svelte/transition';
	import { Progress } from '@skeletonlabs/skeleton-svelte';
	import { Tween, Spring } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';
	import { flip } from 'svelte/animate';

	let checkboxVisible = $state(true);
	let flyVisible = $state(true);
	let typewriterVisible = $state(false);
	let status = $state('waiting...');
	let statusVisible = $state(true);
	let items = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
	let showItems = $state(true);
	let i = $state(5);

	let progress = $state(
		new Tween(0, {
			duration: 400,
			easing: cubicOut
		})
	);

	let coords = new Spring(
		{ x: 50, y: 50 },
		{
			stiffness: 0.1,
			damping: 0.25
		}
	);

	let size = new Spring(10);

	function typewriter(node: HTMLElement, { speed = 1 }) {
		const valid = node.childNodes.length === 1 && node.childNodes[0].nodeType === Node.TEXT_NODE;

		if (!valid) {
			throw new Error(`This transition only works on elements with a single text node child`);
		}

		const text = node.textContent;
		const duration = text.length / (speed * 0.01);

		return {
			duration,
			tick: (t: number) => {
				const i = Math.trunc(text.length * t);
				node.textContent = text.slice(0, i);
			}
		};
	}

	let todos = $state([
		{ id: 1, text: 'Learn Svelte', completed: false },
		{ id: 2, text: 'Build a Svelte app', completed: false },
		{ id: 3, text: 'Master Svelte transitions', completed: false },
		{ id: 4, text: 'Contribute to Svelte community', completed: false },
		{ id: 5, text: 'Explore SvelteKit', completed: false }
	]);

	function shuffle() {
		todos = todos.sort(() => Math.random() - 0.5);
	}
</script>

<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50 py-12 px-4">
	<div class="max-w-7xl mx-auto">
		<!-- Hero Section -->
		<div class="text-center mb-12">
			<h1 class="text-5xl font-bold mb-4">
				<span class="bg-gradient-to-r from-primary-600 via-secondary-600 to-tertiary-600 bg-clip-text text-transparent">
					Motion & Animations
				</span>
				<span class="text-surface-900"> in Svelte</span>
			</h1>
			<p class="text-xl text-surface-800 max-w-3xl mx-auto leading-relaxed">
				Learn transitions, animations, tweens, and springs for smooth user experiences
			</p>
		</div>

		<!-- What You'll Learn Section -->
		<div class="mb-12">
			<div class="card variant-ghost-surface p-6">
				<h2 class="text-2xl font-bold mb-4 text-center text-surface-900">What You'll Learn 🎯</h2>
				<div class="grid md:grid-cols-4 gap-4 text-surface-800">
					<div class="text-center">
						<div class="text-3xl mb-2">✨</div>
						<h3 class="font-semibold mb-1">Transitions</h3>
						<p class="text-sm">fade, fly, slide effects</p>
					</div>
					<div class="text-center">
						<div class="text-3xl mb-2">🔄</div>
						<h3 class="font-semibold mb-1">Animations</h3>
						<p class="text-sm">List animations with flip</p>
					</div>
					<div class="text-center">
						<div class="text-3xl mb-2">📊</div>
						<h3 class="font-semibold mb-1">Tweens</h3>
						<p class="text-sm">Smooth value interpolation</p>
					</div>
					<div class="text-center">
						<div class="text-3xl mb-2">🎯</div>
						<h3 class="font-semibold mb-1">Springs</h3>
						<p class="text-sm">Physics-based motion</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Demo Sections -->
		<div class="space-y-8">
			<!-- Transitions Demo -->
			<div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
				<div class="mb-6">
					<h2 class="text-2xl font-bold text-surface-900">
						<span class="text-3xl mr-2">✨</span>
						Transitions: Fade & Fly
					</h2>
					<p class="text-surface-700 mt-2">
						Toggle the checkboxes to see fade and fly transitions
					</p>
				</div>
				<div class="bg-white/50 rounded-2xl p-6">
					<div class="grid md:grid-cols-2 gap-6">
						<div>
							<label class="flex items-center gap-2 mb-4 cursor-pointer">
								<input type="checkbox" class="checkbox" bind:checked={checkboxVisible} />
								<span class="text-surface-900 font-semibold">Fade Transition</span>
							</label>
							<div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-4 min-h-[450px] flex items-center justify-center">
								{#if checkboxVisible}
									<img
										src="/pink_desert.jpg"
										alt="The Pink Desert"
										class="h-[400px] rounded-lg shadow-lg"
										transition:fade
									/>
								{:else}
									<p class="text-surface-700">Toggle to see image</p>
								{/if}
							</div>
						</div>
						<div>
							<label class="flex items-center gap-2 mb-4 cursor-pointer">
								<input type="checkbox" class="checkbox" bind:checked={flyVisible} />
								<span class="text-surface-900 font-semibold">Fly Transition</span>
							</label>
							<div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-4 min-h-[450px] flex items-center justify-center">
								{#if flyVisible}
									<img
										src="/campsite.jpg"
										alt="The Pink Campsite"
										class="h-[400px] rounded-lg shadow-lg"
										in:fly={{ y: 200, duration: 2000 }}
										out:fade
									/>
								{:else}
									<p class="text-surface-700">Toggle to see image</p>
								{/if}
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Animate Flip Demo -->
			<div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
				<div class="mb-6">
					<h2 class="text-2xl font-bold text-surface-900">
						<span class="text-3xl mr-2">🔄</span>
						Animations: FLIP Technique
					</h2>
					<p class="text-surface-700 mt-2">
						Shuffle the list to see smooth animations using the FLIP technique
					</p>
				</div>
				<div class="bg-white/50 rounded-2xl p-6">
					<div class="flex flex-col items-center gap-4">
						<button class="btn variant-filled-primary !text-surface-900 btn-lg" type="button" onclick={shuffle}>
							🔀 Shuffle Todos
						</button>
						<ul class="w-full max-w-md space-y-2">
							{#each todos as todo (todo.id)}
								<li class="bg-gradient-to-r from-primary-100 to-secondary-100 rounded-lg border-2 border-primary-300 p-4 shadow-md" animate:flip={{ duration: 600 }}>
									<span class="text-surface-900 font-medium">{todo.text}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</div>

			<!-- Custom Transitions & Events -->
			<div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
				<div class="mb-6">
					<h2 class="text-2xl font-bold text-surface-900">
						<span class="text-3xl mr-2">⌨️</span>
						Custom Transitions & Events
					</h2>
					<p class="text-surface-700 mt-2">
						Explore custom typewriter effect, transition events, and slide animations
					</p>
				</div>
				<div class="bg-white/50 rounded-2xl p-6">
					<div class="space-y-6">
						<!-- Typewriter Effect -->
						<div>
							<label class="flex items-center gap-2 mb-4 cursor-pointer">
								<input type="checkbox" class="checkbox" bind:checked={typewriterVisible} />
								<span class="text-surface-900 font-semibold">Typewriter Effect</span>
							</label>
							<div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6 min-h-[60px] flex items-center justify-center">
								{#if typewriterVisible}
									<p class="text-surface-900 text-lg font-medium" transition:typewriter={{ speed: 2 }}>
										The quick brown fox jumps over the lazy dog
									</p>
								{:else}
									<p class="text-surface-700">Toggle to see typewriter effect</p>
								{/if}
							</div>
						</div>

						<!-- Transition Events -->
						<div>
							<label class="flex items-center gap-2 mb-4 cursor-pointer">
								<input type="checkbox" class="checkbox" bind:checked={statusVisible} />
								<span class="text-surface-900 font-semibold">Transition Events</span>
							</label>
							<div class="bg-gradient-to-br from-secondary-50 to-tertiary-50 rounded-xl p-6 min-h-[100px]">
								<div class="mb-4 bg-white/70 rounded-lg p-3">
									<p class="text-surface-900 font-semibold text-center">
										Status: <span class="text-secondary-600">{status}</span>
									</p>
								</div>
								{#if statusVisible}
									<p
										class="bg-primary-100 border-2 border-primary-300 rounded-lg p-4 text-surface-900 font-medium text-center"
										transition:fly={{ x: 400, duration: 1000 }}
										onintrostart={() => (status = 'intro started')}
										onoutrostart={() => (status = 'outro started')}
										onintroend={() => (status = 'intro ended')}
										onoutroend={() => (status = 'outro ended')}
									>
										Flies in and out 🚀
									</p>
								{/if}
							</div>
						</div>

						<!-- Slide Transition -->
						<div>
							<div class="flex items-center gap-4 mb-4">
								<label class="flex items-center gap-2 cursor-pointer">
									<input type="checkbox" class="checkbox" bind:checked={showItems} />
									<span class="text-surface-900 font-semibold">Show List</span>
								</label>
								<div class="flex-1">
									<div class="text-surface-900 text-sm mb-1">
										Items: <span class="font-semibold text-primary-600">{i}</span>
									</div>
									<input type="range" class="range w-full" bind:value={i} max="10" aria-label="Number of items" />
								</div>
							</div>
							<div class="bg-gradient-to-br from-tertiary-50 to-primary-50 rounded-xl p-6 min-h-[200px]">
								{#if showItems}
									<div class="space-y-1">
										{#each items.slice(0, i) as item}
											<div class="bg-white/80 border-l-4 border-tertiary-500 p-3 text-center text-surface-900 font-medium" transition:slide|global>
												{item}
											</div>
										{/each}
									</div>
								{:else}
									<p class="text-surface-700 text-center">Toggle to see sliding items</p>
								{/if}
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Tweens & Springs -->
			<div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
				<div class="mb-6">
					<h2 class="text-2xl font-bold text-surface-900">
						<span class="text-3xl mr-2">📊</span>
						Tweens & Springs
					</h2>
					<p class="text-surface-700 mt-2">
						Smooth value interpolation and physics-based motion
					</p>
				</div>
				<div class="bg-white/50 rounded-2xl p-6">
					<div class="grid md:grid-cols-2 gap-6">
						<!-- Tween Progress Bar -->
						<div>
							<div class="mb-4">
								<h3 class="text-surface-900 font-bold mb-2">Tween Progress</h3>
								<div class="bg-surface-100 rounded-full h-8 overflow-hidden border-2 border-surface-300">
									<div
										class="h-full bg-gradient-to-r from-secondary-500 to-primary-500 flex items-center justify-center text-surface-900 font-bold text-sm transition-all"
										style="width: {progress.current}%"
									>
										{Math.round(progress.current)}%
									</div>
								</div>
							</div>
							<div class="grid grid-cols-5 gap-2">
								<button class="btn variant-filled-secondary !text-surface-900" onclick={() => progress.set(0)}>0%</button>
								<button class="btn variant-filled-secondary !text-surface-900" onclick={() => progress.set(25)}>25%</button>
								<button class="btn variant-filled-secondary !text-surface-900" onclick={() => progress.set(50)}>50%</button>
								<button class="btn variant-filled-secondary !text-surface-900" onclick={() => progress.set(75)}>75%</button>
								<button class="btn variant-filled-secondary !text-surface-900" onclick={() => progress.set(100)}>100%</button>
							</div>
						</div>

						<!-- Spring SVG -->
						<div>
							<h3 class="text-surface-900 font-bold mb-2">Spring Physics</h3>
							<div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-4 border-2 border-surface-300">
								<svg
									viewBox="0 0 400 300"
									class="w-full h-64"
									onmousemove={(e) => {
										const svg = e.currentTarget;
										const pt = svg.createSVGPoint();
										pt.x = e.clientX;
										pt.y = e.clientY;
										const ctm = svg.getScreenCTM();
										if (ctm) {
											const svgP = pt.matrixTransform(ctm.inverse());
											coords.target = { x: svgP.x, y: svgP.y };
										}
									}}
									onmousedown={() => (size.target = 30)}
									onmouseup={() => (size.target = 10)}
									role="presentation"
								>
									<circle cx={coords.current.x} cy={coords.current.y} r={size.current} fill="url(#circleGradient)" />
									<defs>
										<radialGradient id="circleGradient">
											<stop offset="0%" style="stop-color: #f472b6; stop-opacity: 1" />
											<stop offset="100%" style="stop-color: #ec4899; stop-opacity: 0.8" />
										</radialGradient>
									</defs>
								</svg>
							</div>
							<div class="mt-4 space-y-3">
								<div>
									<div class="text-surface-900 text-sm font-medium mb-1">
										Stiffness: <span class="text-primary-600">{coords.stiffness}</span>
									</div>
									<input type="range" class="range w-full" bind:value={coords.stiffness} min="0.01" max="1" step="0.01" aria-label="Spring stiffness" />
								</div>
								<div>
									<div class="text-surface-900 text-sm font-medium mb-1">
										Damping: <span class="text-secondary-600">{coords.damping}</span>
									</div>
									<input type="range" class="range w-full" bind:value={coords.damping} min="0.01" max="1" step="0.01" aria-label="Spring damping" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Key Takeaways -->
			<div class="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl p-8 border-2 border-primary-300 shadow-xl">
				<h2 class="text-2xl font-bold text-surface-900 mb-4">
					<span class="text-3xl mr-2">🎯</span>
					Key Takeaways
				</h2>
				<ul class="space-y-3 text-surface-800">
					<li class="flex items-start gap-3">
						<span class="text-primary-600 font-bold">•</span>
						<span>Use <code class="bg-white px-2 py-1 rounded">transition:fade</code>, <code class="bg-white px-2 py-1 rounded">transition:fly</code>, and <code class="bg-white px-2 py-1 rounded">transition:slide</code> for element entry/exit animations</span>
					</li>
					<li class="flex items-start gap-3">
						<span class="text-secondary-600 font-bold">•</span>
						<span>Add <code class="bg-white px-2 py-1 rounded">animate:flip</code> to list items for smooth reordering animations</span>
					</li>
					<li class="flex items-start gap-3">
						<span class="text-tertiary-600 font-bold">•</span>
						<span>Use <code class="bg-white px-2 py-1 rounded">Tween</code> for smooth number interpolation with easing functions</span>
					</li>
					<li class="flex items-start gap-3">
						<span class="text-primary-600 font-bold">•</span>
						<span>Use <code class="bg-white px-2 py-1 rounded">Spring</code> for physics-based motion with stiffness and damping</span>
					</li>
					<li class="flex items-start gap-3">
						<span class="text-secondary-600 font-bold">•</span>
						<span>Create custom transitions by returning CSS and tick functions</span>
					</li>
					<li class="flex items-start gap-3">
						<span class="text-tertiary-600 font-bold">•</span>
						<span>Transition events (<code class="bg-white px-2 py-1 rounded">onintrostart</code>, <code class="bg-white px-2 py-1 rounded">onoutroend</code>, etc.) let you track animation lifecycle</span>
					</li>
				</ul>
			</div>
		</div>
	</div>
</div>
