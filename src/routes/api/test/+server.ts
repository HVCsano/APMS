import { prisma } from '$lib/prisma';
import { json } from '@sveltejs/kit';

export async function GET() {
	let cuccok = await prisma.nyeremenyek.findMany();
	return json(cuccok);
}
