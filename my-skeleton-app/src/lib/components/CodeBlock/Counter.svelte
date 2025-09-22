<script lang="ts">

import { counter } from "$lib/global/globalCount.svelte";

</script>

<button class="btn preset-filled-primary-500 rounded-xs" onclick={
    () => counter.count += 1
}>
    Clicked {counter.count} {counter.count === 1 ? 'time' : 'times'}
</button>