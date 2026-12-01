import { envs } from "../../../src/config/env.plugin";

describe("env.plugin.ts", () => {
  test("should return env options", () => {
    expect(envs).toEqual({
      PORT: 3000,
      MAILER_SERVICE: "gmail",
      MAILER_EMAIL: "antoniomacianmartinez@gmail.com",
      MAILER_SECRET_KEY: "veikgdfkvnkfcjpl",
      MONGO_URL: "mongodb://antonio:123456789@localhost:27017",
      MONGO_DB_NAME: "NOC-TEST",
      MONGO_USER: "antonio",
      MONGO_PASS: "123456789",
      POSTGRES_URL: "postgresql://antonio:123456789@localhost:5433/NOC",
      POSTGRES_DB: "NOC-TEST",
      POSTGRES_USER: "antonio",
      POSTGRES_PASSWORD: "123456789",
    });
  });

  test('should return error if not found env', async() => {
    jest.resetModules();
    process.env.PORT = 'abc';

    try {
      await import ('./../../../src/config/env.plugin');
      expect(true).toBe(false);
    } catch (error) {
      expect(`${error}`).toContain('"PORT" should be a valid integer');
    }
  })
});
