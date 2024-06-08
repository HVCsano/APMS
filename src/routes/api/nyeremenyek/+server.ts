import { prisma } from '$lib/prisma';
import { json } from '@sveltejs/kit';

export async function GET() {
	let cuccok = await prisma.nyeremenyek.findMany();
	const names = [];
	for (const item of cuccok) {
		names.push(item.name);
	}

	return json(names);
}
