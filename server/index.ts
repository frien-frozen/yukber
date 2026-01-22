import { createApp } from "./app";
import { log } from "./vite";

(async () => {
  const { server } = await createApp();
  const port = 5001;
  server.listen({
    port,
    host: "0.0.0.0",
  }, () => {
    log(`serving on port ${port}`);
  });
})();
