// Simple Prisma 8 DB connection test
import { db } from "../config/prisma.js";

test("db connection", async () => {
  const runtime = await db.connect();

  expect(runtime).toBeDefined();
});

afterAll(async () => {
  await db.close();
});
