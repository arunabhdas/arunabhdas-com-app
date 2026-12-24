<script lang="ts">
	/**
	 * How to Setup Unity Game Dev Environment on Mac
	 * The eighth guide in the WezTerm window, set on a grid plane at night: a box cart, a road,
	 * and a city made of cubes. The steps come from Unity's and Apple's documentation. Only the
	 * checks in steps 1, 3 and 4 and the script at the end were run on the Mac it was written
	 * on, and the page says so wherever it matters.
	 */
	import { onMount, setContext } from 'svelte';
	import CodeBlock from '../guide/CodeBlock.svelte';
	import Step from '../guide/Step.svelte';
	import StepTabs from '../guide/StepTabs.svelte';
	import Wall from '../guide/Wall.svelte';
	import { GUIDE_KEY, GuideProgress } from '../guide/progress.svelte';
	import BoxCartDemo from './BoxCartDemo.svelte';
	import EditorWindows from './EditorWindows.svelte';
	import LearningPath from './LearningPath.svelte';
	import SceneMap from './SceneMap.svelte';
	import blocks from './code-blocks.json';
	import '../guide/guide-base.css';
	import './unity.css';
	import '../guide/guide-end.css';

	const tabs = [
		'mac',
		'plan',
		'xcode',
		'lfs',
		'hub',
		'editor',
		'code',
		'cli',
		'project',
		'scene',
		'drive',
		'iphone',
		'loop',
		'claude'
	];

	const progress = new GuideProgress('unity-dev-mac:done');
	setContext(GUIDE_KEY, { progress, blocks, path: '~/gamedev' });

	onMount(() => progress.load());

	const FIRST_GUIDE = '/blog/how-to-setup-dream-swe-dev-environment-on-macos';
	const UNREAL_GUIDE = '/blog/how-to-setup-game-dev-environment-on-mac';
	const GODOT_GUIDE = '/blog/how-to-setup-godot-game-dev-environment-on-mac';
	const UNITY_REQUIREMENTS =
		'https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements';
	const UNITY_DOWNLOAD = 'https://unity.com/download';
	const UNITY_HUB = 'https://docs.unity.com/ja-jp/hub/install-hub-win-mac';
	const UNITY_EDITOR = 'https://docs.unity.com/hub/add-editor';
	const UNITY_CLI = 'https://docs.unity.com/en-us/unity-cli/use-unity-cli';
	const UNITY_MODULES = 'https://docs.unity.com/en-us/hub/hub-cli-reference';
	const UNITY_IOS =
		'https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/iphone/ios-building-and-delivering/build-process';
	const UNITY_VISION = 'https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/vision-os';
	const UNITY_CLAUDE = 'https://docs.unity.com/en-us/ai/unity-plugin/claude-code';
	const UNITY_PERSONAL = 'https://unity.com/products/unity-personal';
	const RIDER = 'https://jetbrains.com/unity';
	const DEVELOPER_MODE = 'https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device';
	const XCODE_27 = 'https://github.com/unoplatform/uno.check/issues/604';
	const SDK_27 = 'https://visualinnovate.com/en/updates/apple/app-store-sdk-minimum-requirement/';
	const ESSENTIALS = 'https://learn.unity.com/pathway/unity-essentials';
	const JUNIOR = 'https://learn.unity.com/pathway/junior-programmer';
	const CREATIVE = 'https://learn.unity.com/pathway/creative-core';
</script>

<div class="blog-guide unity-dev">
	<a class="skip" href="#guide">Skip to the guide</a>
	<Wall />

	<StepTabs {progress} {tabs} />

	<header class="hero">
		<div class="shellline" aria-hidden="true">
			<div class="r1"><span class="f">╭─</span><span class="pth">~/gamedev/<b>unity</b></span><span class="br">main</span><span class="fill"></span><span class="f">─╮</span></div>
			<div class="r2"><span class="f">╰─❯</span><span><span class="typed">zsh check.zsh</span><span class="blk"></span></span></div>
		</div>
		<div>
			<h1><span>How to Setup</span><span>Unity Game Dev</span><span>Environment</span><span>on Mac</span></h1>
			<p class="lede">Fourteen steps to Unity 6.7 LTS on a Mac: Xcode, the Hub, the editor and its Apple modules, then a box cart that you drive on your own iPhone. A script at the end reads it all back and changes nothing.</p>
			<p class="byline"><a class="start" href="#guide">Start at the grid</a><span>By <a href="https://medium.com/@arunabhdas">Arunabh Das</a></span></p>
		</div>
	</header>

	<main class="window" id="guide">
		<div class="intro">
			<div>
				<h2>Two apps make one build</h2>
				<p class="stage">A plane. A cube. A camera.</p>
				<p>The <a href={UNREAL_GUIDE}>Unreal guide</a> was a hunt for one exact Xcode. The <a href={GODOT_GUIDE}>Godot guide</a> was an engine in a single command and an afternoon of Android parts. Unity sits between them. It installs through a hub, it is content with the newest Xcode, and it asks you to tick the right boxes once.</p>
				<p>What is worth knowing before you start is who does what. Unity never puts anything on your iPhone. It writes an Xcode project, and Xcode compiles, signs and installs it. Most of what goes wrong on the way to a device goes wrong in the gap between the two.</p>
				<p class="creed">Unity writes the project. Xcode builds the app.</p>
				<dl class="dest">
					<dt>compiler</dt><dd>Xcode 26 or later, with the iOS, tvOS and visionOS platforms</dd>
					<dt>engine</dt><dd>Unity 6.7 LTS from the Hub, with its three Apple modules</dd>
					<dt>terminal</dt><dd>The Unity CLI, on your PATH as <code>unity</code></dd>
					<dt>game</dt><dd>A box cart: one scene, one script, four keys</dd>
					<dt>device</dt><dd>The same cart on your iPhone, driven with one finger</dd>
					<dt>check</dt><dd>One script that tells you what is still missing</dd>
				</dl>
			</div>
			<div>
				<h2>Four rules for the grid</h2>
				<ol class="rules">
					<li><b>Xcode first.</b> Every Apple build Unity makes goes through it, so it goes on the Mac before Unity does.</li>
					<li><b>One editor version per project.</b> Write the exact number down. Every Mac that opens the project uses the same one.</li>
					<li><b>Change it in Unity, not in Xcode.</b> Unity writes the Xcode project again on every build, and your edits there go with the old one.</li>
					<li><b>Build to the phone often.</b> The frame rate in the editor says nothing about the frame rate in your hand.</li>
				</ol>
				<div class="note">
					<p><b>What I ran, and what I did not.</b> This guide is put together from Unity's and Apple's documentation. The checks in steps 1, 3 and 4 and the script at the end ran on my Mac, and their output is on the page. The Unity steps have not been run there yet, and the cart's script has not been compiled in Unity 6.7. Button names can differ a little between versions.</p>
				</div>
				<p>Tick each step as you finish it. Your progress stays in this browser, and the tab bar keeps count.</p>
			</div>
		</div>

		<section class="leg" style="--leg:var(--cyan)">
			<h2>Read the grid</h2>
			<p>Two steps that install nothing. They tell you what you are starting with, and which Unity you are allowed to use.</p>
		</section>

		<Step n={1} slug="mac" leg="cyan" seg="lookout" title="Hold your Mac up against Unity's list">
			<p>The same five lines as the last two guides. The macOS line matters most this time, because it decides which Xcode you can install.</p>
			<CodeBlock id="mac-check" />
			<p>On mine they print:</p>
			<CodeBlock id="mac-out" />
			<div class="scroll">
			<table class="need">
				<thead><tr><th></th><th>What you need</th></tr></thead>
				<tbody>
					<tr><td>Mac</td><td>Apple silicon. Unity's Intel editor is deprecated, and it cannot build for Vision Pro.</td></tr>
					<tr><td>macOS</td><td>13 or later runs Unity. Xcode asks for far more: Xcode 27 is <a href={XCODE_27}>reported</a> to need macOS 26.6.</td></tr>
					<tr><td>Memory</td><td>8 GB is Unity's minimum. For a game with a real city in it I would aim for 32 GB.</td></tr>
					<tr><td>Free disk</td><td>About 80 GB for Xcode, Unity, the simulators and a few projects.</td></tr>
				</tbody>
			</table>
			</div>
			<p>The first two rows and the 8 GB are from Unity's <a href={UNITY_REQUIREMENTS}>requirements page</a> for 6.7. The 32 GB and the 80 GB are my estimates, not Unity's.</p>
			<p class="side-note"><b>You need two accounts.</b> An Apple account, for Xcode and for signing what you build, and a free Unity account, for the Hub.</p>
		</Step>

		<Step n={2} slug="plan" leg="cyan" seg="lookout" title="Find out which Unity plan is yours">
			<p>Unity is licensed by how much money stands behind the project. Settle this before you install, because the Hub asks for a licence the first time it opens.</p>
			<div class="scroll">
			<table class="need plans">
				<thead><tr><th></th><th>Unity Personal</th><th>Unity Pro</th></tr></thead>
				<tbody>
					<tr><td>Price</td><td>Free</td><td>Paid, per seat</td></tr>
					<tr><td>Who may use it</td><td>Revenue and funding under US$200,000 in the last 12 months</td><td>Anyone above that line</td></tr>
					<tr><td>Vision Pro</td><td>See the note below</td><td>Needed for immersive apps</td></tr>
				</tbody>
			</table>
			</div>
			<ul>
				<li><b>Count the whole company.</b> The US$200,000 is revenue and funding together, for everything the company does, not only for this game.</li>
				<li><b>Windowed Vision Pro apps are a grey area.</b> An immersive app needs Pro. A game that runs in a flat window on Vision Pro does not appear to, but Unity's <a href={UNITY_PERSONAL}>plan page</a> does not say so directly. Ask before you rely on it.</li>
			</ul>
		</Step>

		<section class="leg" style="--leg:var(--green)">
			<h2>Bring the tools</h2>
			<p>Six steps, in this order, because Unity's Apple builds depend on Xcode. Each one ends with something to check.</p>
		</section>

		<Step n={3} slug="xcode" leg="green" seg="tools" title="Install Xcode before anything from Unity">
			<p>Xcode compiles, signs and installs every Apple build. Unity only generates the project it works on. Unity 6.7 needs Xcode 26 or later, so for once the newest one is the right one.</p>
			<ul>
				<li><b>Install it</b> from the Mac App Store.</li>
				<li><b>Open it once</b> and accept the licence.</li>
				<li><b>Add the platforms.</b> In <b>Xcode, Settings, Components</b>, add iOS, tvOS and visionOS.</li>
				<li><b>Sign in.</b> In <b>Xcode, Settings</b>, open the accounts page and sign in with the Apple account that is on your developer team.</li>
				<li><b>Turn off automatic App Store updates,</b> so that Xcode does not change underneath a project.</li>
			</ul>
			<CodeBlock id="xcode-version" />
			<p>On mine:</p>
			<CodeBlock id="xcode-version-out" />
			<p class="note ok"><b>You should see</b> version 26 or later.</p>
			<p>If it reports only the command line tools, point it at the full app and ask again:</p>
			<CodeBlock id="xcode-select" />
			<p class="side-note"><b>Came here from the Unreal guide?</b> Then you have an older Xcode beside the new one, and the default may be the old one. Unity wants 26 or later, so either will do as long as it is a full Xcode.</p>
		</Step>

		<Step n={4} slug="lfs" leg="green" seg="tools" title="Add Git LFS and Blender">
			<p>Git LFS keeps large art files out of normal Git history. Blender makes the 3D models. Neither is part of Unity, and a game needs both sooner than you expect.</p>
			<CodeBlock id="lfs-install" />
			<p class="side-note"><b>I did not run the installs.</b> This Mac already had all three. The check below is from this Mac.</p>
			<CodeBlock id="lfs-check" />
			<CodeBlock id="lfs-out" />
			<p class="note ok"><b>You should see</b> a version from <code>git lfs version</code>, and Blender should open.</p>
		</Step>

		<Step n={5} slug="hub" leg="green" seg="tools" title="Install Unity Hub and give it a licence">
			<p>The Hub is Unity's launcher. It installs editor versions side by side and opens each project in the one it was made with, which is rule two taken care of.</p>
			<ul>
				<li><b>Get it.</b> Go to <a href={UNITY_DOWNLOAD}>unity.com/download</a>, create or sign in to your Unity account, and download the macOS installer.</li>
				<li><b>Install it.</b> Open the installer and follow its instructions.</li>
				<li><b>Sign in.</b> Open Unity Hub and sign in with the same account.</li>
				<li><b>Check the licence.</b> In the Hub's settings, open <b>Licenses</b>. If none is listed, add a Personal one, or activate Pro, as step 2 decided.</li>
			</ul>
			<p class="note ok"><b>You should see</b> an active licence on the Licenses page.</p>
			<p class="side-note"><b>Prefer Homebrew?</b> It lists the Hub as a cask, <code>unity-hub</code>. I have not installed it that way. Unity's own instructions are <a href={UNITY_HUB}>here</a>.</p>
		</Step>

		<Step n={6} slug="editor" leg="green" seg="tools" title="Install the 6.7 editor and its Apple modules">
			<p>The editor is the app you will live in. A module is the part of it that can build for one platform, and you choose them now.</p>
			<ul>
				<li><b>Start the install.</b> In the Hub, select <b>Installs</b>, then <b>Install Editor</b>.</li>
				<li><b>Pick the version.</b> Under <b>Official releases</b>, take the newest <b>6.7 LTS</b>. Its number starts with <code>6000.7</code>.</li>
				<li><b>Tick the modules</b> in the list below.</li>
				<li><b>Select Install and wait.</b> This is a large download.</li>
				<li><b>Write down the exact version.</b> That is rule two. The script at the end prints it for you.</li>
			</ul>
			<ul class="mods" aria-label="Modules to tick">
				<li><b>iOS Build Support</b><span>iPhone and iPad. Step 12 needs it.</span></li>
				<li><b>tvOS Build Support</b><span>Apple TV.</span></li>
				<li><b>visionOS Build Support</b><span>Vision Pro.</span></li>
				<li class="opt"><b>Visual Studio Code</b><span>If it is offered and you do not have it.</span></li>
				<li class="opt"><b>Documentation</b><span>For reading offline.</span></li>
			</ul>
			<p class="note ok"><b>You should see</b> the editor under <b>Installs</b>, with its iOS, tvOS and visionOS modules.</p>
			<p class="side-note"><b>Missed one?</b> Go to <b>Installs</b>, open <b>Manage</b> on that editor and select <b>Manage modules</b>. Unity's page on adding editors is <a href={UNITY_EDITOR}>here</a>.</p>
		</Step>

		<Step n={7} slug="code" leg="green" seg="tools" title="Connect a code editor">
			<p>Unity scripts are C#, and Unity does not edit them itself. On a Mac its default partner is Visual Studio Code.</p>
			<ul>
				<li><b>Add the extension.</b> In VS Code, install the <b>Unity</b> extension from Microsoft. It brings in the C# extensions it needs.</li>
				<li><b>Tell Unity.</b> Once you have a project open, go to <b>Unity, Settings, External Tools</b> and set <b>External Script Editor</b> to Visual Studio Code. You can do this after step 9.</li>
			</ul>
			<p class="side-note"><b>JetBrains Rider</b> is the stronger C# editor. It is <a href={RIDER}>free only for non-commercial use</a>, so a game you mean to sell needs a paid licence.</p>
		</Step>

		<Step n={8} slug="cli" leg="green" seg="tools" title="Put Unity on the command line">
			<p>The Unity CLI does the Hub's work from the terminal: signing in, listing editors, installing them. Step 14 uses it too, because it is how Claude Code reaches the editor.</p>
			<CodeBlock id="cli-install" />
			<p class="note ok"><b>You should see</b> the editor from step 6 in the output of <code>unity editors -i</code>.</p>
			<p>If you ever rebuild the Mac, one line replaces most of step 6:</p>
			<CodeBlock id="cli-rebuild" />
			<p>Add visionOS in the Hub afterwards. Unity's <a href={UNITY_MODULES}>module list</a> does not show an ID for it.</p>
			<p class="side-note"><b>I did not run these.</b> Homebrew does list the <code>unity-cli</code> cask. The commands are from Unity's <a href={UNITY_CLI}>CLI page</a>.</p>
		</Step>

		<section class="leg" style="--leg:var(--purple)">
			<h2>Build the box cart</h2>
			<p>Three steps to a box you can drive. It is a small thing, and it touches every part of the toolchain once.</p>
		</section>

		<Step n={9} slug="project" leg="purple" seg="cart" title="Create the project and learn five windows">
			<ul>
				<li><b>Start it.</b> In the Hub, select <b>Projects</b>, then <b>New project</b>.</li>
				<li><b>Choose</b> your 6.7 editor and the <b>Universal 3D</b> template. Universal means the Universal Render Pipeline, URP, which is the renderer the rest of this guide assumes.</li>
				<li><b>Name it</b> <code>BoxCart</code> and create it. The first open is slow, while Unity imports everything.</li>
			</ul>
			<p>What opens is five windows. Nearly everything you do in Unity is a trip between them.</p>
			<figure class="plate wide">
				<EditorWindows />
				<figcaption>Press each one. This is a sketch of the default layout, not a screenshot.</figcaption>
			</figure>
		</Step>

		<Step n={10} slug="scene" leg="purple" seg="cart" title="Build the scene out of cubes">
			<p>One Unity unit is one metre. Keep to that and physics, lighting and models from Blender all agree with each other.</p>
			<ul>
				<li><b>The ground.</b> Choose <b>GameObject, 3D Object, Plane</b>. In the Inspector set its scale to 20, 1, 20. That is a square 200 m on a side.</li>
				<li><b>The cart.</b> Choose <b>GameObject, 3D Object, Cube</b> and name it <code>Cart</code>. Set its position to 0, 1, 0 and its scale to 1.2, 1, 2.4.</li>
				<li><b>Physics.</b> With <code>Cart</code> selected, choose <b>Add Component, Rigidbody</b>. That hands the cart to the physics engine.</li>
				<li><b>Keep it upright.</b> In the Rigidbody, open <b>Constraints</b> and tick <b>Freeze Rotation</b> X and Z, so the cart cannot tip over.</li>
				<li><b>Something to steer around.</b> Add three or four more cubes as buildings.</li>
				<li><b>The camera.</b> Select the Main Camera. Set its position to 0, 5, -9 and its rotation to 20, 0, 0.</li>
			</ul>
			<figure class="plate wide">
				<div class="mapbox"><SceneMap /></div>
				<figcaption>The same numbers from the side. The cart's position is its centre, so it starts half a metre in the air and lands when you press Play.</figcaption>
			</figure>
		</Step>

		<Step n={11} slug="drive" leg="purple" seg="cart" title="Make it drive with one script">
			<p>In the Project window, right-click <code>Assets</code> and create a C# script named <code>BoxCart</code>. Double-click it, and replace what is there with this:</p>
			<CodeBlock id="boxcart" />
			<p>Unity calls three of those methods for you, at three different moments. Which code goes in which is most of what there is to learn here.</p>
			<ul>
				<li><b><code>Update</code></b> runs once per frame. Read input here, because a key press lasts a frame.</li>
				<li><b><code>FixedUpdate</code></b> runs at a fixed time step, with the physics engine. Move anything with a Rigidbody here.</li>
				<li><b><code>LateUpdate</code></b> runs after everything has moved. Put the camera here and it never trails a frame behind.</li>
			</ul>
			<p>Now put it to work:</p>
			<ul>
				<li><b>Save,</b> return to Unity and wait for it to compile.</li>
				<li><b>Attach it.</b> Drag the script from the Project window onto <code>Cart</code>.</li>
				<li><b>Press Play,</b> click the Game view, and drive with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>.</li>
				<li><b>Tune it live.</b> While it plays, change <b>Max Speed</b> in the Inspector and feel the difference.</li>
				<li><b>Press Play again</b> to stop. Then save the scene with <kbd>Cmd</kbd> <kbd>S</kbd>.</li>
			</ul>
			<div class="note bad">
				<p><b>Play mode forgets.</b> Anything you change while the game is playing is thrown away when you stop. If you liked a value, set it again after you stop. Everyone loses an afternoon to this once.</p>
			</div>
			<p>You can feel all of that here before Unity is even installed. This is the same script, redrawn for a web page:</p>
			<figure class="plate wide">
				<BoxCartDemo />
				<figcaption>Press Play, click the view, and drive with W, A, S and D. On a phone, hold a finger on it. Change Max Speed while you drive, then press Stop and watch what happens to it.</figcaption>
			</figure>
			<p class="side-note"><b>The cart turns on the spot.</b> So does the real script: steering does not depend on speed. A cart that only turns while it rolls is the suspension exercise further down.</p>
		</Step>

		<section class="leg" style="--leg:var(--yellow)">
			<h2>Send it out</h2>
			<p>One step from the editor to your hand. It is the longest one, and it is the reason for rule one.</p>
		</section>

		<Step n={12} slug="iphone" leg="yellow" seg="device" title="Run it on your iPhone">
			<h4>On the phone</h4>
			<ul>
				<li><b>Connect it</b> by cable, unlock it and tap <b>Trust</b>.</li>
				<li><b>Turn on Developer Mode</b> in <b>Settings, Privacy &amp; Security, Developer Mode</b>, and restart when asked. The switch only appears after the phone has started pairing with a Mac. Apple's page on it is <a href={DEVELOPER_MODE}>here</a>.</li>
			</ul>
			<h4>In Unity</h4>
			<ul>
				<li><b>Name the app.</b> Open <b>Edit, Project Settings, Player</b>. On the iOS tab, set the <b>Bundle Identifier</b>, for example <code>com.yourname.boxcart</code>.</li>
				<li><b>Add a build profile.</b> Open <b>File, Build Profiles</b> and select <b>Add Build Profile</b>. Pick <b>iOS</b>, add it, then select <b>Switch Profile</b>.</li>
				<li><b>Check the scene list.</b> Your scene should be in the profile's list of scenes.</li>
				<li><b>Build.</b> Select <b>Build and Run</b>, and choose a new folder named <code>Builds/iOS</code> inside the project.</li>
			</ul>
			<h4>In Xcode</h4>
			<ul>
				<li><b>Xcode opens by itself.</b> If signing fails, select the <b>Unity-iPhone</b> target, open <b>Signing &amp; Capabilities</b>, tick <b>Automatically manage signing</b> and pick your team. Then press Run.</li>
				<li><b>The app opens on the phone.</b> Hold a finger on the screen to drive. Left or right of centre steers.</li>
			</ul>
			<figure class="plate wide">
				<ol class="chain">
					<li><b>Unity</b><span>turns the scene and the script into an Xcode project</span></li>
					<li><b>Xcode</b><span>compiles it, signs it with your team, and installs it</span></li>
					<li><b>iPhone</b><span>runs it, once Developer Mode has let it in</span></li>
				</ol>
				<figcaption>The whole chain, used once. When a build fails, the first question is which of the three it failed in.</figcaption>
			</figure>
			<h4>Apple TV and Vision Pro</h4>
			<p>Both work the same way, with a tvOS or a visionOS build profile. Three things differ:</p>
			<ul>
				<li><b>Vision Pro gives you a flat window</b> unless Unity's visionOS XR package is installed. That is a fine place to start. Unity's page is <a href={UNITY_VISION}>here</a>.</li>
				<li><b>Apple TV has no Developer Mode.</b> Pairing it with Xcode is enough.</li>
				<li><b>This script has no game controller support.</b> Add that before you try Apple TV, where there is no keyboard and no touchscreen.</li>
			</ul>
			<p class="side-note"><b>I have not run this step.</b> It follows Unity's <a href={UNITY_IOS}>iOS build page</a> and Apple's Developer Mode page. The table near the end lists what usually goes wrong.</p>
		</Step>

		<section class="leg" style="--leg:var(--teal)">
			<h2>Make it a habit</h2>
			<p>Two steps about the days after this one: how the work goes, what goes in Git, and where an agent fits.</p>
		</section>

		<Step n={13} slug="loop" leg="teal" seg="habit" title="Learn the loop, and what goes in Git">
			<p>A Unity game is scenes full of objects, and each object is a stack of components. You write some of the components in C#, and Unity supplies the rest. If you come from apps or the web, most of the ideas have a cousin you already know.</p>
			<div class="scroll">
			<table class="need ideas">
				<thead><tr><th>Unity idea</th><th>Closest thing you know</th><th>In a driving game</th></tr></thead>
				<tbody>
					<tr><td>Scene</td><td>A screen, or a page that loads</td><td>One block of the city</td></tr>
					<tr><td>GameObject</td><td>An empty container view</td><td>The cart, a tree, a shop sign</td></tr>
					<tr><td>Component</td><td>A behaviour attached to that container</td><td>Rigidbody, camera, your scripts</td></tr>
					<tr><td>Prefab</td><td>A reusable component with instances</td><td>One shop front, used a thousand times</td></tr>
					<tr><td>ScriptableObject</td><td>A typed config file</td><td>Cart handling, quality tiers</td></tr>
					<tr><td>Material and shader</td><td>A stylesheet for surfaces</td><td>Brick, glass, asphalt</td></tr>
					<tr><td>Package</td><td>An npm or Swift package</td><td>Input System, Addressables</td></tr>
					<tr><td>Build profile</td><td>A build target with its own settings</td><td>iPhone, Apple TV, Vision Pro</td></tr>
				</tbody>
			</table>
			</div>
			<h4>The daily loop</h4>
			<ol class="loop">
				<li>Change a script or a scene.</li>
				<li>Wait for the compile, then press Play.</li>
				<li>Tune values live in the Inspector.</li>
				<li>Stop, set the good values again, save and commit.</li>
				<li>Build to a real device. That is rule four.</li>
			</ol>
			<h4>What goes in Git</h4>
			<ul>
				<li><b>Commit</b> <code>Assets</code>, <code>Packages</code> and <code>ProjectSettings</code>, with every <code>.meta</code> file. Unity uses those files to link assets to each other, and losing one breaks references.</li>
				<li><b>Ignore</b> <code>Library</code>, <code>Temp</code>, <code>Logs</code>, <code>UserSettings</code> and <code>Builds</code>. Unity makes them again.</li>
			</ul>
			<CodeBlock id="gitignore" />
			<p>Then tell LFS which files are large, before the first commit that contains one:</p>
			<CodeBlock id="lfs-track" />
		</Step>

		<Step n={14} slug="claude" leg="teal" seg="habit" title="Connect Claude Code, last">
			<p>Do this once the cart runs on your phone, and not before. By then you know what a correct change looks like, so you can judge the ones an agent makes.</p>
			<p>Inside a Claude Code session, install Unity's official plugin:</p>
			<CodeBlock id="claude-plugin" />
			<p>Then, in a terminal, from the project folder and with the project open in Unity:</p>
			<CodeBlock id="claude-pipeline" />
			<p>Ask for something small first, such as "add a second camera above the cart", and read the change before you keep it.</p>
			<p class="side-note"><b>I did not run these.</b> They are from Unity's <a href={UNITY_CLAUDE}>Claude Code page</a>.</p>
		</Step>

		<section class="leg" style="--leg:var(--cursor)" id="check">
			<h2>Check the whole grid</h2>
			<p>One script reads what the first eight steps set up. It changes nothing.</p>
		</section>
		<div class="col" style="margin-top:1em">
			<p>Save this as <code>check.zsh</code> and run it with <code>zsh check.zsh</code>.</p>
			<CodeBlock id="check" />
			<p>This is what it prints on my Mac today, which has done steps 1, 3 and 4 and nothing from Unity yet:</p>
			<CodeBlock id="check-out" />
			<p>A green tick means the row is ready. A yellow mark is something that may be fine and that you should look at. A red cross is something a step above fixes: Xcode is step 3, Git LFS step 4, the Hub step 5, the editor and its modules step 6, and the CLI step 8.</p>
			<p>The modules row prints the names of the folders it finds, and passes when <code>iOSSupport</code> is one of them. I have not seen that row turn green myself, so if it disagrees with the Hub's <b>Installs</b> page, believe the Hub.</p>

			<h4>If something goes wrong</h4>
			<div class="scroll">
			<table class="need reports">
				<thead><tr><th>What happens</th><th>Likely cause, and the fix</th></tr></thead>
				<tbody>
					<tr><td>iOS is missing from Build Profiles</td><td>The module is not installed. Add it in the Hub under <b>Manage modules</b>, then restart the editor.</td></tr>
					<tr><td>Manage modules is missing in the Hub</td><td>The editor was not installed through the Hub. Install it again from there.</td></tr>
					<tr><td>Xcode says signing requires a development team</td><td>Pick the team under <b>Signing &amp; Capabilities</b> on the Unity-iPhone target.</td></tr>
					<tr><td>Xcode says the bundle identifier is not available</td><td>Someone else uses it. Choose another in Unity's Player settings and build again.</td></tr>
					<tr><td>The phone says Untrusted Developer</td><td><b>Settings, General, VPN &amp; Device Management</b>, then trust the certificate.</td></tr>
					<tr><td>Developer Mode is not in Settings</td><td>Connect the phone to the Mac with Xcode open, then look again.</td></tr>
					<tr><td>Everything turned pink</td><td>The material uses a shader that URP does not support. Switch it to URP Lit.</td></tr>
					<tr><td>Keys do nothing in Play mode</td><td>Click the Game view first. Then check that the script is on <code>Cart</code>.</td></tr>
					<tr><td>Xcode changes vanish after a rebuild</td><td>Rule three. Unity writes that project again, so change the setting in Unity.</td></tr>
					<tr><td>The project will not open, or behaves oddly</td><td>Close Unity, delete the <code>Library</code> folder and open it again. It is rebuilt, slowly.</td></tr>
				</tbody>
			</table>
			</div>

			<h4>Where the road goes next</h4>
			<p>Each of these grows the box cart by one Unity system that a real game leans on. Do them in order, and by hand, before you ask an agent for its version.</p>
		</div>
		<figure class="plate wide pathplate">
			<LearningPath />
			<figcaption>Tick them off as you go. The ticks stay in this browser.</figcaption>
		</figure>
		<div class="col">
			<p>Unity's own free courses cover the same ground more slowly:</p>
			<ul class="courses">
				<li><a href={ESSENTIALS}>Unity Essentials</a> is listed at two weeks. Start here. If you already write software you will finish sooner.</li>
				<li><a href={JUNIOR}>Junior Programmer</a> is listed at 12 weeks and assumes you are new to code. Use it as a reference for its physics and scene lessons.</li>
				<li><a href={CREATIVE}>Creative Core</a> is listed at 10 weeks. Its lighting and shader lessons matter most if you want a game to look real.</li>
			</ul>
			<h4>Before you ship</h4>
			<p>Apple requires Xcode 26 or later for App Store uploads now. From April 2027 it is <a href={SDK_27}>reported</a> to require the iOS 27 SDK, which means Xcode 27. Plan that upgrade before the month you submit, not during it.</p>
		</div>
	</main>

	<section class="clearing" aria-labelledby="end">
		<div>
			<h2 id="end">The cart rolls</h2>
			<p class="say">Morning over the grid. A box, four keys and one finger are not a game yet. But every tool the game will need has now done its job once, and you know which one to blame. Go and build the city.</p>
		</div>
		<div class="readout" role="img" aria-label="Terminal output: Unity 6.7, cart on the phone">
			<div><span class="p1">❯</span> zsh check.zsh</div>
			<div class="big">Unity 6.7</div>
			<div class="big go2">Cart on the phone</div>
		</div>
	</section>
	<footer>
		<div class="colophon">
		<p>Read in December 2026 from Unity's <a href={UNITY_REQUIREMENTS}>requirements</a>, <a href={UNITY_HUB}>Hub</a>, <a href={UNITY_EDITOR}>editor</a>, <a href={UNITY_CLI}>CLI</a>, <a href={UNITY_IOS}>iOS build</a> and <a href={UNITY_VISION}>visionOS</a> pages, and from Apple's page on <a href={DEVELOPER_MODE}>Developer Mode</a>, for Unity 6.7 LTS. The Xcode 27 and iOS 27 SDK dates are reports, linked where they appear. The command output on this page is from a Mac with an M5 Max, running macOS 27.2. The Unity steps and the cart's script have not been run there. This guide follows <a href={GODOT_GUIDE}>How to Setup Godot Game Dev Environment on Mac</a>, <a href={UNREAL_GUIDE}>How to Setup Unreal Game Dev Environment on Mac</a> and <a href={FIRST_GUIDE}>How to Setup Dream SWE Dev Environment on macOS</a>, by <a href="https://medium.com/@arunabhdas">Arunabh Das</a>. More on <a href="https://github.com/arunabhdas">GitHub</a>.</p>
		<p>Unity is a trademark of Unity Technologies. Xcode, iPhone, Apple TV and Vision Pro are trademarks of Apple. The cart on this page is drawn by the page and is not Unity. No em-dashes were harmed in the making of this guide.</p>
		<p><button class="reset" type="button" onclick={() => progress.reset()}>Clear my progress</button></p>
		</div>
	</footer>
</div>
