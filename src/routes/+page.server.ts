import { prisma } from '$lib/prisma';
import type { PageServerLoad } from './$types';

export const load = (async () => {
	let cuccok = await prisma.nyeremenyek.findMany();
	const names: string[] = [];
	for (const item of cuccok) {
		names.push(item.name);
	}

	return {
		wheel: names
	};
}) satisfies PageServerLoad;
