<div class="flex min-h-screen flex-col">
	<nav class="flex h-16 items-center justify-center gap-4">
		<a href="/" class="transition-transform hover:scale-110">Home</a>
		<a href="/tutorial" class="transition-transform hover:scale-110">Tutorial Home</a>
		<a href="/tutorial/reactivity" class="transition-transform hover:scale-110">Reactivity</a>
		<a href="/tutorial/props" class="transition-transform hover:scale-110">Props</a>
		<a href="/tutorial/logic" class="transition-transform hover:scale-110">Logic</a>
		<a href="/tutorial/events" class="transition-transform hover:scale-110">Events</a>
		<a href="/tutorial/bindings" class="transition-transform hover:scale-110">Bindings</a>
		<a href="/tutorial/classes-styles" class="transition-transform hover:scale-110"
			>Classes & Styles</a
		>
		<a href="/tutorial/motion" class="transition-transform hover:scale-110">Motion</a>
	</nav>

	<main class="grid flex-1 place-items-center">
		<div class="mb-6 space-x-4">
			<a href="/api/auth/login">
				<button type="button" class="btn preset-filled-primary-950-50">Login</button>
			</a>
			<a href="/api/auth/register">
				<button type="button" class="btn preset-filled-primary-950-50">Register</button>
			</a>
			<a href="api/auth/logout">
				<button type="button" class="btn preset-filled-primary-950-50">Logout</button>
			</a>
		</div>

		<div class="space-y-3 text-center transition-transform hover:scale-110">
			<h1 class="text-3xl font-bold">Welcome to SvelteKit!</h1>
			<p>
				Visit <a class="underline" href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a>
				to read the documentation
			</p>
		</div>
	</main>
</div>
