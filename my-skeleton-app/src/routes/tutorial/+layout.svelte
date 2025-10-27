<script lang="ts">
	let { children } = $props();
</script>

<nav class="flex gap-4 py-4 justify-center">
    <a href="/" class="hover:scale-110 transition-transform">Home</a>
    <a href="/tutorial" class="hover:scale-110 transition-transform">Tutorial Home</a>
    <a href="/tutorial/reactivity" class="hover:scale-110 transition-transform">Reactivity</a>
    <a href="/tutorial/props" class="hover:scale-110 transition-transform">Props</a>
    <a href="/tutorial/logic" class="hover:scale-110 transition-transform">Logic</a>
    <a href="/tutorial/events" class="hover:scale-110 transition-transform">Events</a>
    <a href="/tutorial/bindings" class="hover:scale-110 transition-transform">Bindings</a>
    <a href="/tutorial/classes-styles" class="hover:scale-110 transition-transform">Classes & Styles</a>
    <a href="/tutorial/motion" class="hover:scale-110 transition-transform">Motion</a>
</nav>

{@render children?.()}


