// Password utils
import argon2 from "argon2";

// Argon Options
const options = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
};

// Generate hash from password
const generateHash = async (password) => {
  return await argon2.hash(password, options);
};

// Validate password
const validatePassword = async (password, hash) => {
  return await argon2.verify(hash, password);
};

export { generateHash, validatePassword };
