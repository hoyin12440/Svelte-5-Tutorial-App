<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { setAuthState, authState } from '$lib/global/globalState.svelte';

	// Get data from +layout.server.ts
	let { data, children } = $props();

	// Update auth state when data changes
	$effect(() => {
		setAuthState(data.user, data.isAuthenticated);
	});

	// Dropdown state
	let dropdownOpen = $state(false)

	function toggleDropdown() {
		dropdownOpen = !dropdownOpen
	}

	// Close dropdown when clicking outside
	function handleClickOutside(event: MouseEvent) {
		const target = event.target as HTMLElement
		if (!target.closest('.avatar-dropdown')) {
			dropdownOpen = false
		}
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<svelte:document onclick={handleClickOutside} />

<!-- Modern Glass Morphism Nav Bar -->
<nav class="fixed top-0 z-[100] w-full border-b border-surface-300/30 bg-surface-50/90 backdrop-blur-lg">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <!-- Logo/Brand -->
        <a href="/" class="flex items-center gap-3 group">
            <div class="relative">
                <span class="text-2xl transition-transform duration-300 group-hover:scale-110">🎨</span>
                <div class="absolute -inset-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
            <span class="bg-gradient-to-r from-primary-600 via-secondary-600 to-tertiary-600 bg-clip-text text-xl font-bold text-transparent">
                Svelte 5 Tutorial
            </span>
        </a>

        <!-- Desktop Navigation Links -->
        <div class="hidden md:flex items-center space-x-1">
            <a href="/" class="nav-link-modern">Home</a>
            <a href="/tutorial" class="nav-link-modern">Tutorial</a>
            <a href="/tutorial/reactivity" class="nav-link-modern">Reactivity</a>
            <a href="/tutorial/props" class="nav-link-modern">Props</a>
            <a href="/tutorial/logic" class="nav-link-modern">Logic</a>
            <a href="/tutorial/events" class="nav-link-modern">Events</a>
            <a href="/tutorial/bindings" class="nav-link-modern">Bindings</a>
            <a href="/tutorial/classes-styles" class="nav-link-modern">Styles</a>
            <a href="/tutorial/motion" class="nav-link-modern">Motion</a>
            <a href="/tutorial/pokemon" class="nav-link-modern">Pokédex</a>
        </div>

        <!-- Auth UI -->
        <div class="flex items-center gap-3">
            {#if authState.isAuthenticated}
                <!-- Avatar Dropdown -->
                <div class="avatar-dropdown relative">
                    <button
                        onclick={toggleDropdown}
                        class="group relative flex items-center gap-2 rounded-full p-1 transition-all duration-300 hover:bg-primary-50 hover:ring-2 hover:ring-primary-400/30"
                        aria-label="User menu"
                    >
                        {#if authState.user?.picture}
                            <img
                                src={authState.user.picture}
                                alt={authState.user?.given_name || 'User'}
                                class="h-9 w-9 rounded-full border-2 border-primary-300/50 object-cover shadow-lg transition-all duration-300 group-hover:border-primary-400 group-hover:shadow-primary-200"
                            />
                        {:else}
                            <!-- Fallback avatar -->
                            <div class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary-300/50 bg-gradient-to-br from-primary-500 to-secondary-500 text-sm font-bold text-white shadow-lg transition-all duration-300 group-hover:border-primary-400 group-hover:shadow-primary-200">
                                {authState.user?.given_name?.[0]?.toUpperCase() || '👤'}
                            </div>
                        {/if}
                    </button>

                    <!-- Dropdown Menu -->
                    {#if dropdownOpen}
                        <div class="absolute right-0 z-[110] mt-2 w-64 origin-top-right animate-in slide-in-from-top-2 fade-in duration-200">
                            <div class="rounded-2xl border border-surface-300/30 bg-surface-50/95 shadow-xl backdrop-blur-lg">
                                <!-- User Info -->
                                <div class="border-b border-surface-300/20 p-4">
                                    <div class="flex items-center gap-3">
                                        {#if authState.user?.picture}
                                            <img
                                                src={authState.user.picture}
                                                alt={authState.user?.given_name || 'User'}
                                                class="h-10 w-10 rounded-full border-2 border-primary-300/50 object-cover"
                                            />
                                        {:else}
                                            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 text-sm font-bold text-white">
                                                {authState.user?.given_name?.[0]?.toUpperCase() || '👤'}
                                            </div>
                                        {/if}
                                        <div>
                                            <p class="text-sm font-semibold text-surface-900">
                                                {authState.user?.given_name || 'User'}
                                            </p>
                                            {#if authState.user?.email}
                                                <p class="text-xs text-surface-600">
                                                    {authState.user.email}
                                                </p>
                                            {/if}
                                        </div>
                                    </div>
                                </div>

                                <!-- Menu Items -->
                                <div class="p-2">
                                    <a
                                        href="/api/auth/logout"
                                        class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-surface-700 transition-all duration-200 hover:bg-error-50 hover:text-error-600"
                                    >
                                        <span class="text-base">🚪</span>
                                        <span>Sign Out</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    {/if}
                </div>
            {:else}
                <!-- Login/Register Buttons -->
                <div class="flex items-center gap-2">
                    <a
                        href="/api/auth/login"
                        class="btn variant-ghost-primary btn-sm hover:variant-filled-primary transition-all duration-200"
                    >
                        🔐 Login
                    </a>
                    <a
                        href="/api/auth/register"
                        class="btn variant-filled-primary btn-sm hover:scale-105 transition-all duration-200"
                    >
                        ✨ Register
                    </a>
                </div>
            {/if}
        </div>

        <!-- Mobile Menu Button -->
        <button class="md:hidden p-2 rounded-lg hover:bg-surface-100 transition-colors" aria-label="Menu">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
        </button>
    </div>
</nav>

<!-- Add padding-top to account for fixed nav -->
<div class="pt-16">
    {@render children()}
</div>

<style>
    .nav-link-modern {
        padding: 0.375rem 0.75rem;
        border-radius: 0.5rem;
        font-size: 0.875rem;
        font-weight: 500;
        color: rgb(55 65 81);
        transition: all 0.2s;
    }
    
    .nav-link-modern:hover {
        background-color: rgb(254 242 242);
        color: rgb(190 18 60);
        transform: scale(1.05);
        box-shadow: 0 1px 2px 0 rgba(0 0 0 0.05);
    }
    
    /* Smooth animations */
    .animate-in {
        animation-duration: 200ms;
        animation-fill-mode: both;
    }
    
    .slide-in-from-top-2 {
        animation-name: slide-in-from-top-2;
    }
    
    .fade-in {
        animation-name: fade-in;
    }
    
    @keyframes slide-in-from-top-2 {
        from {
            opacity: 0;
            transform: translateY(-8px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fade-in {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
</style>
