import PendingUser from "./pendingusers";
import { PendingUserCreationAttributes } from "./pendingusers";

class PendingUserService {
  // Create a new pending user
  async createPendingUser(data: PendingUserCreationAttributes): Promise<PendingUser> {
    const pendingUser = await PendingUser.create(data,{raw:true});
    return pendingUser;
  }

  async getPendingUserByEmail(email: string): Promise<PendingUser | null> {
      return await PendingUser.findOne({ where: { email }, raw: true });
    }   

    async getPendingUserByUsername(username: string): Promise<PendingUser | null> {
      return await PendingUser.findOne({ where: { username }, raw: true });
    }   

    async deletePendingUser(id: number): Promise<boolean> {
      const deletedCount = await PendingUser.destroy({ where: { id } });
      return deletedCount > 0;
    }   

    async updatePendingUser(id: number, data: Partial<PendingUserCreationAttributes>): Promise<PendingUser | null> {
      const pendingUser = await PendingUser.findByPk(id);
      if (!pendingUser) return null;
      await pendingUser.update(data);
      return pendingUser;
    }

}

export default new PendingUserService;