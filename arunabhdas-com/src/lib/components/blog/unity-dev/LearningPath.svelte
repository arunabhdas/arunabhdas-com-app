<script lang="ts">
	/**
	 * Ten exercises that grow the box cart, one Unity system each. Ticks are kept in this browser.
	 * Storage can throw in private windows, so every access is guarded.
	 */
	import { onMount } from 'svelte';

	const KEY = 'unity-dev-mac:path';

	const exercises: { name: string; task: string }[] = [
		{ name: 'Prefabs', task: 'Turn one building into a prefab, place 50, then change them all at once.' },
		{ name: 'Input System', task: 'Replace the key checks with an action map that also supports a game controller.' },
		{ name: 'Blender to Unity', task: 'Model a simple cart in metres, export FBX and swap it for the box.' },
		{ name: 'Materials and light', task: 'Add a brick and an asphalt material, a sun, and a reflection probe.' },
		{ name: 'Baked light', task: 'Bake Adaptive Probe Volumes for the scene, and compare it with the bake turned off.' },
		{ name: 'Suspension', task: 'Replace the velocity code with four raycast springs, one per wheel.' },
		{ name: 'Streaming', task: 'Split the ground into four scenes, then load and unload them by distance with Addressables.' },
		{ name: 'Interface', task: 'Show the speed and a place name with UI Toolkit.' },
		{ name: 'Profiling', task: 'Connect the Profiler to the iPhone and find the most expensive thing in a frame.' },
		{ name: 'Command-line build', task: 'Write an editor script that builds iOS, and run it with no window open.' }
	];

	let done = $state<number[]>([]);

	onMount(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
			done = Array.isArray(saved) ? saved.map(Number) : [];
		} catch {
			done = [];
		}
	});

	function set(index: number, checked: boolean) {
		done = checked ? [...done.filter((n) => n !== index), index] : done.filter((n) => n !== index);
		try {
			localStorage.setItem(KEY, JSON.stringify(done));
		} catch {
			// The ticks simply last until the page closes.
		}
	}
</script>

<div class="path">
	<p class="path-count" aria-live="polite"><b>{done.length}</b>/{exercises.length} done</p>
	<ol>
		{#each exercises as exercise, index}
			<li class:is-done={done.includes(index)}>
				<label>
					<input
						type="checkbox"
						checked={done.includes(index)}
						onchange={(event) => set(index, event.currentTarget.checked)}
					/>
					<span><b>{exercise.name}.</b> {exercise.task}</span>
				</label>
			</li>
		{/each}
	</ol>
</div>
