<script lang="ts">
    import Bigintro from '$lib/components/CodeBlock/Bigintro.svelte';
    let src= "ghost.png";
    let contentMessage = `This is the tutorial <strong>page content.</strong> It can include HTML tags.`;
</script>

<h1 class="text-2xl text-center font-bold">Welcome to the tutiorial page</h1>
<Bigintro />
<p class="text-center">{@html contentMessage}</p>
<img {src} alt="Ghost Image" class="mx-auto mt-4 w-32 h-32" />