// Password utils
import bcrypt from "bcryptjs";

// Verify password
async function validatePassword(password, hash) {
  return bcrypt.compare(password, hash);
}

// Generate hash
function generateHash(password) {
  const saltRounds = 10;
  const hash = bcrypt.hashSync(password, saltRounds);

  return hash;
}

export { validatePassword, generateHash };
