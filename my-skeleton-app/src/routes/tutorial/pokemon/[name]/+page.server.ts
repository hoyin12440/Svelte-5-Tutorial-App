// Server load just passes the Pokemon name to the client
export async function load({ params }) {
	return {
		pokemonName: params.name
	};
}