<script lang="ts">
	let { children } = $props();
</script>

<nav class="flex gap-4 text-2xl py-2 ">
    <a href="/">Home</a>
    <a href="/tutorial">Tutorial Home</a>
    <a href="/tutorial/reactivity">Reactivity</a>
    <a href="/tutorial/props">Props</a>
    <a href="/tutorial/logic">Logic</a>
</nav>

{@render children?.()}
