<script lang="ts">
	/**
	 * The Unity editor's five windows, as a sketch of the default layout you can press.
	 * Scene and Game share the middle as tabs, as they do in the editor.
	 */
	type Name = 'Hierarchy' | 'Scene' | 'Game' | 'Inspector' | 'Project';

	const windows: Record<Name, { does: string; here: string }> = {
		Hierarchy: {
			does: 'Everything in the open scene, as a tree.',
			here: 'Step 10 adds a Plane, a Cart and a few buildings, and each one appears here as a row you can select.'
		},
		Scene: {
			does: 'Where you move around and place things.',
			here: 'You fly through it freely. Nothing you do to the view here changes what the player sees.'
		},
		Game: {
			does: "What the player's camera sees.",
			here: 'Step 11 has you press Play and click this view. It only hears the keyboard after that click.'
		},
		Inspector: {
			does: 'The settings of whatever is selected.',
			here: "Position, scale and every component live here. Step 10 types the cart's numbers into it."
		},
		Project: {
			does: 'The files on disk, in the Assets folder.',
			here: 'Step 11 creates BoxCart.cs here, then drags it onto the Cart in the Hierarchy.'
		}
	};

	let picked = $state<Name>('Scene');
	let middle = $state<'Scene' | 'Game'>('Scene');

	function pick(name: Name) {
		picked = name;
		if (name === 'Scene' || name === 'Game') middle = name;
	}
</script>

<div class="ed">
	<div class="ed-frame">
		<p class="ed-title" aria-hidden="true">
			<span><i></i><i></i><i></i></span>BoxCart - SampleScene - iOS - Unity 6.7<b>▶ ❙❙ ▶❙</b>
		</p>
		<div class="ed-grid">
			<button type="button" class="ed-pane ed-h" aria-pressed={picked === 'Hierarchy'} onclick={() => pick('Hierarchy')}>
				<span class="ed-tab">Hierarchy</span>
				<span class="ed-body" aria-hidden="true">
					<span>▾ SampleScene</span>
					<span class="in">Main Camera</span>
					<span class="in">Directional Light</span>
					<span class="in">Plane</span>
					<span class="in sel">Cart</span>
					<span class="in">Cube (1)</span>
					<span class="in">Cube (2)</span>
				</span>
			</button>

			<div class="ed-pane ed-m" class:on={picked === 'Scene' || picked === 'Game'}>
				<span class="ed-tabs">
					<button type="button" class="ed-tab" aria-pressed={picked === 'Scene'} class:front={middle === 'Scene'} onclick={() => pick('Scene')}>Scene</button>
					<button type="button" class="ed-tab" aria-pressed={picked === 'Game'} class:front={middle === 'Game'} onclick={() => pick('Game')}>Game</button>
				</span>
				{#if middle === 'Scene'}
					<svg viewBox="0 0 320 180" aria-hidden="true">
						<rect width="320" height="180" fill="#031a27" />
						<g stroke="#1c5a6a" stroke-width=".7" opacity=".7">
							{#each [-4, -3, -2, -1, 0, 1, 2, 3, 4] as i}
								<line x1={160 + i * 14} y1="62" x2={160 + i * 62} y2="180" />
							{/each}
							{#each [66, 74, 86, 104, 130, 166] as y}
								<line x1="0" y1={y} x2="320" y2={y} />
							{/each}
						</g>
						<g opacity=".8">
							<polygon points="64,92 86,92 86,62 64,62" fill="#0c3a4b" />
							<polygon points="224,98 252,98 252,52 224,52" fill="#0c3a4b" />
							<polygon points="252,98 260,94 260,48 252,52" fill="#082b39" />
						</g>
						<polygon points="138,140 176,146 196,128 160,123" fill="#1f8a78" stroke="#47FF9C" stroke-width="1.2" />
						<polygon points="138,140 176,146 176,160 138,153" fill="#12584f" stroke="#47FF9C" stroke-width="1.2" />
						<polygon points="176,146 196,128 196,141 176,160" fill="#0d4840" stroke="#47FF9C" stroke-width="1.2" />
						<!-- the move tool's three arrows -->
						<g stroke-width="2.2" stroke-linecap="round">
							<line x1="168" y1="134" x2="168" y2="96" stroke="#44FFB1" />
							<line x1="168" y1="134" x2="208" y2="140" stroke="#FF7A7A" />
							<line x1="168" y1="134" x2="196" y2="112" stroke="#0FC5ED" />
						</g>
						<polygon points="168,88 164,98 172,98" fill="#44FFB1" />
						<polygon points="216,141 206,135 205,144" fill="#FF7A7A" />
						<polygon points="202,107 192,110 198,117" fill="#0FC5ED" />
					</svg>
				{:else}
					<svg viewBox="0 0 320 180" aria-hidden="true">
						<defs>
							<linearGradient id="ed-sky" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0" stop-color="#010b15" /><stop offset="1" stop-color="#07394a" />
							</linearGradient>
						</defs>
						<rect width="320" height="74" fill="url(#ed-sky)" />
						<rect y="74" width="320" height="106" fill="#04202c" />
						<g stroke="#1c5a6a" stroke-width=".7" opacity=".6">
							{#each [-3, -2, -1, 0, 1, 2, 3] as i}
								<line x1={160 + i * 10} y1="74" x2={160 + i * 90} y2="180" />
							{/each}
							{#each [80, 90, 106, 132, 170] as y}
								<line x1="0" y1={y} x2="320" y2={y} />
							{/each}
						</g>
						<rect x="96" y="44" width="22" height="34" fill="#0c3a4b" />
						<rect x="196" y="30" width="30" height="52" fill="#0c3a4b" />
						<rect x="246" y="58" width="18" height="24" fill="#082b39" />
						<polygon points="134,118 186,118 180,104 140,104" fill="#1f8a78" stroke="#47FF9C" stroke-width="1.2" />
						<polygon points="134,118 186,118 186,146 134,146" fill="#12584f" stroke="#47FF9C" stroke-width="1.2" />
					</svg>
				{/if}
			</div>

			<button type="button" class="ed-pane ed-i" aria-pressed={picked === 'Inspector'} onclick={() => pick('Inspector')}>
				<span class="ed-tab">Inspector</span>
				<span class="ed-body" aria-hidden="true">
					<span class="hd">Cart</span>
					<span class="hd2">Transform</span>
					<span class="kv"><i>Position</i><b>0</b><b>1</b><b>0</b></span>
					<span class="kv"><i>Rotation</i><b>0</b><b>0</b><b>0</b></span>
					<span class="kv"><i>Scale</i><b>1.2</b><b>1</b><b>2.4</b></span>
					<span class="hd2">Rigidbody</span>
					<span class="hd2">Box Cart (Script)</span>
					<span class="kv"><i>Max Speed</i><b class="w2">11</b></span>
				</span>
			</button>

			<button type="button" class="ed-pane ed-p" aria-pressed={picked === 'Project'} onclick={() => pick('Project')}>
				<span class="ed-tab">Project</span>
				<span class="ed-body row" aria-hidden="true">
					<span>▾ Assets</span>
					<span class="file">▸ Scenes</span>
					<span class="file">▸ Settings</span>
					<span class="file sel"># BoxCart.cs</span>
				</span>
			</button>
		</div>
	</div>
	<p class="ed-says" aria-live="polite">
		<b>{picked}</b>
		{windows[picked].does}
		<span>{windows[picked].here}</span>
	</p>
</div>
