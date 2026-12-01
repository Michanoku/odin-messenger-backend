import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";
import { getDatabaseUrl } from "./config/databaseURL.js";

export default definePrismaConfig({
    orm: ormConfig({
        contract: "./src/prisma/contract.prisma",
        db: {
            connection: getDatabaseUrl(),
        },
    }),
});
