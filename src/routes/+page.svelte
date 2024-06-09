<script lang="ts">
	import { onMount } from 'svelte';

	// 1. Configure the wheel's properties:

	// 2. Decide where you want it to go:

	// 3. Create the wheel in the container and initialise it with the props:
	let name = '';
	let url = '';
	let azon = '';
	onMount(async () => {
		try {
			const response = await fetch('https://wheelofnames.com/api');
			const text = await response.text();
			if (text === 'OK') {
			}
		} catch (error) {
			console.error(error);
		}
	});
	let page: 'check' | 'spin' = 'spin';
</script>

<div class="flex h-screen text-center">
	{#if page === 'check'}
		<div class="m-auto">
			<div class="flex flex-col gap-2 rounded-2xl bg-gray-900 p-5 text-white">
				<h1 class="text-2xl font-bold text-white">Pörgetés előtt kérem töltse ki ezt a lapot.</h1>
				<div>
					<h2 class="font-bold">Neve: ((IC Név))</h2>
					<input
						bind:value={name}
						type="text"
						class="rounded-lg bg-slate-500 text-center font-bold text-white transition-colors duration-200 focus:bg-slate-700"
					/>
				</div>
				<div>
					<h2 class="font-bold">
						Számlaazonosító: ((Számla tetején a JUNKYARD- kezdetű, CSAK a számot!))
					</h2>
					<input
						bind:value={azon}
						type="text"
						class="rounded-lg bg-slate-500 text-center font-bold text-white transition-colors duration-200 focus:bg-slate-700"
					/>
				</div>
				<div>
					<h2 class="font-bold">Kép a számlájáról: ((pl. Imgur, Medal, stb.))</h2>
					<input
						bind:value={url}
						type="text"
						class="rounded-lg bg-slate-500 text-center font-bold text-white transition-colors duration-200 focus:bg-slate-700"
					/>
				</div>
				<button
					on:click={() => {
						page = 'spin';
					}}
					class=" rounded-lg bg-blue-600 text-xl font-bold text-white transition-colors duration-200 hover:bg-blue-900"
					>Ellenőrzés</button
				>
			</div>
		</div>
	{/if}
	{#if page === 'spin'}
		<iframe
			src="https://wheelofnames.com/c6c-265"
			frameborder="0"
			class="m-auto h-[70vh] w-[70vw]"
			title="Alakul"
		></iframe>
	{/if}
</div>
