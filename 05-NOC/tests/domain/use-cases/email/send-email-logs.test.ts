import { LogEntity } from "../../../../src/domain/entities/log.entity";
import { SendEmailLogs } from "../../../../src/domain/use-cases/email/send-email-logs";

describe("Send Email Logs", () => {
  const mockEmailService = {
    sendEmailWithFileSystemLogs: jest.fn().mockResolvedValue(true),
  };
  const mockLogRepository = {
    saveLog: jest.fn(),
  };

  const sendEmailLogs = new SendEmailLogs(
    mockEmailService as any,
    mockLogRepository as any,
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should send email logs successfully", async () => {
    const result = await sendEmailLogs.execute("test@example.com");
    expect(result).toBe(true);
    expect(mockEmailService.sendEmailWithFileSystemLogs).toHaveBeenCalledTimes(
      1,
    );
    expect(mockLogRepository.saveLog).toHaveBeenCalledWith(
      expect.any(LogEntity),
    );
    expect(mockLogRepository.saveLog).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "low",
        message: "Log email sent",
        origin: "send-email-logs.ts",
      }),
    );
  });

  test("should log in case error", async () => {
    mockEmailService.sendEmailWithFileSystemLogs.mockResolvedValue(false);
    const result = await sendEmailLogs.execute("test@example.com");
    expect(result).toBe(false);
    expect(mockEmailService.sendEmailWithFileSystemLogs).toHaveBeenCalledTimes(
      1,
    );
    expect(mockLogRepository.saveLog).toHaveBeenCalledWith(
      expect.any(LogEntity),
    );
    expect(mockLogRepository.saveLog).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "high",
        message: "Error: Email log was not sent",
        origin: "send-email-logs.ts",
      }),
    );
  });
});
