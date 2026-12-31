import { envs } from "../../config";

export class DiscordService {
  private readonly discordURL: string = envs.DISCORD_WEBHOOK_URL;

  constructor() {}

  notify = async (message: string) => {
    const body = {
      content: message,
      // embeds: [
      //   {
      //     image: {
      //       url: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnZhZ2JxNW8wZzhrcTk4Z25mNHgwMmM4ZG41MXZ1Yndhcjh4Z3pudCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/5o7DwZs8jSQhi/giphy.gif",
      //     },
      //   },
      // ],
    };

    const response = await fetch(this.discordURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      console.error("Error sending message to discord");
      return false;
    }

    return true;
  };
}
