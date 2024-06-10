import { prisma } from '$lib/prisma';
import { json, type RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ url }) => {
	let now = new Date();
	let reggel = new Date();
	reggel.setFullYear(now.getFullYear(), now.getMonth(), now.getDate());
	reggel.setHours(0, 0, 0, 0);
	const first_check = await prisma.log.findFirst({
		where: {
			url: url.searchParams.get('url')!
		}
	});

	if (first_check) return json({ error: 'alreadyurl' }, { status: 401 });
	const second_check = await prisma.log.findFirst({
		where: {
			szamla_id: url.searchParams.get('azon')!
		}
	});

	if (second_check) return json({ error: 'alreadyazon' }, { status: 401 });
	const third_check = await prisma.log.findFirst({
		where: {
			date: {
				gte: reggel
			},
			name: url.searchParams.get('name')!
		}
	});

	if (third_check) return json({ error: 'dailycap' }, { status: 401 });
	await prisma.log.create({
		data: {
			name: url.searchParams.get('name')!,
			url: url.searchParams.get('url')!,
			item: url.searchParams.get('item')!,
			szamla_id: url.searchParams.get('azon')!
		}
	});
	return json({});
};
