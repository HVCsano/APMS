<script lang="ts">
	import { onMount } from 'svelte';
	let deg = 0;
	export let segments: string[][] = [];
	let zoneSize = 360 / segments.length;
	let rolling = false;
	onMount(() => {
		const wheel = document.getElementById('wheel');
		const display = document.getElementById('display');
		if (wheel && display) {
			setTimeout(() => {
				wheel.style.transition = 'all 5s ease-out';
				rolling = true;
				display.innerHTML = 'Pörgetés...';
				deg = Math.floor(3000 + Math.random() * 2000);
				wheel.style.transform = `rotate(${deg}deg)`;
			}, 750);

			wheel.addEventListener('transitionend', () => {
				// Need to set transition to none as we want to rotate instantly
				wheel.style.transition = 'none';
				// Calculate degree on a 360 degree basis to get the "natural" real rotation
				// Important because we want to start the next spin from that one
				// Use modulus to get the rest value
				const actualDeg = deg % 360;
				// Set the real rotation instantly without animation
				wheel.style.transform = `rotate(${actualDeg}deg)`;
				// Calculate and display the winning symbol
				handleWin(actualDeg);
			});
			const handleWin = (actualDeg: number) => {
				const winningSymbolNr = Math.ceil((360 - actualDeg) / zoneSize);
				display.innerHTML = segments[winningSymbolNr - 1][0];
				//display.innerHTML = symbolSegments[winningSymbolNr];
				rolling = false;
			};
		}
	});
</script>

<main>
	<div id="app">
		<img
			id="marker"
			alt=""
			src="https://raw.githubusercontent.com/weibenfalk/wheel-of-fortune-part2/main/vanilla-js-wheel-of-fortune-part2-FINISHED/marker.png"
		/>
		<div id="wheel" class="rounded-full">
			{#each segments as seg}
				<div
					class="number"
					style={`--i:${segments.indexOf(seg) + 1};--clr:${seg[1]};--rot:${zoneSize}deg;--max:${segments.length - 1}%`}
				>
					<span>{seg[0]}</span>
				</div>
			{/each}
		</div>
		<div id="display" class="text-white">Előkészítés...</div>
	</div>
</main>

<style>
	#app {
		width: 600px;
		height: 600px;
		margin: 0 auto;
		position: relative;
	}

	#display {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 400px;
		height: 50px;
		border: 1px solid white;
		border-radius: 20px;
		text-align: center;
		font-family: Arial, Helvetica, sans-serif;
		font-size: 2rem;
		margin: 20px auto;
	}

	#marker {
		position: absolute;
		width: 60px;
		left: 270px;
		top: -40px;
		z-index: 2;
	}

	#wheel {
		width: 100%;
		height: 100%;
		background-color: #333;
		transform: rotate(0deg);
		overflow: hidden;
		box-shadow:
			0 0 0 5px #333,
			0 0 0 15px #fff,
			0 0 0 18px #111;
	}
	#wheel .number {
		position: absolute;
		width: 50%;
		height: 50%;
		background-color: var(--clr);
		transform-origin: bottom right;
		transform: rotate(calc(var(--rot) * var(--i)));
		display: flex;
		justify-content: center;
		clip-path: polygon(
			0 0,
			calc(100% - 5 * var(--max)) 0,
			100% 100%,
			0 calc(100% - 10 * var(--max))
		);
		align-items: center;
		user-select: none;
	}
	#wheel .number span {
		position: relative;
		transform: rotate(45deg);
		font-size: 2em;
		color: white;
		font-weight: 700;
		margin-left: 70px;
	}
</style>
