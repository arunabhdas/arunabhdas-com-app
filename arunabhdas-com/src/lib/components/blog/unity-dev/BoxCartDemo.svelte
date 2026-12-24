<script lang="ts">
	/**
	 * The box cart from step 11, drawn on a canvas so it can be driven on the page.
	 * It keeps the script's three loops and its numbers: input each frame, movement in fixed
	 * 0.02 s steps, and a camera 4 m up and 8 m behind. It is a sketch of the script, not Unity:
	 * walls stop the cart, and nothing else is simulated.
	 */
	import { onMount } from 'svelte';

	type V = [number, number, number];
	type Face = { pts: V[]; depth: number; fill: string; line?: string };

	const DEFAULTS = { maxSpeed: 11, turnSpeed: 90 };
	const STEP = 0.02; // Unity's default fixed timestep, in seconds
	const HALF = 100; // the plane is 200 m square
	const NEAR = 0.3;
	const CAM_UP = 4;
	const CAM_BACK = 8;
	const HINT = 'Press Play. Then click the view, as you must in Unity, and drive with W, A, S and D.';

	// x, z, width, depth, height, in metres. The cart starts at 0, 0 and faces +z.
	const buildings: [number, number, number, number, number][] = [
		[-9, 22, 6, 6, 9],
		[10, 34, 8, 6, 14],
		[-15, 50, 7, 9, 7],
		[7, 62, 5, 5, 18],
		[19, 14, 5, 7, 6],
		[-24, 28, 6, 6, 11],
		[26, 52, 9, 7, 10],
		[-6, 78, 8, 8, 13],
		[-18, -20, 7, 7, 8],
		[14, -30, 6, 9, 12]
	];

	let maxSpeed = $state(DEFAULTS.maxSpeed);
	let turnSpeed = $state(DEFAULTS.turnSpeed);
	let playing = $state(false);
	let focused = $state(false);
	let kmh = $state(0);
	let says = $state(HINT);

	let canvas: HTMLCanvasElement;
	let view: HTMLDivElement;

	// the cart, and what Update() last read
	let x = 0;
	let z = 0;
	let yaw = 0;
	let throttle = 0;
	let steer = 0;
	const keys = new Set<string>();
	let finger = $state<number | null>(null);

	let saved = { ...DEFAULTS };
	let frame = 0;
	let last = 0;
	let owed = 0;

	const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
	const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
	const cross = (a: V, b: V): V => [
		a[1] * b[2] - a[2] * b[1],
		a[2] * b[0] - a[0] * b[2],
		a[0] * b[1] - a[1] * b[0]
	];
	const unit = (a: V): V => {
		const length = Math.hypot(a[0], a[1], a[2]) || 1;
		return [a[0] / length, a[1] / length, a[2] / length];
	};

	/** Keeps the part of a polygon or line that is in front of the camera. */
	function clip(points: V[], closed: boolean) {
		const kept: V[] = [];
		const count = closed ? points.length : points.length - 1;
		for (let i = 0; i < count; i++) {
			const a = points[i];
			const b = points[(i + 1) % points.length];
			if (a[2] >= NEAR) kept.push(a);
			if (a[2] >= NEAR !== b[2] >= NEAR) {
				const t = (NEAR - a[2]) / (b[2] - a[2]);
				kept.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]);
			}
		}
		const end = points[points.length - 1];
		if (!closed && end[2] >= NEAR) kept.push(end);
		return kept;
	}

	/** The five faces of a box that sits on the ground. */
	function boxFaces(
		cam: V,
		toView: (point: V) => V,
		cx: number,
		cz: number,
		w: number,
		d: number,
		h: number,
		turn: number,
		fills: [string, string, string],
		line?: string
	) {
		const sin = Math.sin(turn);
		const cos = Math.cos(turn);
		const at = (lx: number, y: number, lz: number): V => [cx + lx * cos + lz * sin, y, cz - lx * sin + lz * cos];
		const a = w / 2;
		const b = d / 2;
		const corners = [at(-a, 0, -b), at(a, 0, -b), at(a, 0, b), at(-a, 0, b)];
		const tops = corners.map((corner): V => [corner[0], h, corner[2]]);
		const faces: Face[] = [];
		const add = (points: V[], normal: V, fill: string) => {
			const centre: V = [0, 0, 0];
			for (const point of points) for (let i = 0; i < 3; i++) centre[i] += point[i] / points.length;
			const away = sub(centre, cam);
			if (dot(normal, away) >= 0) return; // facing away from the camera
			const pts = clip(points.map(toView), true);
			if (pts.length > 2) faces.push({ pts, depth: Math.hypot(away[0], away[1], away[2]), fill, line });
		};
		add(tops, [0, 1, 0], fills[0]);
		for (let i = 0; i < 4; i++) {
			const j = (i + 1) % 4;
			const edge = sub(corners[j], corners[i]);
			const normal = unit([edge[2], 0, -edge[0]]);
			add([corners[i], corners[j], tops[j], tops[i]], normal, fills[1 + (i % 2)]);
		}
		return faces;
	}

	function draw() {
		const ctx = canvas?.getContext('2d');
		if (!ctx) return;
		const w = canvas.width;
		const h = canvas.height;
		const px = w / 720;

		// LateUpdate(): the camera sits at the cart's position plus its rotation times the offset.
		const forward: V = [Math.sin(yaw), 0, Math.cos(yaw)];
		const cam: V = [x - forward[0] * CAM_BACK, CAM_UP, z - forward[2] * CAM_BACK];
		const f = unit(sub([x, 1, z], cam));
		const r = unit(cross([0, 1, 0], f));
		const u = cross(f, r);
		const focal = h / 2 / Math.tan(Math.PI / 6); // Unity's default 60 degree field of view
		const toView = (point: V): V => {
			const d = sub(point, cam);
			return [dot(d, r), dot(d, u), dot(d, f)];
		};
		const sx = (v: V) => w / 2 + (v[0] / v[2]) * focal;
		const sy = (v: V) => h / 2 - (v[1] / v[2]) * focal;
		const trace = (points: V[]) => {
			ctx.beginPath();
			points.forEach((point, i) => (i ? ctx.lineTo(sx(point), sy(point)) : ctx.moveTo(sx(point), sy(point))));
		};

		const horizon = h / 2 - (CAM_UP - 1) / CAM_BACK * focal;
		const sky = ctx.createLinearGradient(0, 0, 0, horizon);
		sky.addColorStop(0, '#010b15');
		sky.addColorStop(1, '#07394a');
		ctx.fillStyle = sky;
		ctx.fillRect(0, 0, w, h);
		ctx.fillStyle = '#01080f';
		ctx.fillRect(0, horizon, w, h - horizon);

		// the plane and its ten metre grid
		const plane = clip(
			([[-HALF, 0, -HALF], [HALF, 0, -HALF], [HALF, 0, HALF], [-HALF, 0, HALF]] as V[]).map(toView),
			true
		);
		if (plane.length > 2) {
			trace(plane);
			ctx.closePath();
			ctx.fillStyle = '#04202c';
			ctx.fill();
		}
		ctx.lineWidth = Math.max(1, px);
		for (let i = -HALF; i <= HALF; i += 10) {
			const edge = Math.abs(i) === HALF;
			ctx.strokeStyle = edge ? 'rgba(71,255,156,.7)' : 'rgba(46,128,150,.42)';
			for (const line of [
				[[i, 0, -HALF], [i, 0, HALF]],
				[[-HALF, 0, i], [HALF, 0, i]]
			] as V[][]) {
				const seen = clip(line.map(toView), false);
				if (seen.length === 2) {
					trace(seen);
					ctx.stroke();
				}
			}
		}

		const faces: Face[] = [];
		for (const [bx, bz, bw, bd, bh] of buildings) {
			faces.push(...boxFaces(cam, toView, bx, bz, bw, bd, bh, 0, ['#15566a', '#0c3a4b', '#082b39']));
		}
		// the Cart cube: scale 1.2, 1, 2.4
		faces.push(...boxFaces(cam, toView, x, z, 1.2, 2.4, 1, yaw, ['#1f8a78', '#12584f', '#0d4840'], '#47FF9C'));
		faces.sort((one, two) => two.depth - one.depth);
		for (const face of faces) {
			trace(face.pts);
			ctx.closePath();
			ctx.fillStyle = face.fill;
			ctx.fill();
			ctx.lineWidth = Math.max(1, (face.line ? 1.6 : 1) * px);
			ctx.strokeStyle = face.line ?? 'rgba(64,150,172,.55)';
			ctx.stroke();
		}
	}

	/** Update(): read the keys, then the finger, exactly as the script does. */
	function readInput() {
		throttle = 0;
		steer = 0;
		if (focused) {
			if (keys.has('w')) throttle += 1;
			if (keys.has('s')) throttle -= 1;
			if (keys.has('d')) steer += 1;
			if (keys.has('a')) steer -= 1;
		}
		if (finger !== null) {
			throttle = 1;
			steer = finger;
		}
	}

	/** FixedUpdate(): set the velocity, turn, and let the walls push back. */
	function fixedUpdate() {
		const fromX = x;
		const fromZ = z;
		x += Math.sin(yaw) * throttle * maxSpeed * STEP;
		z += Math.cos(yaw) * throttle * maxSpeed * STEP;
		yaw += (steer * turnSpeed * STEP * Math.PI) / 180;

		const reach = 1.1;
		for (const [bx, bz, bw, bd] of buildings) {
			const overX = bw / 2 + reach - Math.abs(x - bx);
			const overZ = bd / 2 + reach - Math.abs(z - bz);
			if (overX > 0 && overZ > 0) {
				if (overX < overZ) x += Math.sign(x - bx || 1) * overX;
				else z += Math.sign(z - bz || 1) * overZ;
			}
		}
		kmh = Math.round((Math.hypot(x - fromX, z - fromZ) / STEP) * 3.6);

		if (Math.abs(x) > HALF || Math.abs(z) > HALF) {
			x = z = yaw = 0;
			says = 'Off the edge of the plane. In Unity the cart would fall for ever. Here it goes back to the start.';
		}
	}

	function tick(now: number) {
		if (!playing) return;
		if (document.hidden || !canvas.isConnected) return stop();
		owed += Math.min(0.1, (now - last) / 1000);
		last = now;
		readInput();
		while (owed >= STEP) {
			fixedUpdate();
			owed -= STEP;
		}
		draw();
		frame = requestAnimationFrame(tick);
	}

	function play() {
		saved = { maxSpeed, turnSpeed };
		playing = true;
		says = 'Playing. Click the view, then drive. Move Max Speed while you do.';
		last = performance.now();
		owed = 0;
		frame = requestAnimationFrame(tick);
	}

	function stop() {
		cancelAnimationFrame(frame);
		const changed = maxSpeed !== saved.maxSpeed || turnSpeed !== saved.turnSpeed;
		says = changed
			? `Stopped. Max Speed is back to ${saved.maxSpeed} and Turn Speed to ${saved.turnSpeed}: Unity throws away what you change during play.`
			: 'Stopped. The cart is back where the scene had it.';
		maxSpeed = saved.maxSpeed;
		turnSpeed = saved.turnSpeed;
		playing = false;
		x = z = yaw = throttle = steer = kmh = 0;
		finger = null;
		keys.clear();
		draw();
	}

	function fingerAt(event: PointerEvent) {
		const box = canvas.getBoundingClientRect();
		return Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
	}

	function onPointerDown(event: PointerEvent) {
		if (!playing || event.pointerType === 'mouse') return; // the script reads a touchscreen, not a mouse
		finger = fingerAt(event);
		canvas.setPointerCapture(event.pointerId);
	}

	function onKey(event: KeyboardEvent, down: boolean) {
		const key = event.key.toLowerCase();
		if (!'wasd'.includes(key) || key.length !== 1) return;
		if (down) keys.add(key);
		else keys.delete(key);
	}

	onMount(() => {
		const fit = () => {
			const ratio = Math.min(2, window.devicePixelRatio || 1);
			canvas.width = Math.round(view.clientWidth * ratio);
			canvas.height = Math.round((view.clientWidth * ratio * 9) / 16);
			draw();
		};
		const observer = new ResizeObserver(fit);
		observer.observe(view);
		fit();
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	});
</script>

<div class="cart" class:playing>
	<div class="cart-bar">
		<button type="button" class="cart-play" aria-pressed={playing} onclick={() => (playing ? stop() : play())}>
			<span aria-hidden="true">{playing ? '■' : '▶'}</span>
			{playing ? 'Stop' : 'Play'}
		</button>
		<span class="cart-tab">Game</span>
		<span class="cart-speed">{kmh} km/h</span>
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
	<div
		class="cart-view"
		bind:this={view}
		tabindex="0"
		role="application"
		aria-label="The box cart's Game view. After pressing Play, drive with W, A, S and D, or hold a finger on it."
		onfocus={() => (focused = true)}
		onblur={() => {
			focused = false;
			keys.clear();
		}}
		onkeydown={(event) => onKey(event, true)}
		onkeyup={(event) => onKey(event, false)}
	>
		<canvas
			bind:this={canvas}
			onpointerdown={onPointerDown}
			onpointermove={(event) => {
				if (finger !== null) finger = fingerAt(event);
			}}
			onpointerup={() => (finger = null)}
			onpointercancel={() => (finger = null)}
		></canvas>
		{#if playing && !focused && finger === null}
			<p class="cart-hint">Click here so the view hears the keys</p>
		{/if}
	</div>
	<div class="cart-inspector">
		<p class="cart-comp">Box Cart (Script)</p>
		<label>
			<span>Max Speed</span>
			<input type="range" min="2" max="40" step="1" bind:value={maxSpeed} />
			<output>{maxSpeed}</output>
		</label>
		<label>
			<span>Turn Speed</span>
			<input type="range" min="30" max="240" step="5" bind:value={turnSpeed} />
			<output>{turnSpeed}</output>
		</label>
	</div>
	<p class="cart-says" aria-live="polite">{says}</p>
</div>
