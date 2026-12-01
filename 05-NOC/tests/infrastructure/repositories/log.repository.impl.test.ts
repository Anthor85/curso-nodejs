import {
  LogEntity,
  LogSeveritiyLevel,
} from "../../../src/domain/entities/log.entity";
import { LogRepositoryImpl } from "../../../src/infrastructure/repositories/log.repository.impl";

describe("LogRepositoryImpl", () => {
  const mockLogDatasource = {
    saveLog: jest.fn(),
    getLogs: jest.fn(),
  };

  const logRepository = new LogRepositoryImpl(mockLogDatasource as any);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should call saveLog method of logDatasource", async () => {
    const log: LogEntity = {
      message: "test",
      level: LogSeveritiyLevel.low,
      origin: "log.repository.impl.test.ts",
      createdAt: new Date(),
    };
    await logRepository.saveLog(log);
    expect(mockLogDatasource.saveLog).toHaveBeenCalledWith(log);
  });
  test("should call getLogs method of logDatasource", async () => {
    const severityLevel = LogSeveritiyLevel.low;
    await logRepository.getLogs(severityLevel);
    expect(mockLogDatasource.getLogs).toHaveBeenCalledWith(severityLevel);
  });
});
