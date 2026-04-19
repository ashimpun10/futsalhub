import nodeCron from "node-cron";
import refreshTokenService from "../services/refreshTokenService.js";

const refreshCleanupSchedule = nodeCron.schedule(
  "0 22 * * 3",
  async () => {
    console.log("Running every Wednesday at 10 PM — Nepal time!");
    try {
      const deleted: number =
        await refreshTokenService.cleanupExpiredRevokedTokens();
      console.log(
        "Cleanup of expired and revoked tokens completed successfully. and deleted count is ",
        deleted,
      );
    } catch (error) {
      console.error(
        "Error during cleanup of expired and revoked tokens:",
        error,
      );
    }
  },
  {
    timezone: "Asia/Kathmandu",
  },
);

export default refreshCleanupSchedule;
