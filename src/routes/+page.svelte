<script lang="ts">
	const test = async () => {
		const cucc = await fetch('/api/test');
		console.log(await cucc.json());
	};
</script>

<div class="flex h-screen text-center">
	<div class="m-auto">
		<div class="flex flex-col gap-2 rounded-2xl bg-gray-900 p-5 text-white">
			<h1 class="text-2xl font-bold text-white">Pörgetés előtt kérem töltse ki ezt a lapot.</h1>
			<div>
				<h2 class="font-bold">Neve: ((IC Név))</h2>
				<input
					type="text"
					class="rounded-lg bg-slate-500 text-center font-bold text-white transition-colors duration-200 focus:bg-slate-700"
				/>
			</div>
			<div>
				<h2 class="font-bold">
					Számlaazonosító: ((Számla tetején a JUNKYARD- kezdetű, CSAK a számot!))
				</h2>
				<input
					type="text"
					class="rounded-lg bg-slate-500 text-center font-bold text-white transition-colors duration-200 focus:bg-slate-700"
				/>
			</div>
			<div>
				<h2 class="font-bold">Kép a számlájáról: ((pl. Imgur, Medal, stb.))</h2>
				<input
					type="text"
					class="rounded-lg bg-slate-500 text-center font-bold text-white transition-colors duration-200 focus:bg-slate-700"
				/>
			</div>
			<button
				on:click={test}
				class=" rounded-lg bg-blue-600 text-xl font-bold text-white transition-colors duration-200 hover:bg-blue-900"
				>Ellenőrzés</button
			>
		</div>
	</div>
</div>
