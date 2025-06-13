<script lang="ts">
	import { onMount } from 'svelte';
	let { segments = [], name, azon, url }: Props = $props();
	let deg = 0;
	let done = $state(false);
	let zoneSize = 360 / segments.length;
	interface Props {
		segments?: string[];
		name: string;
		azon: string;
		url: string;
	}

	let rolling = false;
	let error = $state('');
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
			const handleWin = async (actualDeg: number) => {
				const winningSymbolNr = Math.ceil((360 - actualDeg) / zoneSize);
				display.innerHTML = segments[winningSymbolNr - 1];
				//display.innerHTML = symbolSegments[winningSymbolNr];
				rolling = false;
				const fetcs = await fetch(
					`/api/wheel/won?name=${name}&url=${url}&azon=${azon}&item=${segments[winningSymbolNr - 1]}`
				);
				const res = await fetcs.json();
				if (fetcs.ok) {
					done = true;
				} else {
					if (res.error === 'alreadyurl') error = 'Ez a kép már fel lett töltve!';
					if (res.error === 'alreadyazon') error = 'Ez a számla már fel lett töltve!';
					if (res.error === 'dailycap') error = 'Naponta csak egyszer pörgethet!';
				}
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
					style={`--i:${segments.indexOf(seg) + 1};--rot:${zoneSize}deg;--max:${segments.length - 1}%;z-index:${segments.length - segments.indexOf(seg)}`}
				>
					<span>{seg}</span>
				</div>
			{/each}
		</div>
		<div id="display" class="text-white">Előkészítés...</div>
		{#if done}
			<h2 class="text-xl font-bold text-white">
				Sikeres pörgetés! A telepen át tudja venni a nyereményét!
			</h2>
		{/if}
		{#if error}
			<h2 class="text-xl font-bold text-red-600">Sikertelen pörgetés!</h2>
			<h2 class="text-lg text-red-600">{error}</h2>
		{/if}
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
		background-image: url('/favicon.png');
		background-position: center;
		background-size: contain;
		transform: rotate(0deg);
		overflow: hidden;
		box-shadow:
			0 0 0 5px #333,
			0 0 0 15px #fff,
			0 0 0 18px #111;
	}
	#wheel .number {
		position: absolute;
		width: 300px;
		height: 50%;
		transform-origin: bottom right;
		transform: rotate(calc(var(--rot) * var(--i)));
		display: flex;
		justify-content: center;
		align-items: center;
		border-right: 2px solid white;
		border-bottom: 2px solid white;
		user-select: none;
	}
	#wheel .number span {
		transform: rotate(45deg);
		font-size: 1em;
		color: white;
		font-weight: 700;
		margin-left: 70px;
	}
</style>
