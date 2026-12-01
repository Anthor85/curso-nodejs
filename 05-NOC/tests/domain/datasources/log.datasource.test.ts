import { LogDatasource } from "../../../src/domain/datasources/log.datasource";
import {
  LogEntity,
  LogSeveritiyLevel,
} from "../../../src/domain/entities/log.entity";

describe("log.datasource.ts", () => {
  const newLog = new LogEntity({
    origin: "log.datasource",
    message: "message test",
    level: LogSeveritiyLevel.low,
  });

  class MockLogDatasource implements LogDatasource {
    async saveLog(log: LogEntity): Promise<void> {
      return;
    }
    async getLogs(severityLevel: LogSeveritiyLevel): Promise<LogEntity[]> {
      return [newLog];
    }
  }

  test("should test the abstract class", async () => {
    const mockLogDatasource = new MockLogDatasource();

    expect(mockLogDatasource).toBeInstanceOf(MockLogDatasource);
    expect(mockLogDatasource).toHaveProperty("saveLog");
    expect(mockLogDatasource).toHaveProperty("getLogs");

    await mockLogDatasource.saveLog(newLog);
    const logs = await mockLogDatasource.getLogs(LogSeveritiyLevel.low);
    expect(logs).toHaveLength(1);
    expect(logs[0]).toBeInstanceOf(LogEntity);
  });
});
