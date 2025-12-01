<script lang="ts">
	import { onMount } from 'svelte';
	
	let { data } = $props();
	let loading = $state(true);
	let error = $state<string | null>(null);
	let pokemon = $state<any>(null);
	
	onMount(async () => {
		try {
			// Fetch from client side to bypass server-side DNS issues
			const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${data.pokemonName}`);
			
			if (!response.ok) {
				throw new Error('Pokemon not found');
			}
			
			pokemon = await response.json();
		} catch (err) {
			console.error('Error fetching Pokemon:', err);
			error = err instanceof Error ? err.message : 'Failed to load Pokemon';
		} finally {
			loading = false;
		}
	});
</script>

<div class="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-tertiary-50">
	<div class="max-w-5xl mx-auto p-6">
		<a href="/tutorial/pokemon" class="btn variant-ghost-primary mb-6 inline-block !text-surface-900 hover:!text-primary-600">
			← Back to Pokédex
		</a>

		{#if loading}
			<!-- Loading State -->
			<div class="bg-surface-50/80 backdrop-blur rounded-3xl p-16 text-center border border-surface-300/20 shadow-xl">
				<div class="text-8xl mb-6 animate-bounce">⚡</div>
				<p class="text-2xl font-semibold text-surface-900">Loading Pokemon...</p>
			</div>
		{:else if error}
			<!-- Error State -->
			<div class="bg-surface-50/80 backdrop-blur rounded-3xl p-12 text-center border border-error-300 shadow-xl">
				<div class="text-8xl mb-6">😢</div>
				<h2 class="text-3xl font-bold mb-4 text-surface-900">Pokemon Not Found</h2>
				<p class="text-lg mb-6 text-surface-700">{error}</p>
				<a href="/tutorial/pokemon" class="btn variant-filled-primary !text-white">
					Return to Pokédex
				</a>
			</div>
		{:else if pokemon}
			<!-- Success State -->
			<div class="bg-surface-50/80 backdrop-blur rounded-3xl p-8 border border-surface-300/20 shadow-xl">
				<!-- Pokemon Image & Name -->
				<div class="bg-white/50 rounded-2xl p-8 mb-6 text-center">
					<div class="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8 inline-block mb-6">
						<img 
							src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default} 
							alt={pokemon.name}
							class="w-64 h-64 mx-auto drop-shadow-2xl"
						/>
					</div>
					<h1 class="text-5xl font-bold capitalize mb-2 text-surface-900">
						{pokemon.name}
					</h1>
					<p class="text-surface-700 text-xl">#{pokemon.id.toString().padStart(3, '0')}</p>
				</div>

				<!-- Quick Stats -->
				<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
					<!-- Height -->
					<div class="bg-white/50 rounded-xl p-6 text-center">
						<div class="text-3xl mb-2">📏</div>
						<h3 class="text-surface-700 font-medium mb-1">Height</h3>
						<p class="text-2xl font-bold text-surface-900">{(pokemon.height / 10).toFixed(1)} m</p>
					</div>

					<!-- Weight -->
					<div class="bg-white/50 rounded-xl p-6 text-center">
						<div class="text-3xl mb-2">⚖️</div>
						<h3 class="text-surface-700 font-medium mb-1">Weight</h3>
						<p class="text-2xl font-bold text-surface-900">{(pokemon.weight / 10).toFixed(1)} kg</p>
					</div>

					<!-- Base Experience -->
					<div class="bg-white/50 rounded-xl p-6 text-center">
						<div class="text-3xl mb-2">⭐</div>
						<h3 class="text-surface-700 font-medium mb-1">Base XP</h3>
						<p class="text-2xl font-bold text-surface-900">{pokemon.base_experience}</p>
					</div>
				</div>

				<!-- Types & Abilities -->
				<div class="grid md:grid-cols-2 gap-4 mb-6">
					<!-- Types -->
					<div class="bg-white/50 rounded-xl p-6">
						<h3 class="text-xl font-bold text-surface-900 mb-4 text-center">
							<span class="text-2xl mr-2">🎭</span>
							Types
						</h3>
					<div class="flex gap-3 flex-wrap justify-center">
						{#each pokemon.types as type}
							<span class="badge variant-soft-secondary text-lg py-2 px-4 capitalize !text-surface-900">
								{type.type.name}
							</span>
						{/each}
					</div>
					</div>

					<!-- Abilities -->
					<div class="bg-white/50 rounded-xl p-6">
						<h3 class="text-xl font-bold text-surface-900 mb-4 text-center">
							<span class="text-2xl mr-2">✨</span>
							Abilities
						</h3>
					<div class="flex gap-3 flex-wrap justify-center">
						{#each pokemon.abilities as ability}
							<span class="badge variant-soft-tertiary text-lg py-2 px-4 capitalize !text-surface-900">
								{ability.ability.name.replace('-', ' ')}
								{#if ability.is_hidden}
									<span class="text-xs">(Hidden)</span>
								{/if}
							</span>
						{/each}
					</div>
					</div>
				</div>

				<!-- Base Stats -->
				<div class="bg-white/50 rounded-xl p-6">
					<h3 class="text-xl font-bold text-surface-900 mb-4 text-center">
						<span class="text-2xl mr-2">📊</span>
						Base Stats
					</h3>
					<div class="space-y-4">
						{#each pokemon.stats as stat}
							<div>
								<div class="flex justify-between text-sm mb-2">
									<span class="capitalize font-semibold text-surface-900">
										{stat.stat.name.replace('-', ' ')}
									</span>
									<span class="font-bold text-primary-600">{stat.base_stat}</span>
								</div>
								<div class="progress-bar">
									<div 
										class="progress-bar-fill" 
										style="width: {Math.min((stat.base_stat / 255) * 100, 100)}%"
									></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				<!-- Back Button at Bottom -->
				<div class="text-center mt-6">
					<a href="/tutorial/pokemon" class="btn variant-filled-primary !text-white">
						← Back to Pokédex
					</a>
				</div>
			</div>
		{/if}
	</div>
</div>

<style>
	.progress-bar {
		width: 100%;
		height: 10px;
		background-color: rgba(0, 0, 0, 0.1);
		border-radius: 5px;
		overflow: hidden;
	}
	
	.progress-bar-fill {
		height: 100%;
		transition: width 0.5s ease;
		border-radius: 5px;
		background: linear-gradient(90deg, #ec4899 0%, #f472b6 100%);
	}
</style>