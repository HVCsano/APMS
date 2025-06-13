import { db } from "$lib/db";
import { json, type RequestHandler } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ url }) => {
	const now = new Date();
	const reggel = new Date();
	reggel.setFullYear(now.getFullYear(), now.getMonth(), now.getDate());
	reggel.setHours(0, 0, 0, 0);
	const first_check = await db.selectFrom("log").selectAll().where(
		"url",
		"=",
		url.searchParams.get("url")!,
	).executeTakeFirst();

	if (first_check) return json({ error: "alreadyurl" }, { status: 401 });
	const second_check = await db.selectFrom("log").selectAll().where(
		"szamla_id",
		"=",
		url.searchParams.get("azon")!,
	).executeTakeFirst();

	if (second_check) return json({ error: "alreadyazon" }, { status: 401 });
	const third_check = await db.selectFrom("log").selectAll().where(
		"date",
		">=",
		reggel,
	).where("name", "=", url.searchParams.get("name")!).executeTakeFirst();

	if (third_check) return json({ error: "dailycap" }, { status: 401 });
	return json({});
};
