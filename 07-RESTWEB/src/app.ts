import { Server } from "./presentation/server";
import { envs } from "./config/envs";

(async () => {
  main();
})();

async function main() {
  const server = new Server({
    PORT: envs.PORT,
    PUBLIC_PATH: envs.PUBLIC_PATH,
  });
  await server.start();
}
