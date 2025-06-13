import { db } from "$lib/db";
import type { PageServerLoad } from "./$types";

export const load = (async () => {
	const names: string[] = [];
	if (new Date().getUTCHours() >= 12 && new Date().getUTCHours() <= 21) {
		const cuccok = await db.selectFrom("nyeremenyek").selectAll().execute();
		for (const item of cuccok) {
			names.push(item.name);
		}
		return {
			wheel: names,
		};
	}
	return {
		error: "Kérem csak délután 2 óra és este 11 óra között pörgessen!",
	};
}) satisfies PageServerLoad;
