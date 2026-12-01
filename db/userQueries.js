import { db } from "../config/prisma.js";

// Find the user depending on id or email or other
async function findUser(where) {
  return await db.orm.public.User.where(where).first();
}

// Create a new user with the email, username and the hash provided
const createUser = async (data) => {
  return db.orm.public.User.select("id", "email", "username").create(data);
};

export { findUser, createUser };
