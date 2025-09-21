<script lang="ts">
	let { children } = $props();
</script>

<nav class="flex gap-4 py-4 justify-center">
    <a href="/">Home</a>
    <a href="/tutorial">Tutorial Home</a>
    <a href="/tutorial/reactivity">Reactivity</a>
    <a href="/tutorial/props">Props</a>
    <a href="/tutorial/logic">Logic</a>
</nav>

{@render children?.()}


