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

<main class="max-w-4xl mx-auto p-6">
	<a href="/tutorial/pokemon" class="btn variant-ghost-primary mb-6 inline-block !text-primary-700">
		← Back to Pokédex
	</a>

	{#if loading}
		<!-- Loading State -->
		<div class="text-center py-20">
			<div class="text-6xl mb-4 animate-bounce">⚡</div>
			<p class="text-xl text-surface-600">Loading Pokemon...</p>
		</div>
	{:else if error}
		<!-- Error State -->
		<div class="card p-8 text-center bg-error-50 border-error-300">
			<div class="text-6xl mb-4">😢</div>
			<h2 class="h2 mb-4">Pokemon Not Found</h2>
			<p class="text-lg mb-6 text-surface-700">{error}</p>
			<a href="/tutorial/pokemon" class="btn variant-filled-primary !text-white">
				Return to Pokédex
			</a>
		</div>
	{:else if pokemon}
		<!-- Success State -->
		<div class="card p-8 preset-filled-primary-50-950">
			<!-- Pokemon Image -->
			<div class="text-center mb-6">
				<img 
					src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default} 
					alt={pokemon.name}
					class="w-64 h-64 mx-auto drop-shadow-2xl"
				/>
			</div>

			<!-- Pokemon Name -->
			<h1 class="h1 text-center capitalize mb-8">
				{pokemon.name}
			</h1>

			<!-- Pokemon Stats Grid -->
			<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<!-- ID -->
				<div class="card p-4 variant-ghost-surface">
					<h3 class="h3 mb-2">Pokédex Number</h3>
					<p class="text-2xl font-bold">#{pokemon.id.toString().padStart(3, '0')}</p>
				</div>

				<!-- Height -->
				<div class="card p-4 variant-ghost-surface">
					<h3 class="h3 mb-2">Height</h3>
					<p class="text-2xl font-bold">{(pokemon.height / 10).toFixed(1)} m</p>
				</div>

				<!-- Weight -->
				<div class="card p-4 variant-ghost-surface">
					<h3 class="h3 mb-2">Weight</h3>
					<p class="text-2xl font-bold">{(pokemon.weight / 10).toFixed(1)} kg</p>
				</div>

				<!-- Base Experience -->
				<div class="card p-4 variant-ghost-surface">
					<h3 class="h3 mb-2">Base Experience</h3>
					<p class="text-2xl font-bold">{pokemon.base_experience}</p>
				</div>

				<!-- Types -->
				<div class="card p-4 variant-ghost-surface md:col-span-2">
					<h3 class="h3 mb-3">Types</h3>
					<div class="flex gap-3 flex-wrap justify-center">
						{#each pokemon.types as type}
							<span class="badge variant-soft-secondary text-lg py-2 px-4 capitalize">
								{type.type.name}
							</span>
						{/each}
					</div>
				</div>

				<!-- Abilities -->
				<div class="card p-4 variant-ghost-surface md:col-span-2">
					<h3 class="h3 mb-3">Abilities</h3>
					<div class="flex gap-3 flex-wrap justify-center">
						{#each pokemon.abilities as ability}
							<span class="badge variant-soft-tertiary text-lg py-2 px-4 capitalize">
								{ability.ability.name.replace('-', ' ')}
								{#if ability.is_hidden}
									<span class="text-xs">(Hidden)</span>
								{/if}
							</span>
						{/each}
					</div>
				</div>

				<!-- Base Stats -->
				<div class="card p-4 variant-ghost-surface md:col-span-2">
					<h3 class="h3 mb-4">Base Stats</h3>
					<div class="space-y-3">
						{#each pokemon.stats as stat}
							<div>
								<div class="flex justify-between text-sm mb-1">
									<span class="capitalize font-semibold">
										{stat.stat.name.replace('-', ' ')}:
									</span>
									<span class="font-bold">{stat.base_stat}</span>
								</div>
								<div class="progress-bar">
									<div 
										class="progress-bar-fill variant-filled-secondary" 
										style="width: {Math.min((stat.base_stat / 255) * 100, 100)}%"
									></div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			</div>

			<!-- Back Button at Bottom -->
			<div class="text-center mt-8">
				<a href="/tutorial/pokemon" class="btn variant-filled-primary !text-white">
					← Back to Pokédex
				</a>
			</div>
		</div>
	{/if}
</main>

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