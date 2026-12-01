import {
  LogEntity,
  LogSeveritiyLevel,
} from "../../../src/domain/entities/log.entity";

describe("log.entity.ts", () => {
  const dataLog = {
    message: "test",
    level: LogSeveritiyLevel.high,
    origin: "log.entity.test.ts",
  };
  test("should create a LogEntity instance", () => {
    const log = new LogEntity(dataLog);

    expect(log).toBeInstanceOf(LogEntity);
    expect(log.message).toBe(dataLog.message);
    expect(log.level).toBe(dataLog.level);
    expect(log.origin).toBe(dataLog.origin);
    expect(log.createdAt).toBeInstanceOf(Date);
  });

  test("should create a LogEntity instance fromJson", () => {
    const json = `{"level":"low","message":"Service http://www.google.com working","createdAt":"2026-11-30T11:07:35.297Z","origin":"check-service.ts"}`;
    const log = LogEntity.fromJson(json);

    expect(log).toBeInstanceOf(LogEntity);
    expect(log.message).toBe("Service http://www.google.com working");
    expect(log.level).toBe(LogSeveritiyLevel.low);
    expect(log.origin).toBe("check-service.ts");
    expect(log.createdAt).toBeInstanceOf(Date);
  });

  test("should create a LogEntity instance fromObject", () => {
    const log = LogEntity.fromObject(dataLog);

    expect(log).toBeInstanceOf(LogEntity);
    expect(log.message).toBe(dataLog.message);
    expect(log.level).toBe(dataLog.level);
    expect(log.origin).toBe(dataLog.origin);
    expect(log.createdAt).toBeInstanceOf(Date);
  });
});
