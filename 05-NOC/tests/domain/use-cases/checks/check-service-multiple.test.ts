import { CheckServiceMultiple } from "../../../../src/domain/use-cases/checks/check-service-multiple";

describe("CheckServiceMultiple", () => {
  const mockRepository = {
    saveLog: jest.fn(),
    getLogs: jest.fn(),
  };
  const mockRepository2 = {
    saveLog: jest.fn(),
    getLogs: jest.fn(),
  };
  const mockRepository3 = {
    saveLog: jest.fn(),
    getLogs: jest.fn(),
  };
  const successCallback = jest.fn();
  const errorCallback = jest.fn();

  const checkService = new CheckServiceMultiple(
    [mockRepository, mockRepository2, mockRepository3],
    successCallback,
    errorCallback,
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should call success callback when fetch returns true", async () => {
    const wasOk = await checkService.execute("http://www.google.com");
    expect(wasOk).toBe(true);
    expect(successCallback).toHaveBeenCalled();
    expect(errorCallback).not.toHaveBeenCalled();
    expect(mockRepository.saveLog).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "low",
        message: "Service http://www.google.com working",
        origin: "check-service.ts",
      }),
    );
    expect(mockRepository2.saveLog).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "low",
        message: "Service http://www.google.com working",
        origin: "check-service.ts",
      }),
    );
    expect(mockRepository3.saveLog).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "low",
        message: "Service http://www.google.com working",
        origin: "check-service.ts",
      }),
    );
  });

  test("should call error callback when fetch returns false", async () => {
    const wasOk = await checkService.execute("httpwerrewer://www.google.com");
    expect(wasOk).toBe(false);
    expect(errorCallback).toHaveBeenCalled();
    expect(successCallback).not.toHaveBeenCalled();
    expect(mockRepository.saveLog).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "high",
        message:
          "httpwerrewer://www.google.com is not ok, TypeError: fetch failed",
        origin: "check-service.ts",
      }),
    );
    expect(mockRepository2.saveLog).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "high",
        message:
          "httpwerrewer://www.google.com is not ok, TypeError: fetch failed",
        origin: "check-service.ts",
      }),
    );
    expect(mockRepository3.saveLog).toHaveBeenCalledWith(
      expect.objectContaining({
        level: "high",
        message:
          "httpwerrewer://www.google.com is not ok, TypeError: fetch failed",
        origin: "check-service.ts",
      }),
    );
  });
});
