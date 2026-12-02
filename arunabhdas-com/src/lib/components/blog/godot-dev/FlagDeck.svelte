<script lang="ts">
	/**
	 * The command-line flags this guide leans on, as a row you can press.
	 * Each one says what it does and what it saved me from on the day.
	 */
	const flags: { flag: string; does: string; saves: string }[] = [
		{
			flag: '--headless',
			does: 'No window and no sound device. The engine runs as a plain terminal program.',
			saves: 'Every command in this guide uses it, so nothing here needs you to look at the Mac.'
		},
		{
			flag: '--path .',
			does: 'Names the project: the folder that holds project.godot.',
			saves: 'Without it Godot looks in the current folder, which is right until the day you run it from somewhere else.'
		},
		{
			flag: '-s file.gd',
			does: 'Runs one script as the whole program. The script extends SceneTree and has to call quit() itself.',
			saves: 'This is how a test runs: no scene, no editor, just the script and whatever it loads.'
		},
		{
			flag: '--check-only',
			does: 'Compiles the script named by -s, prints any errors, and stops.',
			saves: 'A script with a parse error never reaches its own quit(), so run without this flag it hangs. With it, you get the error and the prompt back.'
		},
		{
			flag: '--import',
			does: 'Does what the editor does when it opens a project: imports the assets, then quits.',
			saves: 'I run it once before any script that loads a model or a texture, because those are read from the imported copies.'
		},
		{
			flag: '--xr-mode off',
			does: 'Tells the engine not to start OpenXR, whatever the project asks for.',
			saves: 'A Mac has no OpenXR runtime. A project with OpenXR switched on prints a failure at every start unless you pass this.'
		},
		{
			flag: '--fixed-fps 90',
			does: 'Every frame advances the clock by exactly one ninetieth of a second, however long it really took.',
			saves: 'A physics test no longer depends on how busy the Mac is, and it finishes as fast as the Mac can step it.'
		},
		{
			flag: '--quit-after 5',
			does: 'Runs five frames of the real project, then quits.',
			saves: 'A way to prove the main scene loads without leaving a game running in a terminal.'
		}
	];

	let picked = $state('--check-only');
	const current = $derived(flags.find((item) => item.flag === picked)!);
</script>

<div class="deck">
	<div class="deck-row" role="group" aria-label="Godot command-line flags">
		{#each flags as item}
			<button type="button" aria-pressed={picked === item.flag} onclick={() => (picked = item.flag)}>
				{item.flag}
			</button>
		{/each}
	</div>
	<p class="deck-says" aria-live="polite">
		<b>godot {current.flag}</b>
		{current.does}
		<span>{current.saves}</span>
	</p>
</div>
