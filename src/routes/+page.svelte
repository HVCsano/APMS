<script lang="ts">
	import Spin from '$lib/spin.svelte';
	interface Props {
		data: any;
	}

	let { data }: Props = $props();
	let name = $state('');
	let url = $state('');
	let azon = $state('');
	let error = $state('');
	let page: 'check' | 'spin' = $state('check');
	const goandspin = async () => {
		error = '';
		if (name != '' && url != '' && azon != '') {
			const ellenorzes = await fetch(
				`/api/wheel/checkentries?name=${name}&url=${url}&azon=${azon}`
			);
			const res = await ellenorzes.json();

			if (ellenorzes.ok) {
				page = 'spin';
			} else {
				if (res.error === 'alreadyurl') error = 'Ez a kép már fel lett töltve!';
				if (res.error === 'alreadyazon') error = 'Ez a számla már fel lett töltve!';
				if (res.error === 'dailycap') error = 'Naponta csak egyszer pörgethet!';
				if (res.error === 'unknown_nyeremeny') error = 'Érvénytelen nyeremény!';
			}
		} else {
			error = 'Kérem töltse ki az összes mezőt!';
		}
	};
</script>

{#if data.error}
	<div class="flex h-screen">
		<h1 class="m-auto text-center text-3xl font-bold text-red-600">{data.error}</h1>
	</div>
{:else}
	<div class="flex h-screen text-center">
		{#if page === 'check'}
			<div class="m-auto">
				<form
					class="flex flex-col gap-2 rounded-2xl bg-gray-900 p-5 text-white"
					onsubmit={goandspin}
				>
					<h1 class="text-2xl font-bold text-white">Pörgetés előtt kérem töltse ki ezt a lapot.</h1>
					<h2 class="font-bold text-red-600">{error}</h2>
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
						<h2 class="font-bold">Kép a számlájáról: ((Imgur, Medal, képfeltöltés))</h2>
						<input
							bind:value={url}
							type="text"
							class="rounded-lg bg-slate-500 text-center font-bold text-white transition-colors duration-200 focus:bg-slate-700"
						/>
					</div>
					<button
						type="submit"
						class=" rounded-lg bg-blue-600 text-xl font-bold text-white transition-colors duration-200 hover:bg-blue-900"
						>Ellenőrzés</button
					>
					<h2 class="rounded-lg bg-red-600 px-3 font-bold">
						Az űrlap nem megfelelő kitöltése a pörgetés érvénytelenítését vonja maga után!
					</h2>
				</form>
			</div>
		{/if}
		{#if page === 'spin'}
			<div class="m-auto">
				<Spin segments={data.wheel} {name} {azon} {url}></Spin>
			</div>
		{/if}
	</div>
{/if}
