import prisma from "@/lib/prisma.js";

export const courtsService = {
  async getAllCourts() {
    return prisma.courts.findMany();
  },
};
