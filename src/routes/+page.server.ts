import { prisma } from '$lib/prisma';
import type { PageServerLoad } from './$types';

export const load = (async () => {
	let start = new Date();
	let end = new Date();
	start.setHours(14, 0, 0, 0);
	end.setHours(23, 0, 0, 0);
	const names: string[] = [];
	let current = new Date();
	if (start < current && current < end) {
		let cuccok = await prisma.nyeremenyek.findMany();
		for (const item of cuccok) {
			names.push(item.name);
		}
		return {
			wheel: names
		};
	}
	return {
		error: 'Kérem csak délután 2 óra és este 11 óra között pörgessen!'
	};
}) satisfies PageServerLoad;
