import nodemailer from "nodemailer";
import {
  EmailService,
  SendMailOptions,
} from "../../../src/presentation/email/email.service";

describe("EmailService", () => {
  const mockSendMail = jest.fn().mockResolvedValue(true);

  //Mock nodemailer module
  nodemailer.createTransport = jest.fn().mockReturnValue({
    sendMail: mockSendMail,
  });

  let emailService: EmailService;
  beforeEach(() => {
    emailService = new EmailService();
  });

  const options: SendMailOptions = {
    to: "recipient@example.com",
    subject: "Test Email",
    htmlBody: "This is a test email.",
  };
  test("should send email with logs", async () => {
    const result = await emailService.sendEmail(options);
    expect(mockSendMail).toHaveBeenCalledWith({
      to: options.to,
      subject: options.subject,
      html: options.htmlBody,
      attachments: expect.any(Array),
    });
    expect(result).toBe(true);
  });

  test("should send email with attachments", async () => {
    const result = await emailService.sendEmailWithFileSystemLogs(options.to);
    expect(mockSendMail).toHaveBeenCalledWith({
      to: options.to,
      subject: "Logs del servidor",
      html: `
      <h3>Logs de sistema - NOC</h3>
      <p>Ver los adjuntos</p>
    `,
      attachments: expect.arrayContaining([
        {
          filename: "logs-all.log",
          path: "logs\\logs-all.log",
        },
        {
          filename: "logs-high.log",
          path: "logs\\logs-high.log",
        },
        {
          filename: "logs-medium.log",
          path: "logs\\logs-medium.log",
        },
      ]),
    });
    expect(result).toBe(true);
  });
});
