import { env } from "./config/env.js";
import { app } from "./app.js";
import refreshCleanupSchedule from "./cron/refreshtokenCleanup.js";

refreshCleanupSchedule.start();

app.listen(env.PORT, () => {
  console.log(`Server is running on port ${env.PORT}`);
});
