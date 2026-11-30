// The local setup for passport, used then the user logs in with their credentials
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { findUserByEmail, findUserById } from "../db/userQueries.js";
import { validatePassword } from "../lib/passwordUtils.js";

const verifyCallback = async (email, password, done) => {
  try {
    const user = await findUserByEmail(email);

    if (!user) {
      return done(null, false);
    }

    const validPassword = await validatePassword(password, user.passwordHash);

    if (!validPassword) {
      return done(null, false);
    }

    return done(null, user);
  } catch (error) {
    return done(error);
  }
};

// The username fields are handed manually to avoid the default
const strategy = new LocalStrategy(
  {
    usernameField: "email",
    passwordField: "password",
  },
  verifyCallback,
);

passport.use(strategy);

// Store the user ID in the session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Retrieve the user from the session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await findUserById(id);

    if (!user) {
      return done(null, false);
    }

    return done(null, user);
  } catch (error) {
    return done(error);
  }
});
