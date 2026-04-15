import PendingUser from "./pendingusers.js";
import { PendingUserCreationAttributes } from "./pendingusers.js";

class PendingUserService {
  // Create a new pending user
  async createPendingUser(
    data: PendingUserCreationAttributes,
  ): Promise<PendingUser> {
    const pendingUser = await PendingUser.create(data);
    return pendingUser;
  }

  async getPendingUserByEmail(email: string): Promise<PendingUser | null> {
    return await PendingUser.findOne({ where: { email }, raw: true });
  }

  async getPendingUserByUsername(
    username: string,
  ): Promise<PendingUser | null> {
    return await PendingUser.findOne({ where: { username }, raw: true });
  }

  async deletePendingUser(id: number): Promise<boolean> {
    const deletedCount = await PendingUser.destroy({ where: { id } });
    return deletedCount > 0;
  }

  async updatePendingUser(
    id: number,
    data: Partial<PendingUserCreationAttributes>,
  ): Promise<PendingUser | null> {
    const pendingUser = await PendingUser.findByPk(id);
    if (!pendingUser) return null;
    await pendingUser.update(data);
    return pendingUser;
  }

  async getValidPendingUser(username: string): Promise<PendingUser | null> {
    const pendingUser = await PendingUser.findOne({
      where: { username, valid: true },
      raw: true,
    });
    return pendingUser;
  }

  async incrementAttempt(username: string) {
    const User = await PendingUser.findOne({
      where: {
        username,
        valid: true, // only valid users
      },
    });

    if (!User) {
      throw new Error("Pending user not found or not valid");
    }

    // Atomic increment
    await User.increment("attempts", { by: 1 });

    // Refresh the instance to get the updated value
    await User.reload();
  }
  
  async invalidateUser(username: string) {
    await PendingUser.update(
      { valid: false }, // values to set
      {
        where: { username }, // condition
      },
    );
  }

  async changeOtp(username: string, otp: string) {
    await PendingUser.update(
      { otp: otp }, // values to set
      {
        where: { username, valid: true }, // condition
      },
    );
  }
}

export default new PendingUserService();
