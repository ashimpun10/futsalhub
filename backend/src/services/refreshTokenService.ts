import { Prisma } from "../generated/prisma/client.js";
import prisma from "../lib/prisma.js";

class RefreshTokenService {
  async createRefreshToken(data: Prisma.refresh_tokensCreateInput) {
    return await prisma.refresh_tokens.create({
      data,
    });
  }

  async deleteUser(id: string): Promise<boolean> {
    try {
      await prisma.refresh_tokens.delete({
        where: { id },
      });
      return true;
    } catch {
      return false;
    }
  }

  async getRefreshTokenByToken(token: string) {
    return await prisma.refresh_tokens.findFirst({
      where: {
        token,
        revoked: false,
      },
    });
  }

  async replaceToken(token: string, oldToken: string): Promise<void> {
    await prisma.refresh_tokens.updateMany({
      where: { token: oldToken },
      data: {
        replacedbytoken: token,
      },
    });
  }

  async revokeToken(token: string): Promise<void> {
    await prisma.refresh_tokens.updateMany({
      where: { token },
      data: {
        revoked: true,
      },
    });
  }

  async cleanupExpiredRevokedTokens(): Promise<number> {
    const result = await prisma.refresh_tokens.deleteMany({
      where: {
        OR: [
          { revoked: true },
          {
            expiresat: {
              lt: new Date(),
            },
          },
        ],
      },
    });

    return result.count;
  }
}

export default new RefreshTokenService();