<script lang="ts">
	// Live Svelte 5 rune demo
	let count = $state(0);
	let doubled = $derived(count * 2);

	const tutorials = [
		{ href: '/tutorial/reactivity', num: '01', title: 'Reactivity', desc: 'Master $state and $derived runes for reactive, live-updating data.' },
		{ href: '/tutorial/props',       num: '02', title: 'Props',      desc: 'Build reusable components with typed props and clean interfaces.' },
		{ href: '/tutorial/logic',       num: '03', title: 'Logic',      desc: 'Conditional rendering and list iteration the Svelte way.' },
		{ href: '/tutorial/events',      num: '04', title: 'Events',     desc: 'Handle clicks, inputs, and custom event dispatching.' },
		{ href: '/tutorial/bindings',    num: '05', title: 'Bindings',   desc: 'Two-way data binding for forms, inputs, and media elements.' },
		{ href: '/tutorial/motion',      num: '06', title: 'Motion',     desc: "Animate elements with Svelte's built-in transition and spring APIs." },
	];

	const stats = [
		{ value: '6',   label: 'Modules'     },
		{ value: 'S5',  label: 'Svelte 5'    },
		{ value: 'TS',  label: 'TypeScript'  },
		{ value: '∞',   label: 'Live Demos'  },
	];
</script>

<style>
	@keyframes pulse-glow {
		0%, 100% { opacity: 0.22; transform: scale(1); }
		50%       { opacity: 0.42; transform: scale(1.07); }
	}
	@keyframes shimmer {
		0%   { background-position: -200% center; }
		100% { background-position:  200% center; }
	}
	@keyframes float {
		0%, 100% { transform: translateY(0); }
		50%       { transform: translateY(-14px); }
	}
	@keyframes spin-slow {
		from { transform: rotate(0deg); }
		to   { transform: rotate(360deg); }
	}

	.orb-1 { animation: pulse-glow 7s ease-in-out infinite; }
	.orb-2 { animation: pulse-glow 9s ease-in-out infinite 2s reverse; }
	.orb-3 { animation: pulse-glow 6s ease-in-out infinite 1s; }

	.shimmer-text {
		background: linear-gradient(90deg, #a78bfa 0%, #e879f9 30%, #c4b5fd 60%, #a78bfa 100%);
		background-size: 200% auto;
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
		animation: shimmer 5s linear infinite;
	}

	.widget-float { animation: float 5s ease-in-out infinite; }

	.ring-spin {
		animation: spin-slow 12s linear infinite;
	}

	.dot-grid {
		background-image: radial-gradient(circle, rgba(139,92,246,0.12) 1px, transparent 1px);
		background-size: 30px 30px;
	}

	.card-hover {
		transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
	}
	.card-hover:hover {
		transform: translateY(-4px);
		box-shadow: 0 0 40px rgba(139,92,246,0.18), 0 20px 40px rgba(0,0,0,0.4);
	}

	.counter-btn {
		transition: transform 0.1s, background-color 0.15s;
	}
	.counter-btn:active { transform: scale(0.88); }
</style>

<div class="bg-[#0c0916] text-white min-h-screen overflow-hidden">

	<!-- ── Ambient background orbs ───────────────────────── -->
	<div class="fixed inset-0 pointer-events-none select-none" aria-hidden="true">
		<div class="orb-1 absolute top-[-10%] left-[-10%]  w-[55vw] h-[55vw] rounded-full bg-violet-700/30 blur-[120px]"></div>
		<div class="orb-2 absolute bottom-[-15%] right-[-5%]  w-[50vw] h-[50vw] rounded-full bg-fuchsia-700/20 blur-[140px]"></div>
		<div class="orb-3 absolute top-[40%] left-[35%]  w-[30vw] h-[30vw] rounded-full bg-purple-600/15 blur-[100px]"></div>
		<!-- dot grid overlay -->
		<div class="dot-grid absolute inset-0 opacity-60"></div>
	</div>

	<!-- ── Hero ─────────────────────────────────────────── -->
	<section class="relative min-h-screen flex items-center pt-20">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
			<div class="grid lg:grid-cols-2 gap-16 items-center">

				<!-- Left: copy -->
				<div class="relative z-10">
					<div class="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium mb-8 bg-violet-500/10 border border-violet-500/30 text-violet-300">
						<span class="relative flex h-2 w-2">
							<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
							<span class="relative inline-flex rounded-full h-2 w-2 bg-violet-400"></span>
						</span>
						Svelte 5 Runes — live &amp; interactive
					</div>

					<h1 class="font-bold leading-[1.08] mb-6 text-5xl md:text-6xl lg:text-7xl">
						Learn Svelte 5<br />
						<span class="shimmer-text">the modern way</span>
					</h1>

					<p class="text-lg leading-relaxed text-purple-200/60 mb-10 max-w-lg">
						Six interactive modules covering Svelte 5's runes system —
						$state, $derived, $effect, transitions, and more.
						Everything is live and editable.
					</p>

					<div class="flex flex-wrap gap-4 mb-14">
						<a href="/tutorial" class="btn btn-lg variant-filled-primary font-semibold tracking-wide">
							Start Learning →
						</a>
						<a
							href="https://github.com/hoyin12440/DWDD3770"
							target="_blank"
							class="btn btn-lg border border-violet-600/40 text-violet-200 hover:bg-violet-900/25 transition-colors"
						>
							View on GitHub
						</a>
					</div>

					<!-- Stats row -->
					<div class="grid grid-cols-4 gap-4 max-w-sm">
						{#each stats as s}
							<div class="text-center">
								<p class="text-xl font-bold text-violet-300">{s.value}</p>
								<p class="text-xs text-purple-500 mt-0.5">{s.label}</p>
							</div>
						{/each}
					</div>
				</div>

				<!-- Right: live Svelte 5 widget -->
				<div class="hidden lg:flex justify-center items-center relative z-10">
					<div class="widget-float relative">
						<!-- outer decorative ring -->
						<div class="ring-spin absolute -inset-8 rounded-full border border-dashed border-violet-700/30"></div>

						<!-- glow -->
						<div class="absolute -inset-6 bg-gradient-to-br from-violet-600/25 to-fuchsia-600/15 rounded-3xl blur-2xl pointer-events-none"></div>

						<!-- card -->
						<div class="relative w-80 rounded-2xl border border-purple-700/40 bg-[#120d2a]/90 backdrop-blur-sm shadow-2xl shadow-purple-950/70 overflow-hidden">

							<!-- top bar -->
							<div class="flex items-center justify-between px-5 py-3 border-b border-purple-900/50 bg-white/[0.02]">
								<div class="flex gap-1.5">
									<div class="w-3 h-3 rounded-full bg-red-500/60"></div>
									<div class="w-3 h-3 rounded-full bg-yellow-500/60"></div>
									<div class="w-3 h-3 rounded-full bg-green-500/60"></div>
								</div>
								<span class="text-xs font-mono text-purple-500/70">Counter.svelte — live</span>
								<div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
							</div>

							<!-- code peek -->
							<div class="px-5 pt-5 font-mono text-xs leading-6 text-left border-b border-purple-900/30">
								<p><span class="text-violet-400">let</span> count = <span class="text-fuchsia-400">$state</span>(<span class="text-orange-400">0</span>)</p>
								<p><span class="text-violet-400">let</span> doubled = <span class="text-fuchsia-400">$derived</span>(count * <span class="text-orange-400">2</span>)</p>
								<p class="mt-2 pb-4 text-purple-600">// try the buttons below ↓</p>
							</div>

							<!-- live output -->
							<div class="px-5 py-6">
								<div class="text-center mb-5">
									<p class="text-xs uppercase tracking-widest text-purple-600 mb-1">count</p>
									<p class="text-6xl font-bold text-white tabular-nums">{count}</p>
									<p class="text-sm text-purple-400/70 mt-1">doubled = <span class="text-fuchsia-400 font-semibold">{doubled}</span></p>
								</div>

								<div class="flex gap-3 justify-center">
									<button
										onclick={() => count--}
										class="counter-btn w-12 h-12 rounded-xl border border-purple-700/50 bg-purple-900/30 text-white text-xl font-bold hover:bg-purple-800/40"
										aria-label="Decrement"
									>−</button>
									<button
										onclick={() => count = 0}
										class="counter-btn flex-1 h-12 rounded-xl border border-purple-700/30 bg-white/[0.03] text-purple-400 text-sm hover:bg-purple-900/20"
									>reset</button>
									<button
										onclick={() => count++}
										class="counter-btn w-12 h-12 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xl font-bold shadow-lg shadow-violet-900/50"
										aria-label="Increment"
									>+</button>
								</div>
							</div>
						</div>
					</div>
				</div>

			</div>
		</div>
	</section>

	<!-- ── Tutorial cards ────────────────────────────────── -->
	<section class="relative py-28">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center mb-16">
				<p class="text-xs uppercase tracking-[0.25em] text-violet-500 mb-3">What you'll learn</p>
				<h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Six Core Modules</h2>
				<p class="text-purple-400/55 max-w-sm mx-auto text-sm">
					Each module builds on the last — start from zero, finish with confidence.
				</p>
			</div>

			<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
				{#each tutorials as t}
					<a
						href={t.href}
						class="card-hover group relative rounded-2xl p-7 border border-purple-900/30 bg-white/[0.025] block no-underline overflow-hidden
						       hover:border-violet-600/55 hover:bg-violet-950/30"
					>
						<!-- number badge -->
						<span class="absolute top-5 right-5 font-mono text-xs font-bold text-purple-700/60 group-hover:text-violet-500/70 transition-colors">
							{t.num}
						</span>
						<!-- left accent bar -->
						<div class="absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full bg-violet-700/30 group-hover:bg-violet-500/70 transition-colors"></div>

						<h3 class="font-semibold text-base text-purple-100 mb-2 pl-2 group-hover:text-white transition-colors">
							{t.title}
						</h3>
						<p class="text-sm text-purple-500/65 leading-relaxed pl-2">{t.desc}</p>

						<div class="mt-5 pl-2 text-xs font-medium text-violet-500/0 group-hover:text-violet-400/80 transition-all duration-300 -translate-x-1 group-hover:translate-x-0">
							Open module →
						</div>
					</a>
				{/each}
			</div>
		</div>
	</section>

	<!-- ── Auth demo ─────────────────────────────────────── -->
	<section class="relative py-24">
		<div class="max-w-lg mx-auto px-4 sm:px-6">
			<!-- decorative glow behind card -->
			<div class="absolute inset-x-0 top-1/2 -translate-y-1/2 h-64 bg-violet-700/10 blur-3xl pointer-events-none"></div>
			<div class="relative rounded-3xl p-10 text-center border border-violet-800/30 bg-gradient-to-b from-purple-900/20 to-[#0c0916]">
				<div class="w-12 h-12 mx-auto mb-5 rounded-2xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center">
					<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
						<path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
					</svg>
				</div>
				<h2 class="text-2xl font-bold text-white mb-2">Authentication Demo</h2>
				<p class="text-purple-400/55 mb-8 text-sm">Test the full auth flow powered by Kinde</p>
				<div class="flex flex-wrap justify-center gap-3">
					<a href="/api/auth/login"    class="btn variant-filled-primary">Login</a>
					<a href="/api/auth/register" class="btn variant-filled-secondary">Register</a>
					<a href="/api/auth/logout"   class="btn border border-purple-700/50 text-purple-300 hover:bg-purple-900/30 transition-colors">Logout</a>
				</div>
			</div>
		</div>
	</section>

	<!-- ── Footer ────────────────────────────────────────── -->
	<footer class="relative border-t border-purple-900/25 py-10">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
			<p class="text-purple-500 mb-1">Built using Svelte 5 &amp; SvelteKit</p>
			<p class="text-sm text-purple-800">
				Visit <a href="https://svelte.dev/docs/kit" class="underline hover:text-purple-400 transition-colors">svelte.dev/docs/kit</a> for docs
			</p>
		</div>
	</footer>

</div>
