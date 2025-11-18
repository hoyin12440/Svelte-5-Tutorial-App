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
			
			const retrievedPokemon = await response.json();
			
			pokemon = {
				name: retrievedPokemon.name,
				id: retrievedPokemon.id,
				image: retrievedPokemon.sprites.other['official-artwork'].front_default
			};
		} catch (err) {
			console.error('Error fetching Pokemon:', err);
			error = err instanceof Error ? err.message : 'Failed to load Pokemon';
		} finally {
			loading = false;
		}
	});
</script>

<main class="max-w-4xl mx-auto p-6">
	<div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-3xl p-8 shadow-xl">
		{#if loading}
			<!-- Loading State -->
			<div class="text-center py-12">
				<div class="text-6xl mb-4 animate-bounce">⚡</div>
				<p class="text-xl text-surface-600">Loading Pokemon...</p>
			</div>
		{:else if error}
			<!-- Error State -->
			<div class="text-center">
				<div class="text-6xl mb-4">😢</div>
				<h1 class="text-3xl font-bold mb-4 text-error-600 capitalize">
					{data.pokemonName}
				</h1>
				<p class="text-lg text-surface-600 mb-6">
					{error}
				</p>
				<a href="/tutorial/pokemon" class="btn variant-filled-primary">
					← Back to Pokédex
				</a>
			</div>
		{:else if pokemon}
			<!-- Success State -->
			<div class="text-center">
				<h1 class="text-4xl font-bold mb-6 capitalize">
					{pokemon.name}
				</h1>
				<div class="mb-6">
					<img 
						src={pokemon.image} 
						alt={pokemon.name}
						class="mx-auto w-64 h-64 object-contain drop-shadow-2xl"
					/>
				</div>
				<div class="inline-block bg-surface-50 rounded-2xl px-6 py-3 shadow-lg mb-6">
					<p class="text-xl font-semibold text-surface-700">
						ID: #{pokemon.id}
					</p>
				</div>
				<div class="mt-6">
					<a href="/tutorial/pokemon" class="btn variant-ghost-surface">
						← Back to Pokédex
					</a>
				</div>
			</div>
		{/if}
	</div>
</main>