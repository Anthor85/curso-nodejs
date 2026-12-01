import mongoose from "mongoose";
import { envs } from "../../../src/config/env.plugin";
import { LogModel, MongoDatabase } from "../../../src/data/mongo";
import {
  LogEntity,
  LogSeveritiyLevel,
} from "../../../src/domain/entities/log.entity";
import { MongoLogDatasource } from "../../../src/infrastructure/datasources/mongo-log.datasource";

describe("Mongo Log Datasource", () => {
  beforeAll(async () => {
    await MongoDatabase.connect({
      dbName: envs.MONGO_DB_NAME,
      mongoUrl: envs.MONGO_URL,
    });
  });

  afterAll(async () => {
    await LogModel.deleteMany({});
    await mongoose.connection.close();
  });

  test("should create a Mongo Log Datasource instance", () => {
    const mongoLogDatasource = new MongoLogDatasource();
    expect(mongoLogDatasource).toBeInstanceOf(MongoLogDatasource);
  });

  test("should call saveLog method", async () => {
    const mongoLogDatasource = new MongoLogDatasource();
    const logSpy = jest.spyOn(console, "log");
    const log: LogEntity = {
      message: "test",
      level: LogSeveritiyLevel.low,
      origin: "mongo-log.datasource.test.ts",
      createdAt: new Date(),
    };
    await mongoLogDatasource.saveLog(log);

    expect(logSpy).toHaveBeenCalledWith(
      "Mongo Log created:",
      expect.any(String),
    );
  });

  test("should call getLogs method", async () => {
    const mongoLogDatasource = new MongoLogDatasource();
    const logs = await mongoLogDatasource.getLogs(LogSeveritiyLevel.low);
    expect(logs).toBeInstanceOf(Array);
  });
});
