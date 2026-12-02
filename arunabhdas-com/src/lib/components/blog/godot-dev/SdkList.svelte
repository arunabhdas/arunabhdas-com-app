<script lang="ts">
	/**
	 * Three lists of what an Android build needs: the one on Godot's 4.7 docs page, the one in
	 * the 4.7.2 source, and what was on the Mac that built the APK in this guide.
	 * A row is marked when it matches what that Mac built with.
	 */
	type Source = 'docs' | 'source' | 'mine';

	const rows: { part: string; hint: string; docs: string; source: string; mine: string }[] = [
		{ part: 'JDK', hint: 'Runs Gradle', docs: 'OpenJDK 17', source: '17', mine: '17.0.14' },
		{ part: 'SDK platform', hint: 'What the app is compiled against', docs: '35', source: '36', mine: '36' },
		{ part: 'Build-tools', hint: 'Packs, aligns and signs the APK', docs: '35.0.1', source: '36.1.0', mine: '36.1.0' },
		{ part: 'Platform-tools', hint: 'adb, for installing on a device', docs: '35.0.0 or later', source: 'Not named', mine: '37.0.0' },
		{ part: 'NDK', hint: 'Native code tools', docs: 'r28b (28.1.13356709)', source: '29.0.14206865', mine: '30.0.14904198 only' },
		{ part: 'CMake', hint: 'Native build system', docs: '3.10.2.4988404', source: 'Not named', mine: 'None' }
	];
	const works = ['17', '36', '36.1.0'];

	const notes: Record<Source, string> = {
		docs: 'The list on the 4.7 "Exporting for Android" page. It is one platform behind what the engine now compiles against.',
		source: 'What the build reads: config.gradle, inside the Android build template that ships with 4.7.2.',
		mine: 'No NDK 29 and no CMake, and the APK built first time. I cannot say they are never needed, only that this build did not ask for them.'
	};

	let source = $state<Source>('source');
</script>

<div class="sdk">
	<div class="sdk-tabs" role="group" aria-label="Whose list">
		<button type="button" aria-pressed={source === 'docs'} onclick={() => (source = 'docs')}>The 4.7 docs page</button>
		<button type="button" aria-pressed={source === 'source'} onclick={() => (source = 'source')}>The 4.7.2 source</button>
		<button type="button" aria-pressed={source === 'mine'} onclick={() => (source = 'mine')}>My Mac</button>
	</div>
	<dl aria-live="polite">
		{#each rows as row}
			{@const value = row[source]}
			{@const pinned = works.some((good) => value === good || value.startsWith(good + '.'))}
			<div class="sdk-row" class:pinned>
				<dt>{row.part}<small>{row.hint}</small></dt>
				<dd>{value}</dd>
			</div>
		{/each}
	</dl>
	<p class="sdk-note">{notes[source]}</p>
</div>
