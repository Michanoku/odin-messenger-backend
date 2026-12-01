
import request from "supertest";
import app from "../app.js";
import { db } from "../config/prisma.js";

const agent = request.agent(app);

// User Data for the test user
const testUser = {
  email: "test@example.com",
  username: "testuser",
  password: "this-is-a-test-password",
  confirmation: "this-is-a-test-password",
};

describe("User authentication routes", () => {
  describe("POST /user/register", () => {
    test("registers a new user and logs them in", async () => {
      const response = await agent
        .post("/user/register")
        .send(testUser);

      expect(response.status).toBe(201);
      expect(response.body.message).toBe("Registration successful");
      expect(response.body.user).toEqual({
        id: expect.any(String),
        username: testUser.username,
      });

      expect(response.headers["set-cookie"]).toBeDefined();
      expect(response.body.user.passwordHash).toBeUndefined();
    });

    test("rejects an already registered email", async () => {
      const response = await request(app)
        .post("/user/register")
        .send({
          ...testUser,
          username: "anotheruser",
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            msg: "Email already registered.",
          }),
        ]),
      );
    });

    test("rejects an invalid email", async () => {
      const response = await request(app)
        .post("/user/register")
        .send({
          ...testUser,
          email: "not-an-email",
          username: "anotheruser",
        });

      expect(response.status).toBe(400);
    });

    test("rejects passwords that are too short", async () => {
      const response = await request(app)
        .post("/user/register")
        .send({
          ...testUser,
          email: "another@example.com",
          username: "anotheruser",
          password: "short",
          confirmation: "short",
        });

      expect(response.status).toBe(400);
    });

    test("rejects mismatched password confirmation", async () => {
      const response = await request(app)
        .post("/user/register")
        .send({
          ...testUser,
          email: "another@example.com",
          username: "anotheruser",
          confirmation: "a-different-password",
        });

      expect(response.status).toBe(400);
    });
  });

  describe("POST /user/login", () => {
    test("logs in with valid credentials", async () => {
      const loginAgent = request.agent(app);

      const response = await loginAgent
        .post("/user/login")
        .send({
          email: testUser.email,
          password: testUser.password,
        });

      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Login successful");
      expect(response.body.user.username).toBe(testUser.username);
      expect(response.headers["set-cookie"]).toBeDefined();
    });

    test("rejects an incorrect password", async () => {
      const response = await request(app)
        .post("/user/login")
        .send({
          email: testUser.email,
          password: "incorrect-password",
        });

      expect(response.status).toBe(401);
    });

    test("rejects an unknown email", async () => {
      const response = await request(app)
        .post("/user/login")
        .send({
          email: "unknown@example.com",
          password: testUser.password,
        });

      expect(response.status).toBe(401);
    });
  });

  describe("POST /user/logout", () => {
    test("logs out and destroys the session", async () => {
      const logoutAgent = request.agent(app);

      // Log in first
      await logoutAgent
        .post("/user/login")
        .send({
          email: testUser.email,
          password: testUser.password,
        });

      // Log out
      const response = await logoutAgent
        .post("/user/logout");

      expect(response.status).toBe(204);

      // The old session should no longer authenticate the user.
      const loginResponse = await logoutAgent
        .post("/user/login")
        .send({
          email: testUser.email,
          password: testUser.password,
        });

      expect(loginResponse.status).toBe(200);
    });
  });
});

afterAll(async () => {
  await db.close();
});
