<script lang="ts">
	/**
	 * Where each Android command lives. Press a tool to see the folder it sits in,
	 * the SDK Manager row that installs it, and whether step 6 puts it on PATH.
	 */
	type Tool = {
		name: string;
		folder: string;
		pkg: string;
		onPath: boolean;
		says: string;
	};

	const tools: Tool[] = [
		{
			name: 'adb',
			folder: '$ANDROID_HOME/platform-tools',
			pkg: 'Android SDK Platform-Tools',
			onPath: true,
			says: 'Talks to every phone and emulator: install an app, read the log, open a shell.'
		},
		{
			name: 'emulator',
			folder: '$ANDROID_HOME/emulator',
			pkg: 'Android Emulator',
			onPath: true,
			says: 'Starts a virtual device from the terminal, without opening Android Studio.'
		},
		{
			name: 'sdkmanager',
			folder: '$ANDROID_HOME/cmdline-tools/latest/bin',
			pkg: 'Android SDK Command-line Tools (latest)',
			onPath: true,
			says: 'Installs and updates SDK packages. This is the folder step 5 has to add, because the setup wizard may leave it out.'
		},
		{
			name: 'avdmanager',
			folder: '$ANDROID_HOME/cmdline-tools/latest/bin',
			pkg: 'Android SDK Command-line Tools (latest)',
			onPath: true,
			says: 'Creates and deletes virtual devices. It ships in the same package as sdkmanager.'
		},
		{
			name: 'aapt2',
			folder: '$ANDROID_HOME/build-tools/36.0.0',
			pkg: 'Android SDK Build-Tools',
			onPath: false,
			says: 'Packages resources into an APK. Gradle picks the build-tools version each project asks for, so this folder stays off PATH on purpose.'
		},
		{
			name: 'java',
			folder: 'Android Studio.app/Contents/jbr/Contents/Home/bin',
			pkg: 'Android Studio itself',
			onPath: false,
			says: 'The JDK that ships inside Android Studio. It is not part of the SDK. Step 7 points JAVA_HOME at it.'
		}
	];

	let picked = $state(0);
	const tool = $derived(tools[picked]);
</script>

<div class="tm">
	<div class="tm-row" role="group" aria-label="Android command-line tools">
		{#each tools as item, index}
			<button type="button" aria-pressed={picked === index} onclick={() => (picked = index)}>
				{item.name}
			</button>
		{/each}
	</div>
	<dl aria-live="polite">
		<div class="tm-line">
			<dt>lives in</dt>
			<dd><code>{tool.folder}</code></dd>
		</div>
		<div class="tm-line">
			<dt>installed by</dt>
			<dd>{tool.pkg}</dd>
		</div>
		<div class="tm-line" class:on={tool.onPath}>
			<dt>on PATH</dt>
			<dd>{tool.onPath ? 'Yes, after step 6' : 'No'}</dd>
		</div>
	</dl>
	<p class="tm-says">{tool.says}</p>
</div>
