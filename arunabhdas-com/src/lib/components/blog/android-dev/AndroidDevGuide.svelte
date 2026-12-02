<script lang="ts">
	/**
	 * How to Setup Android Dev Environment on Mac
	 * The sixth guide in the WezTerm window, set in a greenhouse at night: one building,
	 * a few lines run out to it, and something small and green by morning. Version numbers
	 * and requirements come from Google's Android developer pages. The check script's
	 * output is from the Mac it was written on, before anything was installed.
	 */
	import { onMount, setContext } from 'svelte';
	import CodeBlock from '../guide/CodeBlock.svelte';
	import Step from '../guide/Step.svelte';
	import StepTabs from '../guide/StepTabs.svelte';
	import Wall from '../guide/Wall.svelte';
	import { GUIDE_KEY, GuideProgress } from '../guide/progress.svelte';
	import ToolMap from './ToolMap.svelte';
	import blocks from './code-blocks.json';
	import wizard1 from './assets/wizard-1.webp';
	import wizard2 from './assets/wizard-2.webp';
	import wizard3 from './assets/wizard-3.webp';
	import wizard4 from './assets/wizard-4.webp';
	import wizard5 from './assets/wizard-5.webp';
	import wizard6 from './assets/wizard-6.webp';
	import wizard7 from './assets/wizard-7.webp';
	import '../guide/guide-base.css';
	import './android.css';
	import '../guide/guide-end.css';

	const tabs = [
		'mac',
		'map',
		'studio',
		'wizard',
		'sdk',
		'path',
		'jdk',
		'cli',
		'emulator',
		'app',
		'phone',
		'tune',
		'trouble'
	];

	const progress = new GuideProgress('android-dev-mac:done');
	setContext(GUIDE_KEY, { progress, blocks, path: '~/android' });

	onMount(() => progress.load());

	const FIRST_GUIDE = '/blog/how-to-setup-dream-swe-dev-environment-on-macos';
	const STUDIO = 'https://developer.android.com/studio';
	const TOOLBOX = 'https://www.jetbrains.com/toolbox-app/';
	const STUDIO_INSTALL = 'https://developer.android.com/studio/install';
	const AGP = 'https://developer.android.com/build/releases/gradle-plugin';
	const JDKS = 'https://developer.android.com/build/jdks';
	const SDKMANAGER = 'https://developer.android.com/tools/sdkmanager';
	const ANDROID_CLI = 'https://developer.android.com/tools/agents/android-cli';
	const ADB = 'https://developer.android.com/tools/adb';
	const OPTIMIZE = 'https://developer.android.com/build/optimize-your-build';

	const sdkTools = [
		{ label: 'Android SDK Build-Tools', hint: 'The compilers and packagers Gradle calls', value: 'Keep' },
		{ label: 'Android SDK Command-line Tools (latest)', hint: 'sdkmanager and avdmanager, for the terminal', value: 'Tick', key: true },
		{ label: 'Android Emulator', hint: 'Runs virtual devices on this Mac', value: 'Keep' },
		{ label: 'Android SDK Platform-Tools', hint: 'adb and fastboot', value: 'Keep' },
		{ label: 'NDK (Side by side)', hint: 'Only for C and C++ code in your app', value: 'Your call' },
		{ label: 'CMake', hint: 'Only alongside the NDK', value: 'Your call' }
	];
</script>

{#snippet shot(src: string, alt: string)}
	<figure class="plate shots">
		<a href={src} target="_blank" rel="noopener"><img {src} {alt} width="1400" height="1055" loading="lazy" /></a>
	</figure>
{/snippet}

<div class="blog-guide android-dev">
	<a class="skip" href="#guide">Skip to the guide</a>
	<Wall />

	<StepTabs {progress} {tabs} />

	<header class="hero">
		<div class="shellline" aria-hidden="true">
			<div class="r1"><span class="f">╭─</span><span class="pth">~/android/<b>studio</b></span><span class="br">main</span><span class="fill"></span><span class="f">─╮</span></div>
			<div class="r2"><span class="f">╰─❯</span><span><span class="typed">zsh doctor.zsh</span><span class="blk"></span></span></div>
		</div>
		<div>
			<h1><span>How to Setup</span><span>Android Dev</span><span>Environment</span><span>on Mac</span></h1>
			<p class="lede">Thirteen steps to Android development on a Mac: Android Studio, the SDK, a terminal that can find all of it, an emulator, and a real phone. A script at the end reads it all back and changes nothing.</p>
			<p class="byline"><a class="start" href="#guide">Start building</a><span>By <a href="https://medium.com/@arunabhdas">Arunabh Das</a></span></p>
		</div>
	</header>

	<main class="window" id="guide">
		<div class="intro">
			<div>
				<h2>One app, five folders</h2>
				<p>The <a href={FIRST_GUIDE}>first guide in this series</a> built a Mac for writing software. This one adds what an Android app needs on top of it.</p>
				<p>Installing Android Studio is the easy part: one command and a wizard. What trips people up comes afterwards. The wizard scatters the toolchain across five folders, tells your terminal about none of them, and leaves two separate things free to disagree about which Java to use.</p>
				<p class="creed">Know where everything lands, and the rest is typing.</p>
				<dl class="dest">
					<dt>ide</dt><dd>Android Studio, from Homebrew or JetBrains Toolbox</dd>
					<dt>sdk</dt><dd>The Android SDK in <code>~/Library/Android/sdk</code></dd>
					<dt>terminal</dt><dd><code>adb</code>, <code>emulator</code>, and <code>sdkmanager</code> on your <code>PATH</code></dd>
					<dt>java</dt><dd>One JDK, shared by Android Studio and the terminal</dd>
					<dt>devices</dt><dd>An emulator built for Apple Silicon, and your own phone</dd>
					<dt>check</dt><dd>One script that tells you what is still missing</dd>
				</dl>
			</div>
			<div>
				<h2>Four rules for the build</h2>
				<ol class="rules">
					<li><b>Let Android Studio own the SDK.</b> One SDK folder, managed by one tool. A second copy from Homebrew is how two versions of <code>adb</code> end up fighting.</li>
					<li><b>One JDK everywhere.</b> The Run button and <code>./gradlew</code> should use the same Java, or each starts its own slow Gradle daemon.</li>
					<li><b>Match the chip.</b> On Apple Silicon, an emulator is fast only with an <code>arm64-v8a</code> system image.</li>
					<li><b>Prove it from the terminal.</b> If a clean shell can build and install the app, so can a script, a teammate, and CI.</li>
				</ol>
				<p>Everything here was read from Google's pages in December 2026, when the stable release was Android Studio Rabbit 2. Names of buttons move a little between releases. The folders and commands have been stable for years.</p>
				<p>Tick each step as you finish it. Your progress stays in this browser, and the tab bar keeps count.</p>
			</div>
		</div>

		<section class="leg" style="--leg:var(--cyan)">
			<h2>Read the plot</h2>
			<p>Two steps that install nothing. They tell you what you are starting with, and where things are about to go.</p>
		</section>

		<Step n={1} slug="mac" leg="cyan" seg="survey" title="Hold your Mac up against Google's list">
			<p>Five lines tell you whether this Mac has room for Android Studio and an emulator.</p>
			<CodeBlock id="mac-check" />
			<p>This is what Google asks for on its <a href={STUDIO_INSTALL}>install page</a>:</p>
			<div class="scroll">
			<table class="need">
				<thead><tr><th></th><th>Minimum</th><th>Recommended</th></tr></thead>
				<tbody>
					<tr><td>Processor</td><td>Apple M1, or a 6th generation Intel Core</td><td>The latest Apple Silicon</td></tr>
					<tr><td>Memory</td><td class="num">8 GB, or 16 GB with the emulator</td><td class="num">32 GB</td></tr>
					<tr><td>macOS</td><td class="num">macOS 12</td><td class="num">The latest</td></tr>
					<tr><td>Free disk</td><td class="num">8 GB, or 16 GB with the emulator</td><td class="num">An SSD with 32 GB or more</td></tr>
					<tr><td>Screen</td><td class="num">1280 x 800</td><td class="num">1920 x 1080</td></tr>
				</tbody>
			</table>
			</div>
			<p>Treat the emulator column as the real minimum. You will run an emulator, and it is a second computer living in your memory next to the IDE, Gradle, and a browser full of documentation.</p>
			<div class="note">
				<p><b>On an Intel Mac?</b> It still works, but Google says it is phasing out support for Macs with Intel chips. Everything below assumes Apple Silicon. On Intel, read <code>x86_64</code> wherever this guide says <code>arm64-v8a</code>.</p>
			</div>
		</Step>

		<Step n={2} slug="map" leg="cyan" seg="survey" title="Learn the five folders before you fill them">
			<p>An Android setup is not one install. It is an app, an SDK, and three folders of state that appear as you work. Knowing them now saves the usual hour of searching later.</p>
			<div class="scroll">
			<table class="need wrap places">
				<thead><tr><th>Folder</th><th>What lives there</th></tr></thead>
				<tbody>
					<tr><td>/Applications/Android Studio.app</td><td>The IDE, and inside it a JDK called the JetBrains Runtime. Step 3 puts it there, or in <code>~/Applications</code> if you install with JetBrains Toolbox.</td></tr>
					<tr><td>~/Library/Android/sdk</td><td>The Android SDK: platforms, build tools, <code>adb</code>, the emulator, and system images. Step 4 fills it. This is the folder that grows.</td></tr>
					<tr><td>~/.android</td><td>Your virtual devices under <code>avd</code>, and the key <code>adb</code> uses to identify this Mac to a phone.</td></tr>
					<tr><td>~/.gradle</td><td>Gradle's downloads and build caches, shared by every project. Step 12 adds a settings file here.</td></tr>
					<tr><td>~/AndroidStudioProjects</td><td>Where the New Project wizard saves your code unless you tell it otherwise.</td></tr>
				</tbody>
			</table>
			</div>
			<p>Only the first is an application. The other four are ordinary folders in your home directory, which means two useful things. Nothing here needs <code>sudo</code>. And if the setup ever gets into a bad state, you can delete a folder and let the tools rebuild it.</p>
			<p class="side-note"><b>Which ones are safe to delete?</b> <code>~/.gradle/caches</code> always. The SDK and <code>~/.android/avd</code> too, at the cost of downloading them again. Your projects, obviously, never.</p>
		</Step>

		<section class="leg" style="--leg:var(--green)">
			<h2>Raise the glass</h2>
			<p>Three steps in Android Studio. The downloads are the long part, so start them and read ahead.</p>
		</section>

		<Step n={3} slug="studio" leg="green" seg="studio" title="Install Android Studio">
			<p>There are two good ways to get it. Pick one and stay with it, because whichever tool installs Android Studio is also the one that should update it.</p>
			<h4>Route A: Homebrew</h4>
			<p>The shortest path, and the right one if you want a single Android Studio that stays on the current stable release. Homebrew from the first guide installs it in one line, and picks the Apple Silicon build for you:</p>
			<CodeBlock id="studio-brew" />
			<p>Prefer to do it by hand? Download the <code>.dmg</code> from <a href={STUDIO}>developer.android.com/studio</a>, taking the one marked for Apple chips, open it, and drag <b>Android Studio</b> into Applications. Either way:</p>
			<CodeBlock id="studio-check" />
			<p class="note ok"><b>You should see</b> a version number. Android Studio Rabbit 2 reports <code>2026.2</code>. Yours may be newer, which is fine.</p>
			<h4>Route B: JetBrains Toolbox</h4>
			<p>Android Studio is built on IntelliJ, and JetBrains' <a href={TOOLBOX}>Toolbox App</a> can install and manage it alongside the other JetBrains IDEs. Take this route if you want more than one Android Studio on the Mac, such as the stable release for work and a preview build for trying what is next, or if you need to stay on an older release because a project has not moved to the newest Gradle plugin.</p>
			<p>Install the Toolbox first. If you added it in step 11 of the <a href={FIRST_GUIDE}>first guide</a>, you already have it.</p>
			<CodeBlock id="toolbox-brew" />
			<p>The Toolbox lives in the menu bar. Click its icon, then:</p>
			<ul>
				<li>Sign in if it asks. A free JetBrains account is enough, and Android Studio itself needs no license.</li>
				<li>Scroll the list of available tools to <b>Android Studio</b> and click <b>Install</b>.</li>
				<li>For anything other than the newest stable release, open the menu beside Android Studio instead and choose <b>Other versions</b>. Older releases and preview builds are listed there, and each one installs next to the others.</li>
			</ul>
			<p>The Toolbox puts apps in the Applications folder inside your home folder, not the one at the top of the disk. Check what arrived:</p>
			<CodeBlock id="toolbox-check" />
			<p class="note ok"><b>You should see</b> one line per installed Android Studio, then a version number.</p>
			<p>Three things are different from here on if you chose this route:</p>
			<ul>
				<li><b>The path.</b> Wherever this guide writes <code>/Applications/Android Studio.app</code>, yours is <code>~/Applications/Android Studio.app</code>. Step 7 has a block for it.</li>
				<li><b>Updates.</b> The Toolbox offers them, and its settings for each tool let you update automatically or only when you say so. Do not also install the Homebrew cask.</li>
				<li><b>Going back.</b> After an update, the same menu offers a rollback to the version you had before. That is the quickest way out when a new release breaks a project.</li>
			</ul>
			<p class="side-note"><b>Several versions, one SDK.</b> Every Android Studio you install shares the SDK in <code>~/Library/Android/sdk</code> and the emulators in <code>~/.android</code>. Only the IDE and its bundled JDK are duplicated.</p>
			<p class="note"><b>Skip the other Android casks.</b> Homebrew also offers <code>android-commandlinetools</code> and <code>android-platform-tools</code>. They are good on a build server that has no IDE. Here they would create a second SDK in a different folder, which is exactly what rule one is there to prevent.</p>
		</Step>

		<Step n={4} slug="wizard" leg="green" seg="studio" title="Run the setup wizard, the Custom way">
			<p>Open Android Studio. The first launch is a wizard, and its whole job is to create the SDK folder from step 2. It may first ask whether to import settings from an older install and whether to send usage statistics to Google. Answer those as you like. Then come six screens.</p>
			<h4>1. Welcome</h4>
			<p>Nothing to decide. Click <b>Next</b>.</p>
			{@render shot(wizard1, 'The Welcome screen of the Android Studio Setup Wizard, with Cancel, Previous, Next, and Finish buttons.')}
			<h4>2. Install Type</h4>
			<p>Choose <b>Custom</b>. Standard installs much the same things, but it does so without showing you. Custom puts every component, its size, and the folder it is going to on screen before anything is downloaded, which is exactly what rule one asks for.</p>
			{@render shot(wizard2, 'The Install Type screen with two options, Standard and Custom. Custom is selected.')}
			<h4>3. SDK Components Setup</h4>
			<ul>
				<li><b>Android SDK</b> and <b>Android SDK Platform</b> are ticked and greyed out. They are required. The platform is the newest release, which on my Mac was Android 17.0, API level 37.0.</li>
				<li>Tick <b>Android Virtual Device</b>. At about 2 GB it is most of the download, and it is the system image an emulator boots from. Taking it now saves a second wait in step 9.</li>
				<li>Read <b>Android SDK Location</b>. It should be <code>/Users/</code>, your username, then <code>/Library/Android/sdk</code>. Leave it alone. Every tutorial, script, and answer you find later assumes that path, and so does the rest of this guide.</li>
				<li>Compare <b>Total download size</b> with <b>Available disk space</b> at the bottom right, then click <b>Next</b>.</li>
			</ul>
			{@render shot(wizard3, 'The SDK Components Setup screen. Android SDK, Android SDK Platform, Android 17.0 API 37.0, and Android Virtual Device are ticked. The Android SDK Location is Library/Android/sdk in the home folder. Total download size is 2.61 GB.')}
			<h4>4. Verify Settings</h4>
			<p>This is the receipt, and the reason for choosing Custom. Check two lines before you go on.</p>
			<ul>
				<li><b>SDK Folder</b> is still <code>~/Library/Android/sdk</code>, written out in full.</li>
				<li>The system image says <b>ARM 64 v8a</b>. That is rule three: an image built for Apple Silicon.</li>
			</ul>
			<p>The list also tells you what is not coming. There is an emulator, build tools, a platform, and platform tools, but no command-line tools. Step 5 adds those.</p>
			{@render shot(wizard4, 'The Verify Settings screen. Setup Type is Custom. The components to download are Android Emulator, Android SDK Build-Tools 36, Android SDK Platform 37.0, Android SDK Platform-Tools, Google Play ARM 64 v8a System Image, and Sources for Android 37.0.')}
			<h4>5. License Agreement</h4>
			<p>There are two licenses in the left list, one for the SDK and one for the ARM system image. A name in bold with an asterisk has not been accepted yet. Click each license in turn and choose <b>Accept</b>. <b>Next</b> stays grey until both are done.</p>
			<figure class="plate wide shots">
				<div class="pair">
					<a href={wizard5} target="_blank" rel="noopener"><img src={wizard5} alt="The License Agreement screen with the SDK license accepted. The ARM license is still bold with an asterisk, and the Next button is disabled." width="1400" height="1055" loading="lazy" /></a>
					<a href={wizard6} target="_blank" rel="noopener"><img src={wizard6} alt="The License Agreement screen with both licenses accepted. No asterisks remain, and the Next button is enabled." width="1400" height="1055" loading="lazy" /></a>
				</div>
				<figcaption>Before and after. In the first, one license is still starred and <b>Next</b> is grey. In the second, both are accepted.</figcaption>
			</figure>
			<h4>6. Downloading Components</h4>
			<p>Now it downloads, starting with the emulator. Leave it running and read ahead. When the log stops, click <b>Finish</b>.</p>
			{@render shot(wizard7, 'The Downloading Components screen, showing the Android Emulator download at 7 percent.')}
			<p>You are now on the Welcome screen. Look at what arrived:</p>
			<CodeBlock id="sdk-ls" />
			<p class="note ok"><b>You should see</b> folders such as <code>build-tools</code>, <code>emulator</code>, <code>licenses</code>, <code>platforms</code>, <code>platform-tools</code>, and <code>system-images</code>. Notice which one is missing: <code>cmdline-tools</code>. The next step adds it.</p>
			<p class="side-note"><b>Chose Standard already?</b> Nothing is lost. Standard uses the same folder and much the same components. It just skips screens 3 and 4.</p>
		</Step>

		<Step n={5} slug="sdk" leg="green" seg="studio" title="Add the pieces the wizard leaves out">
			<p>The SDK Manager is where you add and remove parts of the SDK. On the Welcome screen it is under <b>More Actions, SDK Manager</b>. With a project open it is <b>Tools, SDK Manager</b>.</p>
			<p>It has two tabs that matter. <b>SDK Platforms</b> lists Android releases, one per API level. The wizard already installed the newest in step 4, and that is enough to start. Open <b>SDK Tools</b>:</p>
			<figure class="plate">
				<div class="pane">
					<p class="ptitle"><span aria-hidden="true"><i></i><i></i><i></i></span>Android SDK</p>
					<p class="ptabs" aria-hidden="true"><span>SDK Platforms</span><b>SDK Tools</b><span>SDK Update Sites</span></p>
					<dl>
						{#each sdkTools as tool}
							<div class="prow" class:key={tool.key}>
								<dt>{tool.label}<small>{tool.hint}</small></dt>
								<dd><span class="val">{tool.value}</span></dd>
							</div>
						{/each}
					</dl>
				</div>
				<figcaption>The SDK Tools tab as text, with what I would do in each row. The green bar marks the one to add. The real list is longer, and everything not shown here can wait.</figcaption>
			</figure>
			<ul>
				<li>Tick <b>Android SDK Command-line Tools (latest)</b> if it is not ticked already.</li>
				<li>Click <b>Apply</b>, confirm, and accept the license it shows.</li>
			</ul>
			<p>That one row is what gives the terminal <code>sdkmanager</code> and <code>avdmanager</code>. Without it, step 6 will put a folder on your <code>PATH</code> that does not exist.</p>
			<p class="side-note"><b>Need an exact version?</b> Tick <b>Show Package Details</b> at the bottom right. Each row opens into its individual versions, which is how you install the specific build-tools or platform an older project asks for.</p>
		</Step>

		<section class="leg" style="--leg:var(--purple)">
			<h2>Run the lines</h2>
			<p>Three steps in the terminal. Android Studio works without them. Scripts, CI, and your own patience do not.</p>
		</section>

		<Step n={6} slug="path" leg="purple" seg="terminal" title="Tell the terminal where the SDK is">
			<p>Right now Android Studio knows where the SDK is and your shell does not. Type <code>adb</code> and zsh says "command not found". The tools are spread over several folders inside the SDK:</p>
			<figure class="plate wide">
				<ToolMap />
				<figcaption>Press each one. Three folders go on <code>PATH</code>. Build-tools stays off it, because Gradle chooses a version per project.</figcaption>
			</figure>
			<p>One variable names the SDK, and three lines add those folders. This appends them to your <code>~/.zshrc</code> and restarts the shell:</p>
			<CodeBlock id="env-apply" />
			<p>Then check that the shell can find all four commands:</p>
			<CodeBlock id="env-check" />
			<p class="note ok"><b>You should see</b> the SDK path, then four paths that all start with it, then a version banner from <code>adb</code>.</p>
			<p class="note"><b>ANDROID_HOME, not ANDROID_SDK_ROOT.</b> Older guides set <code>ANDROID_SDK_ROOT</code>, or both. Google now calls that one deprecated. <code>ANDROID_HOME</code> is the name every current tool reads.</p>
		</Step>

		<Step n={7} slug="jdk" leg="purple" seg="terminal" title="Give Gradle one JDK">
			<p>Android apps are built by Gradle, and Gradle runs on Java. There are two ways to start a build, and each finds Java its own way:</p>
			<ul>
				<li><b>The Run button in Android Studio</b> uses the JDK chosen in its settings. For a new project that is the JetBrains Runtime inside the app.</li>
				<li><b><code>./gradlew</code> in a terminal</b> uses <code>JAVA_HOME</code> if it is set, and otherwise whatever <code>java</code> is on your <code>PATH</code>.</li>
			</ul>
			<p>If those are two different JDKs, each build starts its own Gradle daemon, and switching between the IDE and the terminal means waiting for a cold start every time. Google's <a href={JDKS}>advice</a> is to point both at the same one. The current Android Gradle plugin, 9.5, needs JDK 17 or newer.</p>
			<h4>The simple choice: the JDK inside Android Studio</h4>
			<p>You already have it, it is the one Google tests with, and it updates when the IDE does.</p>
			<CodeBlock id="jdk-studio" />
			<p>If the Toolbox installed Android Studio in step 3, the app is in your home folder, so use this block instead:</p>
			<CodeBlock id="jdk-toolbox" />
			<p>Then, with either one:</p>
			<CodeBlock id="jdk-check" />
			<p class="note ok"><b>You should see</b> the path you just set, then an OpenJDK version of 17 or higher that mentions JetBrains.</p>
			<h4>Already have Java from SDKMAN?</h4>
			<p>If you installed Java 21 in step 10 of the <a href={FIRST_GUIDE}>first guide</a>, SDKMAN already sets <code>JAVA_HOME</code>, and 21 is new enough. Skip the block above and tell Android Studio to follow the terminal instead: open <b>Settings, Build, Execution, Deployment, Build Tools, Gradle</b> and set <b>Gradle JDK</b> to <b>JAVA_HOME</b>.</p>
			<p class="note"><b>Do not do both.</b> Lines in <code>~/.zshrc</code> run in order, so a <code>JAVA_HOME</code> line placed after SDKMAN's quietly overrides it for every Java project you have. Pick one owner for the variable.</p>
		</Step>

		<Step n={8} slug="cli" leg="purple" seg="terminal" title="Manage the SDK without the IDE">
			<p>Everything the SDK Manager window does, <code>sdkmanager</code> does from the terminal. That matters the day you write a setup script or a CI job. Start by looking:</p>
			<CodeBlock id="sdk-list" />
			<p>Packages have names with semicolons in them. Installing is just naming what you want:</p>
			<CodeBlock id="sdk-install" />
			<p>Those four are what a build needs: the tools, the emulator, one platform to compile against, and one set of build tools. The version numbers are examples. The wizard in step 4 already installed its own picks, Android 17 and build-tools 36 on my Mac, so copy the exact names from the two list commands above. On a fresh CI machine, a line like this is the whole install.</p>
			<p class="note ok"><b>You should see</b> <code>All SDK package licenses accepted</code> from the last command, once you have answered <code>y</code> to anything it asks.</p>
			<h4>The newer spelling: the android command</h4>
			<p>Google's own page for <a href={SDKMANAGER}><code>sdkmanager</code></a> now marks it as deprecated in favour of a single tool called the <a href={ANDROID_CLI}>Android CLI</a>. It is a separate download from Google's site, and it was built with coding agents in mind. If you have it, the same jobs look like this:</p>
			<CodeBlock id="android-cli" />
			<p>The old commands still ship in the SDK and still work, which is why this guide uses them: they are on every Mac that followed step 5. Learn the new names when a script you depend on switches.</p>
		</Step>

		<section class="leg" style="--leg:var(--yellow)">
			<h2>First green</h2>
			<p>Five steps: something to run on, something to run, and what to do when it does not.</p>
		</section>

		<Step n={9} slug="emulator" leg="yellow" seg="devices" title="Create an emulator that matches your chip">
			<p>The emulator runs Android as a virtual machine, using the hypervisor built into macOS. There is nothing extra to install. Ask it whether acceleration is available:</p>
			<CodeBlock id="accel-check" />
			<p class="note ok"><b>You should see</b> a line that mentions <code>Hypervisor.Framework</code>.</p>
			<p>Acceleration has one condition: the Android system image has to be built for the same kind of processor as your Mac. On Apple Silicon that is <code>arm64-v8a</code>. An <code>x86_64</code> image will be painfully slow or will refuse to start.</p>
			<h4>In Android Studio</h4>
			<p>You ticked <b>Android Virtual Device</b> in step 4, so the system image is already on disk and the Device Manager may already list a phone. If it does, skip to the play button. To make one yourself:</p>
			<ul>
				<li>On the Welcome screen, open <b>More Actions, Virtual Device Manager</b>. With a project open it is <b>View, Tool Windows, Device Manager</b>.</li>
				<li>Click the <b>+</b> button, then <b>Create Virtual Device</b>.</li>
				<li>Pick a phone, such as a recent Pixel or <b>Medium Phone</b>, and click <b>Next</b>.</li>
				<li>Pick a system image for the newest API level. The one from step 4 has no download icon beside it. An icon means that image is not installed yet, so click it and wait.</li>
				<li>Give it a name you will not mind typing, and click <b>Finish</b>.</li>
			</ul>
			<p>Press the play button on its row. A phone appears in a window and boots.</p>
			<h4>Or from the terminal</h4>
			<p>The same thing in three commands, which is the version you can put in a script. The first prints the name of the image the wizard downloaded. Put that name after <code>-k</code> in the third, in place of mine:</p>
			<CodeBlock id="avd-create" />
			<p>Then list what exists and start one:</p>
			<CodeBlock id="avd-run" />
			<p>The emulator saves its state when you close it and resumes from there, so only the first boot is slow. When a virtual device starts behaving strangely, these two flags fix most of it:</p>
			<CodeBlock id="avd-flags" />
			<p class="side-note"><b>Play Store or not?</b> Images named <code>google_apis_playstore</code> behave like a phone from a shop, Play Store included. Plain <code>google_apis</code> images drop the store and allow root access with <code>adb root</code>. Start with the first.</p>
		</Step>

		<Step n={10} slug="app" leg="yellow" seg="devices" title="Build an app, twice">
			<p>Once from the IDE to see it work, once from the terminal to prove the last three steps.</p>
			<h4>From Android Studio</h4>
			<ul>
				<li>On the Welcome screen, click <b>New Project</b>.</li>
				<li>Choose <b>Empty Activity</b>, the starting point Google recommends for Jetpack Compose, and click <b>Next</b>.</li>
				<li>Leave the name, the package name, and the save location as offered. Keep the language as <b>Kotlin</b>.</li>
				<li>Leave <b>Minimum SDK</b> at its suggestion. <b>Help me choose</b> shows how many devices each level reaches.</li>
				<li>Click <b>Finish</b>.</li>
			</ul>
			<p>Now wait. The first sync downloads Gradle itself, the Android Gradle plugin, and every library the template uses. Watch the status bar at the bottom. It takes minutes the first time and seconds afterwards.</p>
			<p>When it settles, check that your emulator is selected in the device menu on the toolbar and press <b>Run</b>, or <kbd>Ctrl</kbd> <kbd>R</kbd>. The app builds, installs, and opens with a greeting.</p>
			<h4>From the terminal</h4>
			<p>Every project carries its own Gradle launcher, <code>gradlew</code>, so there is no Gradle to install. From the project folder:</p>
			<CodeBlock id="app-build" />
			<p class="note ok"><b>You should see</b> <code>BUILD SUCCESSFUL</code>, and then <code>app-debug.apk</code> in the listing.</p>
			<p>Look at the JVM lines that <code>--version</code> printed. They should name the same JDK you chose in step 7. With the emulator still running:</p>
			<CodeBlock id="app-install" />
			<p>The app's icon is now in the emulator's launcher. A clean terminal built it and put it on a device, which is everything a CI job will ever need to do.</p>
			<p class="note"><b>What is local.properties?</b> Android Studio writes that file into each project with one line, <code>sdk.dir</code>, pointing at your SDK. It is specific to your Mac and belongs in <code>.gitignore</code>, where the template already puts it. Without it, Gradle falls back to <code>ANDROID_HOME</code>. That fallback is why step 6 matters on a machine with no IDE.</p>
		</Step>

		<Step n={11} slug="phone" leg="yellow" seg="devices" title="Connect a real phone">
			<p>An emulator is convenient. A phone tells the truth about performance, cameras, and how the app feels in a hand.</p>
			<h4>Unlock developer options</h4>
			<ul>
				<li>On a Pixel, open <b>Settings, About phone</b> and tap <b>Build number</b> seven times, until it says you are now a developer. On a Samsung it is under <b>Settings, About phone, Software information</b>.</li>
				<li>Go back. <b>Developer options</b> has appeared, on most phones under <b>Settings, System</b>.</li>
				<li>Inside it, turn on <b>USB debugging</b>.</li>
			</ul>
			<h4>Over a cable</h4>
			<p>Plug the phone in with a cable that carries data. Plenty of charging cables do not. The phone asks whether to allow debugging from this computer. Tick <b>Always allow</b> and accept. Then:</p>
			<CodeBlock id="adb-devices" />
			<p>The list looks like this, one line per device:</p>
			<CodeBlock id="adb-devices-out" />
			<p>The word after each serial number is its state. <code>device</code> means ready. <code>unauthorized</code> means the prompt on the phone is still waiting for you. <code>offline</code> means <code>adb</code> can see it but it is not answering.</p>
			<h4>Over Wi-Fi</h4>
			<p>Android 11 and later can do all of this without a cable, as long as the phone and the Mac are on the same network.</p>
			<ul>
				<li>In <b>Developer options</b>, turn on <b>Wireless debugging</b> and allow it on this network.</li>
				<li>Tap <b>Wireless debugging</b> itself, then <b>Pair device with pairing code</b>. The phone shows an address, a port, and a six-digit code.</li>
			</ul>
			<CodeBlock id="adb-pair" />
			<p>Type the code when asked. Pairing happens once. After that the phone connects on its own whenever both are on that network. Android Studio offers the same thing with a QR code, under <b>Pair Devices Using Wi-Fi</b> in the device menu.</p>
			<h4>Four adb commands worth knowing</h4>
			<CodeBlock id="adb-daily" />
			<p>With more than one device attached, <code>adb</code> asks which you mean. Add <code>-s</code> and a serial number from the list, as in <code>adb -s emulator-5554 logcat</code>. The full reference is on <a href={ADB}>Google's adb page</a>.</p>
		</Step>

		<Step n={12} slug="tune" leg="yellow" seg="devices" title="Give the build some room">
			<p>The defaults are sized for a small laptop. Two changes make a larger project noticeably less sluggish.</p>
			<h4>Gradle</h4>
			<p>Gradle's daemon starts with a modest heap, 1,536 MB by Google's count. Settings in <code>~/.gradle/gradle.properties</code> apply to every project on the Mac, without touching any repository:</p>
			<CodeBlock id="gradle-props-make" />
			<CodeBlock id="gradle-props" />
			<p>Both come from Google's <a href={OPTIMIZE}>build optimization page</a>, which suggests a heap of 4, 6, or 8 GB. Take 4 on a 16 GB Mac. A daemon keeps the settings it started with, so stop the running ones to pick up the change:</p>
			<CodeBlock id="gradle-stop" />
			<p class="note"><b>If a build breaks on the configuration cache,</b> an older plugin in that project does not support it yet. Add <code>org.gradle.configuration-cache=false</code> to that project's own <code>gradle.properties</code>, which overrides yours, and leave the global setting on.</p>
			<h4>Android Studio</h4>
			<p>The IDE has its own heap, separate from Gradle's, and Google gives its default as 1,280 MB. Open <b>Settings, Appearance &amp; Behavior, System Settings, Memory Settings</b>, raise <b>IDE max heap size</b> to 4096 MB if you have the memory, and restart. More is not always better here: Google's own warning is that allocating too much can make things slower.</p>
		</Step>

		<Step n={13} slug="trouble" leg="yellow" seg="devices" title="If something does not work">
			<p>Run the check in the next section first. It finds most of these on its own. The rest, in the order I would try them:</p>
			<div class="scroll">
			<table class="need wrap">
				<thead><tr><th>What happens</th><th>What to do</th></tr></thead>
				<tbody>
					<tr>
						<td><code>adb</code> or <code>sdkmanager</code>: command not found</td>
						<td>The shell has not read the lines from step 6. Open a new terminal, or run <code>exec zsh -l</code>. If only <code>sdkmanager</code> is missing, the command-line tools from step 5 are not installed.</td>
					</tr>
					<tr>
						<td>SDK location not found</td>
						<td>Gradle has neither a <code>local.properties</code> nor an <code>ANDROID_HOME</code>. Opening the project in Android Studio writes the file. So does the first command below.</td>
					</tr>
					<tr>
						<td>The build complains about the Java version</td>
						<td>The terminal is using an older JDK than the Gradle plugin accepts. Run <code>java -version</code> and go back to step 7.</td>
					</tr>
					<tr>
						<td>Licenses have not been accepted</td>
						<td>Run <code>sdkmanager --licenses</code> and answer <code>y</code> to each.</td>
					</tr>
					<tr>
						<td>The phone shows as <code>unauthorized</code></td>
						<td>Unlock it and accept the prompt. If no prompt appears, choose <b>Revoke USB debugging authorizations</b> in Developer options, unplug, and plug in again.</td>
					</tr>
					<tr>
						<td>The phone does not show at all</td>
						<td>Try another cable before anything else. Then restart the <code>adb</code> server with the second block below.</td>
					</tr>
					<tr>
						<td>The emulator is slow or will not boot</td>
						<td>Check that its image is <code>arm64-v8a</code>, then start it once with <code>-no-snapshot-load</code>. The emulator cannot use acceleration inside another virtual machine.</td>
					</tr>
					<tr>
						<td>Builds are slow every single time</td>
						<td>Two JDKs are taking turns. Compare the JVM in <code>./gradlew --version</code> with the Gradle JDK in Android Studio's settings, and make them match.</td>
					</tr>
				</tbody>
			</table>
			</div>
			<CodeBlock id="fix-sdk-dir" />
			<CodeBlock id="fix-adb" />
			<p class="note"><b>The last resort is cheap.</b> In Android Studio, <b>File, Invalidate Caches</b> rebuilds the IDE's index. Deleting <code>~/.gradle/caches</code> makes Gradle download its libraries again. Neither touches your code.</p>
		</Step>

		<section class="leg" style="--leg:var(--cursor)" id="check">
			<h2>Check the whole setup</h2>
			<p>One script reads everything the thirteen steps set up. It changes nothing.</p>
		</section>
		<div class="col" style="margin-top:1em">
			<p>Save this as <code>doctor.zsh</code> and run it with <code>zsh doctor.zsh</code>, in a new terminal so that it sees what your <code>~/.zshrc</code> really exports.</p>
			<CodeBlock id="doctor" />
			<p>This is what it printed on my Mac before step 3. The only Android thing on it was an <code>ANDROID_HOME</code> line left in <code>~/.zshrc</code>, pointing at a folder that did not exist yet:</p>
			<CodeBlock id="doctor-out" />
			<p>A green tick means the row is ready. A red cross is something a step above fixes: steps 3 to 5 for Android Studio and the SDK, step 6 for the four commands, step 7 for Java. A yellow mark is not a fault. It means there is no emulator yet, or no phone attached right now.</p>
			<p>After step 9, everything down to <code>emulators</code> should be green. The <code>devices</code> row turns green whenever an emulator is running or a phone is plugged in.</p>
			<h4>Keeping it current</h4>
			<p>Android Studio updates itself from <b>Android Studio, Check for Updates</b>, with <code>brew upgrade --cask android-studio</code>, or from JetBrains Toolbox, depending on how you installed it in step 3. Use one and only one. SDK packages update from the SDK Manager window, or with <code>sdkmanager --update</code>.</p>
			<p>A new Android Studio usually offers to raise each project's Android Gradle plugin as well. That is a change to the project, so do it on a branch. The plugin's <a href={AGP}>release notes</a> list the Gradle, JDK, and build-tools versions each release needs.</p>
		</div>
	</main>

	<section class="clearing" aria-labelledby="end">
		<div>
			<h2 id="end">Something is growing</h2>
			<p class="say">Morning in the greenhouse. The frame is up, the lines are run, and there is an app on a device that was not there last night. The setup is behind you. Go and build the thing you came here to build.</p>
		</div>
		<div class="readout" role="img" aria-label="Terminal output: build successful">
			<div><span class="p1">❯</span> ./gradlew installDebug</div>
			<div class="big">BUILD</div>
			<div class="big go2">SUCCESSFUL</div>
		</div>
	</section>
	<footer>
		<div class="colophon">
		<p>Requirements, version numbers, and command syntax read in December 2026 from Google's Android developer pages, chiefly <a href={STUDIO_INSTALL}>Install Android Studio</a>, <a href={JDKS}>Java versions in Android builds</a>, <a href={SDKMANAGER}>sdkmanager</a>, and <a href={ADB}>adb</a>, for Android Studio Rabbit 2 and Android Gradle plugin 9.5. The check script's output and the setup wizard screenshots are from a MacBook Pro with an M5 Max, running macOS 27.2. The sample device list is an illustration. This guide follows <a href={FIRST_GUIDE}>How to Setup Dream SWE Dev Environment on macOS</a>, by <a href="https://medium.com/@arunabhdas">Arunabh Das</a>. More on <a href="https://github.com/arunabhdas">GitHub</a>.</p>
		<p>Android and Android Studio are trademarks of Google. No em-dashes were harmed in the making of this guide.</p>
		<p><button class="reset" type="button" onclick={() => progress.reset()}>Clear my progress</button></p>
		</div>
	</footer>
</div>
