import { CronService } from "../../../src/presentation/cron/cron-service";

describe("CronService", () => {
  test("should call onTick function when job runs", (done) => {
    const cronTime = "*/2 * * * * *"; // every 2 seconds
    const onTick = jest.fn(() => {
      expect(onTick).toHaveBeenCalled();
      done();
    });
    const job = CronService.createJob(cronTime, onTick);
    // Wait for 3 seconds to ensure the job has run at least once
    setTimeout(() => {
      job.stop();
    }, 3000);
  });
});
