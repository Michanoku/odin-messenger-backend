import { body, validationResult, matchedData } from "express-validator";
import { generateHash } from "../lib/passwordUtils.js";
import * as db from "../db/userQueries.js";

// Validation for user registration, all fields are required
const validateRegister = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .bail()
    .normalizeEmail()
    .isEmail()
    .withMessage("Please enter a valid email address")
    .bail()
    .isLength({ max: 255 })
    .withMessage("Email must be 255 characters or fewer")
    .custom(async (value) => {
      // Make sure the email is not already in the system
      const existingUser = await db.lookupUser({ email: value });
      if (existingUser) {
        throw new Error("Email already registered.");
      }
      return true;
    }),
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username is required.")
    .bail()
    .isLength({ min: 3, max: 32 })
    .withMessage("Username must be between 3 and 32 characters.")
    .custom(async (value) => {
      // Make sure the username isn't already in the system
      const existingUser = await db.lookupUser({ username: value });
      if (existingUser) {
        throw new Error("Username already exists.");
      }
      return true;
    }),
  body("password")
    .notEmpty()
    .withMessage("Password is required.")
    .bail()
    .isLength({ min: 12, max: 72 })
    .withMessage("Password must be between 12 and 72 characters."),
  body("confirmation")
    .notEmpty()
    .withMessage("Confirmation is required.")
    .bail()
    .custom((value, { req }) => {
      // Password must match confirmation
      const confirmation = req.body.password === value;
      if (!confirmation) {
        throw new Error("Confirmation does not match password.");
      }
      return true;
    }),
];

// Register the user with their username, email and password
const register = [
  ...validateRegister,
  async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    // Get the data from the validator
    const { email, username, password } = matchedData(req);

    try {
      // Generate hash from the users password
      const hash = await generateHash(password);

      // Create the user with the data
      const user = await db.createUser({
        username,
        email,
        hash,
      });

      // Log in the new user
      req.logIn(user, (err) => {
        if (err) {
          return next(err);
        }

        return res.status(201).json({
          message: "Registration successful",
          user: {
            id: user.id,
            username: user.username,
          },
        });
      });
    } catch (error) {
      return next(error);
    }
  },
];

const login = (req, res) => {
  res.json({
    message: "Login successful",
    user: {
      id: req.user.id,
      username: req.user.username,
    },
  });
};

// User Logout, destroying the session
const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }

      res.clearCookie("connect.sid");
      res.sendStatus(204);
    });
  });
};

export { register, login, logout };
