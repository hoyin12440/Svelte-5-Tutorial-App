<script lang="ts">
	import Counter from '$lib/components/CodeBlock/Counter.svelte';
	import Bigintro from '$lib/components/CodeBlock/Bigintro.svelte';

</script>

<!-- Hero Section with Gradient Background -->
<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50">
	<!-- Hero Section -->
	<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="pt-16 pb-20 text-center">
			<div class="max-w-4xl mx-auto">
				<!-- Welcome Message -->
				<div class="mb-12">
					<Bigintro />
				</div>

				<!-- Main Heading -->
				<h1 class="text-4xl md:text-6xl lg:text-7xl font-extrabold text-surface-900 mb-6">
					<span class="bg-gradient-to-r from-primary-600 via-secondary-600 to-tertiary-600 bg-clip-text text-transparent">
						Svelte 5
					</span>
					<br />
					Tutorial App
				</h1>

			<!-- Subtitle -->
			<p class="text-lg md:text-xl text-surface-800 mb-8 max-w-2xl mx-auto leading-relaxed">
				Learn modern web development with Svelte 5's revolutionary runes system. 
				Interactive tutorials, beautiful UI components, and real-time examples.
			</p>				<!-- Feature Badges -->
				<div class="flex flex-wrap justify-center gap-3 mb-12">
					<span class="badge text-surface-900">🚀 SvelteKit</span>
					<span class="badge text-surface-900">⚡ Svelte 5 Runes</span>
					<span class="badge text-surface-900">🎨 Skeleton UI</span>
					<span class="badge text-surface-900">💨 TailwindCSS</span>
					<span class="badge text-surface-900">📱 Responsive</span>
				</div>

				<!-- Action Buttons -->
				<div class="flex flex-col sm:flex-row gap-4 justify-center mb-16">
					<a href="/tutorial" class="btn btn-lg variant-filled-primary !text-surface-900">
						🚀 Start Learning
					</a>
					<a href="https://github.com/hoyin12440/DWDD3770" target="_blank" class="btn btn-lg variant-ghost-surface !text-surface-900">
						📋 View Source
					</a>
				</div>
			</div>
		</div>

		<!-- Interactive Demo Section -->
		<div class="pb-20">
			<div class="max-w-4xl mx-auto">
				<h2 class="text-3xl font-bold text-center mb-8 text-surface-900">
					Try It Now! 🎯
				</h2>
				
			<div class="bg-surface-50/50 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
				<p class="text-center text-surface-800 mb-6">
					This counter uses Svelte 5's global state management with <code class="code">$state</code>
				</p>
				
				<div class="flex justify-center">
					<Counter />
				</div>
				
				<p class="text-sm text-center text-surface-700 mt-4">
					Try clicking it! The state is shared across the entire app.
				</p>
				</div>
			</div>
		</div>

		<!-- Tutorial Grid -->
		<div class="pb-20">
			<div class="max-w-6xl mx-auto">
				<h2 class="text-3xl font-bold text-center mb-12 text-surface-900">
					What You'll Learn 📚
				</h2>
				
				<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
					<!-- Reactivity Card -->
					<a href="/tutorial/reactivity" class="tutorial-card group">
						<div class="text-3xl mb-4">⚡</div>
						<h3 class="text-xl font-bold mb-2 text-surface-600">Reactivity</h3>
						<p class="text-surface-600 text-sm">Learn <code>$state</code>, <code>$derived</code>, and <code>$effect</code></p>
					</a>

					<!-- Props Card -->
					<a href="/tutorial/props" class="tutorial-card group">
						<div class="text-3xl mb-4">📦</div>
						<h3 class="text-xl font-bold mb-2 text-surface-600">Props</h3>
						<p class="text-surface-600 text-sm">Modern component props with <code>$props()</code></p>
					</a>

					<!-- Logic Card -->
					<a href="/tutorial/logic" class="tutorial-card group">
						<div class="text-3xl mb-4">🔀</div>
						<h3 class="text-xl font-bold mb-2 text-surface-600">Logic</h3>
						<p class="text-surface-600 text-sm">Control flow with <code>{'#if'}</code> and <code>{'#each'}</code></p>
					</a>

					<!-- Events Card -->
					<a href="/tutorial/events" class="tutorial-card group">
						<div class="text-3xl mb-4">🖱️</div>
						<h3 class="text-xl font-bold mb-2 text-surface-600">Events</h3>
						<p class="text-surface-600 text-sm">Handle user interactions and custom events</p>
					</a>

					<!-- Bindings Card -->
					<a href="/tutorial/bindings" class="tutorial-card group">
						<div class="text-3xl mb-4">🔗</div>
						<h3 class="text-xl font-bold mb-2 text-surface-600">Bindings</h3>
						<p class="text-surface-600 text-sm">Two-way data binding with forms</p>
					</a>

					<!-- Classes & Styles Card -->
					<a href="/tutorial/classes-styles" class="tutorial-card group">
						<div class="text-3xl mb-4">💅</div>
						<h3 class="text-xl font-bold mb-2 text-surface-600">Classes & Styles</h3>
						<p class="text-surface-600 text-sm">Dynamic styling and CSS bindings</p>
					</a>

					<!-- Motion Card -->
					<a href="/tutorial/motion" class="tutorial-card group">
						<div class="text-3xl mb-4">🎬</div>
						<h3 class="text-xl font-bold mb-2 text-surface-600">Motion</h3>
						<p class="text-surface-600 text-sm">Transitions, animations, and effects</p>
					</a>

					<!-- Pokemon Card -->
					<a href="/tutorial/pokemon" class="tutorial-card group">
						<div class="text-3xl mb-4">🎮</div>
						<h3 class="text-xl font-bold mb-2 text-surface-600">Pokédex</h3>
						<p class="text-surface-600 text-sm">API fetching, client-side rendering, and data handling</p>
					</a>
				</div>
			</div>
		</div>

		<!-- Auth Section -->
		<div class="pb-20">
			<div class="max-w-2xl mx-auto text-center">
				<h2 class="text-2xl font-bold mb-6 text-surface-900">
					Authentication Demo 🔐
				</h2>
				
			<div class="bg-surface-50/50 backdrop-blur rounded-2xl p-6 border border-surface-300/20">
				<p class="text-surface-800 mb-6">
					Test the authentication system with Kinde Auth
				</p>					<div class="flex flex-wrap justify-center gap-3">
						<a href="/api/auth/login" class="btn variant-filled-primary !text-surface-900">
							🚪 Login
						</a>
						<a href="/api/auth/register" class="btn variant-filled-secondary !text-surface-900">
							📝 Register
						</a>
						<a href="/api/auth/logout" class="btn variant-ghost-surface !text-surface-900">
							🚪 Logout
						</a>
					</div>
				</div>
			</div>
		</div>
	</main>

	<!-- Footer -->
	<footer class="border-t border-surface-300/20 bg-surface-50/50 backdrop-blur">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<div class="text-center">
				<p class="text-surface-800 mb-2">
					Built with ❤️ using Svelte 5 & SvelteKit
				</p>
				<p class="text-sm text-surface-700">
					Visit <a href="https://svelte.dev/docs/kit" class="underline hover:text-primary-600 transition-colors">svelte.dev/docs/kit</a> 
					to read the documentation
				</p>
			</div>
		</div>
	</footer>
</div>

<style>
	.tutorial-card {
		display: block;
		padding: 1.5rem;
		background-color: rgba(248 250 252 / 0.5);
		backdrop-filter: blur(8px);
		border-radius: 1rem;
		border: 1px solid rgba(203 213 225 / 0.2);
		transition: all 0.3s;
	}
	
	.tutorial-card:hover {
		border-color: rgba(147 51 234 / 0.3);
		box-shadow: 0 10px 15px -3px rgba(0 0 0 / 0.1);
		transform: translateY(-0.25rem);
		background-color: rgba(241 245 249 / 0.5);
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
