<script lang="ts">
	/**
	 * Step 10's scene, seen from the side: the plane, the cart before physics drops it,
	 * and the Main Camera with its 20 degree tilt. One square is one metre.
	 */
	const S = 34; // pixels per metre
	const X0 = 348; // where z = 0 is drawn
	const Y0 = 232; // where the plane is drawn
	const px = (z: number) => X0 + z * S;
	const py = (y: number) => Y0 - y * S;

	// The camera looks 20 degrees below level. Unity's default vertical field of view is 60.
	const ray = (degrees: number, length: number) => {
		const angle = (degrees * Math.PI) / 180;
		return `${px(-9 + Math.cos(angle) * length)},${py(5 - Math.sin(angle) * length)}`;
	};
</script>

<svg class="map" viewBox="0 0 720 300" role="img" aria-labelledby="map-title map-desc">
	<title id="map-title">The box cart scene from the side</title>
	<desc id="map-desc">
		The Main Camera sits 5 metres up and 9 metres behind the cart, tilted 20 degrees down. The cart
		is a box 2.4 metres long and 1 metre high whose centre starts 1 metre above the plane.
	</desc>

	<g stroke="#163f52" stroke-width="1">
		{#each Array.from({ length: 22 }, (_, i) => i - 10) as z}
			<line x1={px(z)} y1={py(6.4)} x2={px(z)} y2={Y0} />
		{/each}
		{#each [1, 2, 3, 4, 5, 6] as y}
			<line x1="0" y1={py(y)} x2="720" y2={py(y)} />
		{/each}
	</g>

	<!-- what the camera sees -->
	<polygon points={`${px(-9)},${py(5)} ${ray(-10, 21)} ${ray(50, 6.6)}`} fill="rgba(15,197,237,.09)" />
	<line x1={px(-9)} y1={py(5)} x2={px(4.74)} y2={Y0} stroke="#0FC5ED" stroke-width="1.4" stroke-dasharray="5 5" />

	<!-- the plane -->
	<rect x="0" y={Y0} width="720" height="10" fill="#0f3a4c" />
	<line x1="0" y1={Y0} x2="720" y2={Y0} stroke="#47FF9C" stroke-width="2" />

	<!-- the cart: centre at y = 1, so it starts half a metre in the air -->
	<rect x={px(-1.2)} y={py(1.5)} width={2.4 * S} height={S} fill="#12584f" stroke="#47FF9C" stroke-width="2" />
	<rect x={px(-1.2)} y={py(1)} width={2.4 * S} height={S} fill="none" stroke="#47FF9C" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7" />
	<circle cx={px(0)} cy={py(1)} r="3.5" fill="#EAF6FF" />
	<path d={`M${px(-1.5)} ${py(1.1)} v 14 m -4 -5 l 4 6 l 4 -6`} fill="none" stroke="#FFE073" stroke-width="1.6" />

	<!-- the camera -->
	<g transform={`translate(${px(-9)} ${py(5)}) rotate(20)`}>
		<rect x="-26" y="-11" width="26" height="22" rx="3" fill="#033259" stroke="#0FC5ED" stroke-width="2" />
		<polygon points="0,-6 13,-12 13,12 0,6" fill="#033259" stroke="#0FC5ED" stroke-width="2" />
	</g>

	<g class="map-t">
		<text x={px(-9) - 28} y={py(5) + 50}>Main Camera</text>
		<text class="n" x={px(-9) - 28} y={py(5) + 66}>0, 5, -9</text>
		<text class="n" x={px(-9) - 28} y={py(5) + 81}>rotation 20, 0, 0</text>
		<text x={px(1.6) + 14} y={py(1.5) - 22}>Cart</text>
		<text class="n" x={px(1.6) + 14} y={py(1.5) - 6}>0, 1, 0 · 1.2 × 1 × 2.4 m</text>
		<text class="y" x={px(-1.8)} y={py(.42)} text-anchor="end">drops 0.5 m on Play</text>
		<text x="14" y={Y0 + 32}>Plane</text>
		<text class="n" x="66" y={Y0 + 32}>scale 20, 1, 20 = 200 m square</text>
		<text class="n" x="706" y={Y0 + 32} text-anchor="end">one square = 1 m</text>
	</g>
</svg>
