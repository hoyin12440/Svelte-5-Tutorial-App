<script lang="ts">
import Stepper from '$lib/components/CodeBlock/Stepper.svelte'

let stepValue = $state(0)
let m = $state({x:0, y:0})

function handleMouseMove(event: MouseEvent) {
    m.x = event.clientX
    m.y = event.clientY
}

</script>

<div class="flex">
    <div class="h-96 w-96 border" onpointermove={handleMouseMove}>
        The pointer is at {Math.round(m.x)} x {Math.round(m.y)}
    </div>
    <div onkeydown={(e) => alert(`<div> ${e.key}`)} role="presentation">
        <p>Click here and press any key. Input is set to ket the keydown event in the bubbling phase(default)</p>
        <input class="border m-8" onkeydown={(e) => alert(`<input> ${e.key}`)}>
    </div>

    <p>Step value: {stepValue}</p>
    <Stepper increment={() => (stepValue += 1)} decrement={() => (stepValue -= 1)}/>
</div>