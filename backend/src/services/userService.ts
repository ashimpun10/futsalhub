import { Prisma } from "../generated/prisma/client.js";
import prisma from "../lib/prisma.js";

class UserService {
  async createUser(data: Prisma.usersCreateInput) {
    const user = await prisma.users.create({
      data,
    });

    const { password, ...safeUser } = user;
    return safeUser;
  }

  async getUserById(id: number) {
    const user = await prisma.users.findUnique({
      where: { id },
    });

    if (!user) return null;

    const { password, ...safeUser } = user;
    return safeUser;
  }

  async getUserByEmail(email: string) {
    const user = await prisma.users.findUnique({
      where: { email },
    });

    return user;
  }

  async getUserByUsername(username: string) {
    const user = await prisma.users.findUnique({
      where: { username },
    });

    return user;
  }

  async updateUser(id: number, data: Prisma.usersUpdateInput) {
    try {
      const user = await prisma.users.update({
        where: { id },
        data,
      });

      const { password, ...safeUser } = user;
      return safeUser;
    } catch {
      return null;
    }
  }

  async deleteUser(id: number): Promise<boolean> {
    try {
      await prisma.users.delete({
        where: { id },
      });
      return true;
    } catch {
      return false;
    }
  }

  async getAllUsers() {
    const users = await prisma.users.findMany();

    return users.map(({ password, ...user }) => user);
  }
}

const userService = new UserService();
export default userService;