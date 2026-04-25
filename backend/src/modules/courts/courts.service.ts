import prisma from "@/lib/prisma.js";
import type { Prisma } from "@/generated/prisma/client.js";

export const courtsService = {
  async getAllCourts() {
    return prisma.courts.findMany();
  },

  async getCourtById(id: number) {
    return prisma.courts.findUnique({ where: { id } });
  },

  async createCourt(data: Prisma.courtsUncheckedCreateInput) {
    return prisma.courts.create({ data });
  },

  async updateCourt(id: number, data: Prisma.courtsUncheckedUpdateInput) {
    return prisma.courts.update({ where: { id }, data });
  },

  async deleteCourt(id: number) {
    return prisma.courts.delete({ where: { id } });
  },
};
