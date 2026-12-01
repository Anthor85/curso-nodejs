import path from "path";
import { FileSystemDatasource } from "../../../src/infrastructure/datasources/file-system.datasource";
import fs from "fs";
import { LogSeveritiyLevel } from "../../../src/domain/entities/log.entity";

describe("FileSystemDatasource", () => {
  const logPath = path.join(__dirname, "../../..", "logs");

  console.log("logPath:", logPath);

  beforeEach(() => {
    fs.rmSync(logPath, { recursive: true, force: true });
  });

  test("should create log file if they do not exist", async () => {
    new FileSystemDatasource();
    const logFiles = fs.readdirSync(logPath);
    expect(logFiles).toContain("logs-all.log");
    expect(logFiles).toContain("logs-medium.log");
    expect(logFiles).toContain("logs-high.log");
  });

  test("should save log to file", async () => {
    const fileSystemDatasource = new FileSystemDatasource();
    const log = {
      message: "Test log",
      level: LogSeveritiyLevel.medium,
      origin: "file-system.datasource.test.ts",
      createdAt: new Date(),
    };
    await fileSystemDatasource.saveLog(log);
    expect(
      fs.readFileSync(path.join(logPath, "logs-all.log"), "utf-8"),
    ).toContain(JSON.stringify(log));
    expect(
      fs.readFileSync(path.join(logPath, "logs-medium.log"), "utf-8"),
    ).toContain(JSON.stringify(log));
  });

  test("should get logs from file", async () => {
    const fileSystemDatasource = new FileSystemDatasource();
    const log = {
      message: "Test log",
      level: LogSeveritiyLevel.high,
      origin: "file-system.datasource.test.ts",
      createdAt: new Date(),
    };
    const log2 = {
      message: "Test log",
      level: LogSeveritiyLevel.medium,
      origin: "file-system.datasource.test.ts",
      createdAt: new Date(),
    };
    const log3 = {
      message: "Test log",
      level: LogSeveritiyLevel.low,
      origin: "file-system.datasource.test.ts",
      createdAt: new Date(),
    };
    await fileSystemDatasource.saveLog(log);
    await fileSystemDatasource.saveLog(log2);
    await fileSystemDatasource.saveLog(log3);
    const logs = await fileSystemDatasource.getLogs(LogSeveritiyLevel.high);
    expect(logs).toContainEqual(log);
    const logs2 = await fileSystemDatasource.getLogs(LogSeveritiyLevel.medium);
    expect(logs2).toContainEqual(log2);
    const logs3 = await fileSystemDatasource.getLogs(LogSeveritiyLevel.low);
    expect(logs3).toContainEqual(log3);
  });

  test("should throw error for unimplemented severity level", async () => {
    const fileSystemDatasource = new FileSystemDatasource();
    await expect(
      fileSystemDatasource.getLogs("critical" as LogSeveritiyLevel),
    ).rejects.toThrow("critical not implemented");
  });
});
