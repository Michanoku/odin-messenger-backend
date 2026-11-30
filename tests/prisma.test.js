// Simple Prisma 8 DB connection test
import { db } from "../lib/prisma.js";

test("db connection", async () => {
  const runtime = await db.connect();

  expect(runtime).toBeDefined();
});

afterAll(async () => {
  await db.close();
});