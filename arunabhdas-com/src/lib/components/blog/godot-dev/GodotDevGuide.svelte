<script lang="ts">
	/**
	 * How to Setup Godot Game Dev Environment on Mac
	 * The seventh guide in the WezTerm window, set on the stage of the play the engine is named
	 * after: a country road, a tree, evening. Version numbers come from Godot's docs and its
	 * source. Every command and its output on the page was run on the Mac it was written on,
	 * except where the text says otherwise.
	 */
	import { onMount, setContext } from 'svelte';
	import CodeBlock from '../guide/CodeBlock.svelte';
	import Step from '../guide/Step.svelte';
	import StepTabs from '../guide/StepTabs.svelte';
	import Wall from '../guide/Wall.svelte';
	import { GUIDE_KEY, GuideProgress } from '../guide/progress.svelte';
	import FlagDeck from './FlagDeck.svelte';
	import SdkList from './SdkList.svelte';
	import blocks from './code-blocks.json';
	import '../guide/guide-base.css';
	import './godot.css';
	import '../guide/guide-end.css';

	const tabs = [
		'mac',
		'have',
		'godot',
		'hello',
		'flags',
		'templates',
		'jdk',
		'sdk',
		'quest',
		'preset',
		'build',
		'headset'
	];

	const progress = new GuideProgress('godot-dev-mac:done');
	setContext(GUIDE_KEY, { progress, blocks, path: '~/gamedev' });

	onMount(() => progress.load());

	const FIRST_GUIDE = '/blog/how-to-setup-dream-swe-dev-environment-on-macos';
	const UNREAL_GUIDE = '/blog/how-to-setup-game-dev-environment-on-mac';
	const GODOT_REQUIREMENTS = 'https://docs.godotengine.org/en/4.7/about/system_requirements.html';
	const GODOT_DOWNLOAD = 'https://godotengine.org/download/macos/';
	const GODOT_ANDROID = 'https://docs.godotengine.org/en/4.7/tutorials/export/exporting_for_android.html';
	const GODOT_CLI = 'https://docs.godotengine.org/en/4.7/tutorials/editor/command_line_tutorial.html';
	const GODOT_XR = 'https://docs.godotengine.org/en/4.7/tutorials/xr/deploying_to_android.html';
	const CONFIG_GRADLE =
		'https://github.com/godotengine/godot/blob/4.7.2-stable/platform/android/java/app/config.gradle';
	const VENDORS = 'https://github.com/GodotVR/godot_openxr_vendors';
	const IMPORT_ISSUE = 'https://github.com/godotengine/godot/issues/111645';
	const META_SETUP =
		'https://developers.meta.com/horizon/documentation/native/android/mobile-device-setup/';
	const META_TESTING =
		'https://developers.meta.com/horizon/documentation/android-apps/testing-your-app/';
</script>

<div class="blog-guide godot-dev">
	<a class="skip" href="#guide">Skip to the guide</a>
	<Wall />

	<StepTabs {progress} {tabs} />

	<header class="hero">
		<div class="shellline" aria-hidden="true">
			<div class="r1"><span class="f">╭─</span><span class="pth">~/gamedev/<b>godot</b></span><span class="br">main</span><span class="fill"></span><span class="f">─╮</span></div>
			<div class="r2"><span class="f">╰─❯</span><span><span class="typed">zsh check.zsh</span><span class="blk"></span></span></div>
		</div>
		<div>
			<h1><span>How to Setup</span><span>Godot Game Dev</span><span>Environment</span><span>on Mac</span></h1>
			<p class="lede">Twelve steps to Godot 4.7 on a Mac: the engine, a project made from the terminal, and the Android tools that turn it into an APK for a Meta Quest. A script at the end reads it all back and changes nothing.</p>
			<p class="byline"><a class="start" href="#guide">Start down the road</a><span>By <a href="https://medium.com/@arunabhdas">Arunabh Das</a></span></p>
		</div>
	</header>

	<main class="window" id="guide">
		<div class="intro">
			<div>
				<h2>The engine is the quick part</h2>
				<p class="stage">A country road. A tree. Evening.</p>
				<p>The <a href={UNREAL_GUIDE}>last guide</a> installed Unreal Engine: a launcher, a download measured in tens of gigabytes, and one particular Xcode. Godot is the other end of the scale. The editor is a single app of 343 MB, it needs no Xcode, and a project is a folder of text files.</p>
				<p>So the engine takes one command. What takes the time is the day you want your game on a device. Exporting for Android needs three more tools, Godot has to be told where one of them is, and its documentation and its source code name different versions of the others.</p>
				<p class="creed">Nobody waits for this Godot.</p>
				<dl class="dest">
					<dt>engine</dt><dd>Godot 4.7.2, on your PATH as <code>godot</code></dd>
					<dt>project</dt><dd>Two text files that run from the terminal</dd>
					<dt>exporter</dt><dd>Export templates, a JDK 17, and the right Android SDK parts</dd>
					<dt>device</dt><dd>An APK for a Meta Quest, built without opening the editor</dd>
					<dt>check</dt><dd>One script that tells you what is still missing</dd>
				</dl>
			</div>
			<div>
				<h2>Four rules for the road</h2>
				<ol class="rules">
					<li><b>Small first.</b> Install the engine and make something run. Add the Android tools on the day you want an APK, not before.</li>
					<li><b>When the page and the source disagree, read the source.</b> The build does.</li>
					<li><b>Do not trust a quiet terminal.</b> Godot can exit with 0 after printing an error, and a script that fails to load never exits at all.</li>
					<li><b>Say what you ran.</b> Every step here says whether I ran it or am passing it on.</li>
				</ol>
				<p>Everything here is for Godot 4.7.2 on Apple Silicon, using GDScript. The first five steps are all you need to make games that run on the Mac. Steps 6 to 12 are for Android, and the worked example is a Meta Quest headset.</p>
				<p>Tick each step as you finish it. Your progress stays in this browser, and the tab bar keeps count.</p>
			</div>
		</div>

		<section class="leg" style="--leg:var(--cyan)">
			<h2>Read the road</h2>
			<p>Two steps that install nothing. They tell you what you are starting with.</p>
		</section>

		<Step n={1} slug="mac" leg="cyan" seg="lookout" title="Hold your Mac up against Godot's list">
			<p>The same five lines as the last guide. They are worth running again, because this time the list is short.</p>
			<CodeBlock id="mac-check" />
			<p>On mine they print:</p>
			<CodeBlock id="mac-out" />
			<p>This is what the editor asks for, from Godot's requirements page for 4.7:</p>
			<div class="scroll">
			<table class="need">
				<thead><tr><th></th><th>Minimum</th><th>Recommended</th></tr></thead>
				<tbody>
					<tr><td>Processor</td><td colspan="2">Intel or Apple Silicon. The page's example for both columns is an Apple M1</td></tr>
					<tr><td>Memory</td><td class="num">4 GB</td><td class="num">8 GB</td></tr>
					<tr><td>Storage</td><td class="num">200 MB</td><td class="num">2 GB, with all export templates</td></tr>
					<tr><td>macOS</td><td class="num">13 on Apple Silicon, 11 on Intel</td><td class="num">13</td></tr>
					<tr><td>Graphics</td><td>Integrated, with Vulkan 1.0, or OpenGL 3.3 for the Compatibility renderer</td><td>Dedicated, with Vulkan 1.2 or OpenGL 4.6</td></tr>
				</tbody>
			</table>
			</div>
			<p>Any Apple Silicon Mac clears it. If the Mac ran the last guide, it has room to spare. The page is <a href={GODOT_REQUIREMENTS}>here</a> if you want to read the rows for yourself.</p>
		</Step>

		<Step n={2} slug="have" leg="cyan" seg="lookout" title="See what is already by the road">
			<p>Godot needs nothing else to run. Exporting for Android needs a JDK and the Android SDK, and a Mac that has been used for app development often has both already. Look before you install a second copy.</p>
			<CodeBlock id="have-check" />
			<p>On mine:</p>
			<CodeBlock id="have-out" />
			<p>So this Mac already had Homebrew, a JDK 17 that arrived with a JetBrains editor, and an Android SDK that Android Studio put in its usual place. I installed none of them for this guide. Steps 7 and 8 say what to do if yours come back empty.</p>
			<p class="side-note"><b>Only making games for the Mac?</b> Then a missing JDK or SDK does not matter. Do steps 3 to 5 and stop.</p>
		</Step>

		<section class="leg" style="--leg:var(--green)">
			<h2>Bring the engine</h2>
			<p>Three steps: the install, a first project, and the handful of flags that make Godot a good terminal program.</p>
		</section>

		<Step n={3} slug="godot" leg="green" seg="engine" title="Install the engine with one line">
			<CodeBlock id="godot-install" />
			<p>It ends like this:</p>
			<CodeBlock id="godot-install-out" />
			<p>Homebrew does two things there. It puts <code>Godot.app</code> in Applications, and it links the program inside it onto your PATH as <code>godot</code>. The second is the one this guide uses. Ask it who it is:</p>
			<CodeBlock id="godot-version" />
			<CodeBlock id="godot-version-out" />
			<p class="note ok"><b>You should see</b> a version that starts with <code>4.7</code>. Keep the whole string in mind: step 6 needs the part up to the word <code>stable</code>.</p>
			<p class="side-note"><b>No Homebrew?</b> The same app is a download from <a href={GODOT_DOWNLOAD}>godotengine.org</a>, as one universal build for Intel and Apple Silicon. Drag it to Applications. You will not get the <code>godot</code> command that way, so wherever this guide types <code>godot</code>, use <code>/Applications/Godot.app/Contents/MacOS/Godot</code>.</p>
		</Step>

		<Step n={4} slug="hello" leg="green" seg="engine" title="Make a project out of two files">
			<p>A Godot project is a folder with a file called <code>project.godot</code> in it. The editor will make one for you, but it is worth writing the first one by hand, because then you know there is nothing else to it.</p>
			<CodeBlock id="hello-make" />
			<p>The second file is a script that is its own program: it extends <code>SceneTree</code>, does its work, and quits. Run it:</p>
			<CodeBlock id="hello-run" />
			<CodeBlock id="hello-out" />
			<p class="note ok"><b>You should see</b> the engine's banner, then your two lines. That is the engine installed, a project found, a script compiled and run, and the terminal handed back.</p>
			<div class="note">
				<p><b>The physics line is not decoration.</b> Jolt is the 3D physics engine that new projects get, but only because the editor writes that setting into the projects it creates. A <code>project.godot</code> written by hand gets Godot's older physics unless it asks for Jolt, as this one does.</p>
			</div>
			<p>To see the same folder in the editor:</p>
			<CodeBlock id="hello-editor" />
			<p class="side-note"><b>I did not run that last one.</b> Everything in this guide was done without opening the editor. The flag is from Godot's <a href={GODOT_CLI}>command line reference</a>.</p>
		</Step>

		<Step n={5} slug="flags" leg="green" seg="engine" title="Learn the flags that keep a terminal honest">
			<p>Godot is a better terminal program than its reputation as a visual editor suggests. These are the eight flags I used, and what each one is for.</p>
			<figure class="plate wide">
				<FlagDeck />
				<figcaption>Press each one. All eight were used in writing this guide.</figcaption>
			</figure>
			<p>One of them needs a warning. Make a script with a mistake in it, and check it:</p>
			<CodeBlock id="broken-make" />
			<CodeBlock id="broken-out" />
			<p>Read the last line. Godot found two errors, said so, and exited with 0. A build script that trusts the exit code will pass that file. Search the output for the words instead:</p>
			<CodeBlock id="check-all" />
			<div class="note bad">
				<p><b>The other half of the trap.</b> Run that broken script without <code>--check-only</code> and Godot prints the same errors, then waits for ever: the script was meant to call <code>quit()</code>, and it never loaded. My first test run sat for ten minutes that way. Check scripts before you run them, and give anything unattended a time limit.</p>
			</div>
		</Step>

		<section class="leg" style="--leg:var(--purple)">
			<h2>Bring the exporter</h2>
			<p>Three steps, and only for Android. Godot runs your game on the Mac with nothing more than you have now.</p>
		</section>

		<Step n={6} slug="templates" leg="purple" seg="exporter" title="Fetch the export templates">
			<p>To export, Godot needs a copy of the engine built for the target device. These copies are the export templates, and they are a separate download: one 1.28 GB file that holds every platform.</p>
			<p>For Android you need four files out of it. This downloads the archive and unpacks only those:</p>
			<CodeBlock id="templates-get" />
			<CodeBlock id="templates-out" />
			<p>The file that matters most is <code>android_source.zip</code>. It is the Android project that Godot unpacks into your game's folder and builds with Gradle in step 11.</p>
			<p class="note"><b>The folder name is exact.</b> Godot looks for templates in a folder named after itself: the output of <code>godot --version</code> up to the word <code>stable</code>. For this engine that is <code>4.7.2.stable</code>. A folder called <code>4.7.2</code> is not found.</p>
			<p class="side-note"><b>Want every platform?</b> Unpack the whole archive into the same folder, without the list of names. Godot's requirements page puts the full set at up to 1.5 GB.</p>
		</Step>

		<Step n={7} slug="jdk" leg="purple" seg="exporter" title="Give Godot a JDK, then tell it where">
			<p>The Android build runs on Gradle, and Gradle runs on Java. Godot's docs ask for OpenJDK 17, and its build file says 17 is the minimum. This line installs one only if step 2 found none:</p>
			<CodeBlock id="jdk-install" />
			<p class="side-note"><b>I did not run the install.</b> This Mac already had a JDK 17, so the left half of that line succeeded and the right half never ran. Homebrew does list <code>temurin@17</code>.</p>
			<p>Having a JDK is not enough. My first export stopped with this:</p>
			<CodeBlock id="jdk-error" />
			<p>Godot keeps the JDK's path in its own settings file. It fills that in from <code>JAVA_HOME</code> the first time it writes the file, and on my Mac <code>JAVA_HOME</code> was not set that day, so it wrote an empty path and kept it. Look, fill it in, and look again:</p>
			<CodeBlock id="jdk-tell" />
			<CodeBlock id="jdk-tell-out" />
			<p>Notice the other line. Godot had found the Android SDK without help, because it looks in <code>ANDROID_HOME</code> and then in <code>~/Library/Android/sdk</code>.</p>
			<p class="side-note"><b>Prefer a window?</b> The same two paths are in the editor under <b>Editor Settings, Export, Android</b>, as <b>Java SDK Path</b> and <b>Android SDK Path</b>. If the settings file does not exist yet, run any <code>godot</code> command once and it will.</p>
		</Step>

		<Step n={8} slug="sdk" leg="purple" seg="exporter" title="Match the Android SDK to the source, not the page">
			<p>This is the step where the documentation will send you the wrong way. Godot's page on exporting for Android gives a list of SDK parts to install. The engine's own build file gives a different, newer list. I had neither list exactly, and the build worked.</p>
			<figure class="plate wide">
				<SdkList />
				<figcaption>Press each one. A green bar marks a value that matches what built the APK in step 11. Read in December 2026 from the <a href={GODOT_ANDROID}>docs page</a> and from <a href={CONFIG_GRADLE}>config.gradle</a> at the 4.7.2 tag.</figcaption>
			</figure>
			<p>See what your SDK holds:</p>
			<CodeBlock id="sdk-look" />
			<CodeBlock id="sdk-look-out" />
			<p>You want <code>36.1.0</code> under build-tools and <code>android-36</code> under platforms. If either is missing, the SDK's own manager adds them:</p>
			<CodeBlock id="sdk-add" />
			<p class="side-note"><b>I did not run that either.</b> Both parts were already there. The command is the one from Godot's docs, with the source's version numbers in place of the page's.</p>
			<div class="note">
				<p><b>No Android SDK at all?</b> The simplest way to get one where Godot expects it is to install Android Studio and let its first-run wizard finish. Homebrew also has <code>android-commandlinetools</code> if you would rather not have the IDE. I have used neither route for this guide, so check where the SDK lands and set <code>ANDROID_HOME</code> to it.</p>
			</div>
		</Step>

		<section class="leg" style="--leg:var(--yellow)">
			<h2>Send it out</h2>
			<p>Four steps from a folder of text to an APK, with a Meta Quest as the device.</p>
		</section>

		<Step n={9} slug="quest" leg="yellow" seg="delivery" title="Add the Quest plugin and switch OpenXR on">
			<p>Godot speaks OpenXR, which is how it talks to a headset. Since 4.6 it can build for most Android headsets on its own. For a Quest you still want the <a href={VENDORS}>Godot OpenXR Vendors plugin</a>: it adds the lines to the app's manifest that tell the headset this is a VR app and which models it runs on. Step 11 shows the difference.</p>
			<p>Start a second project and put the plugin in it. Version 5.2.0 is the one for Godot 4.6 and later:</p>
			<CodeBlock id="plugin-get" />
			<CodeBlock id="plugin-out" />
			<p>Now the project: the same kind of <code>project.godot</code> as before with three more sections, a scene with a box to look at, and a script that hands the picture to the headset if there is one.</p>
			<CodeBlock id="project-make" />
			<p>Check that it loads on the Mac. Five frames, no headset, then out:</p>
			<CodeBlock id="project-run" />
			<CodeBlock id="project-run-out" />
			<ul>
				<li><b>The two renderer lines</b> choose the Compatibility renderer on every device. Godot's pages disagree about which renderer suits a standalone headset. The official sample projects I looked at use this one, so I did too.</li>
				<li><b><code>openxr/startup_alert=false</code></b> stops Godot raising an alert when OpenXR fails to start, which on a Mac is every time.</li>
				<li><b><code>openxr/foveation_eye_tracked=false</code></b> is there because of what I found in the first APK I built: a permission to use eye tracking, in a game that never looks at your eyes. It came from this setting, which is on by default.</li>
			</ul>
			<p class="note"><b>Not tried on a headset.</b> The scene and the script are the smallest that load and export. I had no Quest connected while writing this, so I have not seen the box through a lens.</p>
		</Step>

		<Step n={10} slug="preset" leg="yellow" seg="delivery" title="Write the export preset by hand">
			<p>An export preset is a named set of choices: which platform, which files, what to call the app. The editor keeps them in <code>export_presets.cfg</code>, in the project folder, and that file can be written by hand too. Anything you leave out of the options takes its default.</p>
			<CodeBlock id="preset-make" />
			<ul>
				<li><b><code>use_gradle_build</code></b> has Godot build a real Android project, which the plugin needs in order to add its part.</li>
				<li><b><code>arm64-v8a</code></b> is the kind of processor a Quest has.</li>
				<li><b><code>xr_mode=1</code></b> means OpenXR. Together with <code>openxr/enabled</code> in the project, it is what makes the app start in the headset and not on a flat panel.</li>
				<li><b><code>enable_meta_plugin</code></b> turns on the Meta half of the plugin from step 9. Turn on one vendor only.</li>
				<li><b><code>unique_name</code></b> is the app's identity on the device. Change it to a name of your own before you install anything.</li>
			</ul>
			<p>The two empty filter lines look like they could go. They cannot. Without them, every command prints this pair:</p>
			<CodeBlock id="preset-error" />
		</Step>

		<Step n={11} slug="build" leg="yellow" seg="delivery" title="Build the APK and read its label">
			<p>One command exports. The first time, the extra flag unpacks the Android project from step 6 into an <code>android</code> folder beside your game.</p>
			<CodeBlock id="build-apk" />
			<CodeBlock id="build-out" />
			<p>The complaint about an icon is harmless, and goes when the project has one. The APK is there. The <code>android</code> folder it left behind is 1.0 GB, belongs to the build and not to your game, and should be in your <code>.gitignore</code> along with <code>build</code> and <code>.godot</code>.</p>
			<p>Now check that the headset will know what it has been given. An APK carries a manifest, and the SDK has a tool that reads it:</p>
			<CodeBlock id="apk-read" />
			<CodeBlock id="apk-out" />
			<p>The last two lines are the plugin's work. The first says the app is VR. The second lists the headsets it supports. I know they come from the plugin because my first try at this project built without it, by accident, and those two lines were not there. Everything above them was.</p>
			<p class="side-note"><b>Who signed it?</b> Godot made itself a debug key the first time I exported, at <code>~/Library/Application Support/Godot/keystores/debug.keystore</code>, and used that. If you would rather it used the key Android Studio uses, so that both can update the same installed app, set these before the build:</p>
			<CodeBlock id="key-env" />
		</Step>

		<Step n={12} slug="headset" leg="yellow" seg="delivery" title="Put it on the headset, and what to do when it will not go">
			<p>This is the one step I could not run. The instructions are Meta's, read from its developer pages in December 2026, and passed on as I understood them.</p>
			<ul>
				<li><b>Become a developer.</b> Developer mode needs a verified Meta account that belongs to a developer team. A team of one will do.</li>
				<li><b>Turn developer mode on.</b> In the Meta Horizon app on your phone: the headset icon, your headset, <b>Headset Settings</b>, <b>Developer Mode</b>.</li>
				<li><b>Plug it in.</b> Use a USB-C data cable. Put the headset on and allow USB debugging when it asks.</li>
			</ul>
			<CodeBlock id="adb-install" />
			<p>Apps you install this way do not sit with the ones from the store. Meta's pages say to look in the library under <b>Unknown Sources</b>. The details are on Meta's <a href={META_SETUP}>device setup</a> and <a href={META_TESTING}>testing</a> pages, and they change more often than Godot does.</p>
			<h4>What went wrong for me on the way here</h4>
			<div class="scroll">
			<table class="need reports">
				<thead><tr><th>What happens</th><th>What it was</th></tr></thead>
				<tbody>
					<tr>
						<td>A command never comes back</td>
						<td>A script with a parse error, run with <code>-s</code>. It cannot reach its own <code>quit()</code>. Step 5 has the check that catches it first.</td>
					</tr>
					<tr>
						<td>"A valid Java SDK path is required"</td>
						<td>The empty JDK path in Godot's settings file. Step 7.</td>
					</tr>
					<tr>
						<td>Two errors about <code>include_filter</code></td>
						<td>A hand-written preset without the two filter lines. Step 10.</td>
					</tr>
					<tr>
						<td>The first <code>--import</code> crashes</td>
						<td>See below. It happens once, and only with the plugin in the project.</td>
					</tr>
					<tr>
						<td>The APK asks for eye tracking</td>
						<td><code>openxr/foveation_eye_tracked</code>, which is on unless you turn it off. Step 9.</td>
					</tr>
				</tbody>
			</table>
			</div>
			<p>The crash deserves its own lines, because it looks worse than it is. In a project that has just been given the plugin, the first import on its own dies and the second is fine:</p>
			<CodeBlock id="import-twice" />
			<CodeBlock id="import-out" />
			<p>I ran that four ways to be sure: with the plugin and no cache it crashes once, with a cache it does not, without the plugin it never does. Exporting straight away, as step 11 does, imports as part of the export and did not crash. There is an <a href={IMPORT_ISSUE}>open report</a> on Godot's tracker about headless imports crashing in projects with extensions, which may be the same thing. If a script of yours runs <code>--import</code> first, let it try twice.</p>
		</Step>

		<section class="leg" style="--leg:var(--cursor)" id="check">
			<h2>Check the whole road</h2>
			<p>One script reads everything the twelve steps set up. It changes nothing.</p>
		</section>
		<div class="col" style="margin-top:1em">
			<p>Save this as <code>check.zsh</code> and run it with <code>zsh check.zsh</code>.</p>
			<CodeBlock id="check" />
			<p>This is what it prints on my Mac now, with everything in place:</p>
			<CodeBlock id="check-out" />
			<p>A green tick means the row is ready. A yellow mark is something that may be fine and that you should look at. A red cross is something a step above fixes: the Godot row is step 3, templates step 6, the two JDK rows step 7, and the three Android rows step 8.</p>
			<p>Before step 3, the same script would have crossed the Godot and templates rows on this Mac. After step 6 and before step 7 it would have crossed only <code>Godot's JDK</code>, which is the row I wrote it for.</p>
			<h4>When the engine updates</h4>
			<p><code>brew upgrade --cask godot</code> brings the next release. Three things then move with it: the templates folder takes the new version's name, the settings file's name follows the minor version, and <code>config.gradle</code> may ask for a newer platform and build-tools. Read that file at the new tag before you read the docs page.</p>
		</div>
	</main>

	<section class="clearing" aria-labelledby="end">
		<div>
			<h2 id="end">Godot arrives</h2>
			<p class="say">Morning on the road. The tree has four or five leaves, the engine is installed, and the APK is built. Nobody had to wait. Go and make the game.</p>
		</div>
		<div class="readout" role="img" aria-label="Terminal output: Godot 4.7.2, APK built">
			<div><span class="p1">❯</span> zsh check.zsh</div>
			<div class="big">Godot 4.7.2</div>
			<div class="big go2">APK built</div>
		</div>
	</section>
	<footer>
		<div class="colophon">
		<p>Version numbers read in December 2026 from Godot's <a href={GODOT_REQUIREMENTS}>requirements</a>, <a href={GODOT_ANDROID}>Android export</a> and <a href={GODOT_XR}>XR deployment</a> pages and from its <a href={CONFIG_GRADLE}>source</a>, for Godot 4.7.2. The command output on this page is from a 16-inch MacBook Pro with an M5 Max, running macOS 26.7. The APK was built and inspected there, and has not been run on a headset. This guide follows <a href={UNREAL_GUIDE}>How to Setup Unreal Game Dev Environment on Mac</a> and <a href={FIRST_GUIDE}>How to Setup Dream SWE Dev Environment on macOS</a>, by <a href="https://medium.com/@arunabhdas">Arunabh Das</a>. More on <a href="https://github.com/arunabhdas">GitHub</a>.</p>
		<p>Godot Engine is the work of the Godot Foundation and its contributors. Meta Quest is a trademark of Meta, and Android of Google. The stage direction is Samuel Beckett's. No em-dashes were harmed in the making of this guide.</p>
		<p><button class="reset" type="button" onclick={() => progress.reset()}>Clear my progress</button></p>
		</div>
	</footer>
</div>
