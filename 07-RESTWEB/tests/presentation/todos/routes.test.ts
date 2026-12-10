import request from "supertest";
import { testServer } from "../../test-server";
import { prismaDB } from "../../../src/data/postgreSQL";
import { db } from "../../../src/prisma/db";

describe("Todo route testing", () => {
  beforeAll(async () => {
    await testServer.start();
  });

  afterAll(async () => {
    testServer.close();
    await db.close();
  });

  beforeEach(async () => {
    await prismaDB.todo.where((m) => m.id.gt(0)).deleteAndCount();
  });

  const todo1 = { title: "Hola Mundo 1" };
  const todo2 = { title: "Hola Mundo 2" };

  test("should return TODOs api/todos", async () => {
    await prismaDB.todo.create(todo1);
    await prismaDB.todo.create(todo2);

    const { body } = await request(testServer.app)
      .get("/api/todos")
      .expect(200);

    expect(body).toBeInstanceOf(Array);
    expect(body.length).toBe(2);
    const titles = body.map((t: { title: string }) => t.title).sort();
    expect(titles).toEqual([todo1.title, todo2.title]);
    expect(body[0].completed).toBe(false);
  });

  test("should return a TODO api/todos/:id", async () => {
    const todo = await prismaDB.todo.create(todo1);

    const { body } = await request(testServer.app)
      .get(`/api/todos/${todo.id}`)
      .expect(200);

    expect(body).toEqual({
      id: todo.id,
      title: todo.title,
      completed: false,
      createdAt: expect.any(String),
    });
  });

  test("should return a 404 NotFound api/todos/:id", async () => {
    const todoId = 999999;
    const { body } = await request(testServer.app)
      .get(`/api/todos/${todoId}`)
      .expect(404);

    expect(body).toEqual({ error: `Todo with id ${todoId} not found` });
  });

  test("should return a 400 if id is not a number api/todos/:id", async () => {
    const { body } = await request(testServer.app)
      .get("/api/todos/abc")
      .expect(400);

    expect(body).toEqual({ error: "Invalid ID" });
  });

  test("should return a new Todo api/todos", async () => {
    const { body } = await request(testServer.app)
      .post("/api/todos")
      .send(todo1)
      .expect(201);

    expect(body).toEqual({
      id: expect.any(Number),
      title: todo1.title,
      completed: false,
      createdAt: expect.any(String),
    });
  });

  test("should return an error if title is not present api/todos", async () => {
    const { body } = await request(testServer.app)
      .post("/api/todos")
      .send({})
      .expect(400);

    expect(body).toEqual({ error: "Title is required" });
  });

  test("should return an error if title is empty api/todos", async () => {
    const { body } = await request(testServer.app)
      .post("/api/todos")
      .send({ title: "" })
      .expect(400);

    expect(body).toEqual({ error: "Title is required" });
  });

  test("should return an updated TODO api/todos/:id", async () => {
    const todo = await prismaDB.todo.create(todo1);

    const { body } = await request(testServer.app)
      .put(`/api/todos/${todo.id}`)
      .send({ title: "Hola mundo UPDATE", completed: true })
      .expect(200);

    expect(body).toEqual({
      id: todo.id,
      title: "Hola mundo UPDATE",
      completed: true,
      createdAt: expect.any(String),
    });
  });

  test("should return 404 if TODO not found on update", async () => {
    const { body } = await request(testServer.app)
      .put("/api/todos/999999")
      .send({ title: "Hola mundo UPDATE", completed: true })
      .expect(404);

    expect(body).toEqual({ error: "Todo with id 999999 not found" });
  });

  test("should return 400 if no fields to update", async () => {
    const todo = await prismaDB.todo.create(todo1);

    const { body } = await request(testServer.app)
      .put(`/api/todos/${todo.id}`)
      .send({})
      .expect(400);

    expect(body).toEqual({
      error: "At least one field (title or completed) is required",
    });
  });

  test("should return an updated TODO only completed", async () => {
    const todo = await prismaDB.todo.create(todo1);

    const { body } = await request(testServer.app)
      .put(`/api/todos/${todo.id}`)
      .send({ completed: true })
      .expect(200);

    expect(body).toEqual({
      id: todo.id,
      title: todo1.title,
      completed: true,
      createdAt: expect.any(String),
    });
  });

  test("should return an updated TODO only title (completed unchanged)", async () => {
    const todo = await prismaDB.todo.create({ ...todo1, completed: true });

    const { body } = await request(testServer.app)
      .put(`/api/todos/${todo.id}`)
      .send({ title: "Solo titulo" })
      .expect(200);

    expect(body).toEqual({
      id: todo.id,
      title: "Solo titulo",
      completed: true,
      createdAt: expect.any(String),
    });
  });

  test("should delete a TODO api/todos/:id", async () => {
    const todo = await prismaDB.todo.create(todo1);

    const { body } = await request(testServer.app)
      .delete(`/api/todos/${todo.id}`)
      .expect(200);

    expect(body).toEqual({
      id: todo.id,
      title: todo.title,
      completed: false,
      createdAt: expect.any(String),
    });

    const deleted = await prismaDB.todo.whereUnique({ id: todo.id }).first();
    expect(deleted).toBeNull();
  });

  test("should return 404 if todo do not exist api/todos/:id", async () => {
    const { body } = await request(testServer.app)
      .delete("/api/todos/999999")
      .expect(404);

    expect(body).toEqual({ error: "Todo with id 999999 not found" });
  });
});
