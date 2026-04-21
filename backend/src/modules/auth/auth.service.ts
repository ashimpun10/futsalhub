import type { Prisma } from "@/generated/prisma/client.js";
import prisma from "@/lib/prisma.js";

export type SafeUser = Omit<Prisma.usersGetPayload<{}>, "password">;

const stripPassword = <T extends { password: string }>(
  user: T,
): Omit<T, "password"> => {
  const { password: _password, ...safeUser } = user;
  return safeUser;
};

export const authService = {
  getUserByUsername(username: string) {
    return prisma.users.findUnique({ where: { username } });
  },

  async getUserById(id: number): Promise<SafeUser | null> {
    const user = await prisma.users.findUnique({ where: { id } });
    return user ? stripPassword(user) : null;
  },

  async createUser(data: Prisma.usersCreateInput): Promise<SafeUser> {
    return stripPassword(await prisma.users.create({ data }));
  },

  createPendingUser(data: Prisma.pending_usersCreateInput) {
    return prisma.pending_users.create({ data });
  },

  getValidPendingUser(username: string) {
    return prisma.pending_users.findFirst({
      where: { username, valid: true },
    });
  },

  async incrementAttempt(id: number, maxAttempts: number): Promise<boolean> {
    const result = await prisma.pending_users.updateMany({
      where: { id, valid: true, attempts: { lt: maxAttempts } },
      data: { attempts: { increment: 1 } },
    });
    return result.count === 1;
  },

  async invalidateUser(username: string): Promise<void> {
    await prisma.pending_users.updateMany({
      where: { username },
      data: { valid: false },
    });
  },

  async changeOtp(username: string, otp: string, expire: Date): Promise<void> {
    await prisma.pending_users.updateMany({
      where: { username, valid: true },
      data: { otp, expire },
    });
  },

  createRefreshToken(data: Prisma.refresh_tokensCreateInput) {
    return prisma.refresh_tokens.create({ data });
  },

  // Looks up by hash and includes revoked rows, so reuse can be detected.
  getRefreshTokenByHash(tokenHash: string) {
    return prisma.refresh_tokens.findFirst({ where: { token: tokenHash } });
  },

  async replaceToken(
    newTokenHash: string,
    oldTokenHash: string,
  ): Promise<void> {
    await prisma.refresh_tokens.updateMany({
      where: { token: oldTokenHash },
      data: { replacedbytoken: newTokenHash },
    });
  },

  // Returns how many rows were revoked: 0 means it was already revoked.
  async revokeToken(tokenHash: string): Promise<number> {
    const result = await prisma.refresh_tokens.updateMany({
      where: { token: tokenHash, revoked: false },
      data: { revoked: true },
    });
    return result.count;
  },

  async revokeAllUserTokens(userid: number): Promise<void> {
    await prisma.refresh_tokens.updateMany({
      where: { userid, revoked: false },
      data: { revoked: true },
    });
  },

  async cleanupExpiredTokens(): Promise<number> {
    // Retain unexpired revoked rows so replay detection can revoke the token chain.
    const result = await prisma.refresh_tokens.deleteMany({
      where: { expiresat: { lt: new Date() } },
    });

    return result.count;
  },
};
