import { Kysely, MysqlDialect } from "kysely";
import { createPool } from "mysql2";
import type { DB } from "./db-types";

const url = process.env.DATABASE_URL;

const dialect = new MysqlDialect({
    pool: createPool({
        host: url?.split("@")[1].split("/")[0].trim(),
        database: url?.split("@")[1].split("/")[1].trim(),
        user: url?.split("/")[2].split(":")[0].trim(),
        password: url?.split("/")[2].split(":")[1].split("@")[0].trim(),
        port: 3306,
        connectionLimit: 20,
    }),
});

export const db = new Kysely<DB>({ dialect });
