import { Prisma } from "../generated/prisma/client.js";
import prisma from "../lib/prisma.js";

class PendingUserService {

  async createPendingUser(
    data: Prisma.pending_usersCreateInput
  ) {
    return await prisma.pending_users.create({
      data,
    });
  }

  
  async getPendingUserByEmail(email: string) {
    return await prisma.pending_users.findFirst({
      where: { email },
    });
  }

  
  async getPendingUserByUsername(username: string) {
    return await prisma.pending_users.findFirst({
      where: { username },
    });
  }

  
  async deletePendingUser(id: number): Promise<boolean> {
    try {
      await prisma.pending_users.delete({
        where: { id },
      });
      return true;
    } catch {
      return false;
    }
  }

  
  async updatePendingUser(
    id: number,
    data: Prisma.pending_usersUpdateInput
  ) {
    try {
      return await prisma.pending_users.update({
        where: { id },
        data,
      });
    } catch {
      return null;
    }
  }

  
  async getValidPendingUser(username: string) {
    return await prisma.pending_users.findFirst({
      where: {
        username,
        valid: true,
      },
    });
  }

  
  async incrementAttempt(username: string) {
    const user = await prisma.pending_users.findFirst({
      where: {
        username,
        valid: true,
      },
    });

    if (!user) {
      throw new Error("Pending user not found or not valid");
    }

    await prisma.pending_users.update({
      where: { id: user.id },
      data: {
        attempts: {
          increment: 1, 
        },
      },
    });
  }

  
  async invalidateUser(username: string) {
    await prisma.pending_users.updateMany({
      where: { username },
      data: { valid: false },
    });
  }

  
  async changeOtp(username: string, otp: string) {
    await prisma.pending_users.updateMany({
      where: {
        username,
        valid: true,
      },
      data: {
        otp,
      },
    });
  }
}

export default new PendingUserService();