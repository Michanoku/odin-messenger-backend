// Test setup, get envs and erase the entire test database everytime. Disconnect after.
import "dotenv/config";
import { getDatabaseUrl } from "../config/databaseURL.js";
import { db } from "../config/prisma.js";

const setup = async () => {
  if (process.env.NODE_ENV !== "test") {
    throw new Error("ENV not set to test. Aborting.");
  }

  if (!getDatabaseUrl().endsWith("/messenger_test")) {
    throw new Error("Not a test database. Aborting.");
  }

  // Delete all records (adding future records in comments)
  // await db.orm.public.Reaction.where({}).deleteAndCount();
  // await db.orm.public.Message.where({}).deleteAndCount();
  // await db.orm.public.GroupMember.where({}).deleteAndCount();
  // await db.orm.public.Group.where({}).deleteAndCount();
  await db.orm.public.User.where({}).deleteAndCount();

  await db.close();
};

export default setup;
