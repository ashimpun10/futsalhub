import nodeCron from "node-cron";
import { authService } from "@/modules/auth/auth.service.js";

const refreshCleanupSchedule = nodeCron.schedule(
  "0 22 * * 3",
  async () => {
    console.log("Running every Wednesday at 10 PM NPT");
    try {
      const deleted: number =
        await authService.cleanupExpiredTokens();
      console.log(
        "Expired refresh-token cleanup completed; deleted count:",
        deleted,
      );
    } catch (error) {
      console.error(
        "Error during expired refresh-token cleanup:",
        error,
      );
    }
  },
  {
    timezone: "Asia/Kathmandu",
  },
);

export default refreshCleanupSchedule;
