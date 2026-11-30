
import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import contractJson from "../src/prisma/contract.json" with {
    type: "json",
};

const contract = contractFromJson(contractJson);

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is not defined");
}

export const db = postgres({
    contract,
    url: connectionString,
});

