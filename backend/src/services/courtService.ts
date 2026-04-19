import { Prisma } from "../generated/prisma/client.js";
import prisma from "../lib/prisma.js";

const CourtService = {
  async getAllCourts() {
    return await prisma.courts.findMany();
  },

  async findById(id: number) {
    return await prisma.courts.findUnique({
      where: { id },
    });
  },

  async findByRating(rating: number) {
    return await prisma.courts.findFirst({
      where: { rating },
    });
  },

  async findByAddress(address: string) {
    return await prisma.courts.findFirst({
      where: { address },
    });
  },

  async findByRate(rate: number) {
    return await prisma.courts.findFirst({
      where: { rate },
    });
  },

  async createCourt(courtsData: Prisma.courtsCreateInput) {
    try {
      return await prisma.courts.create({
        data: courtsData,
      });
    } catch (error) {
      console.error("Failed to create courts:", error);
      throw error;
    }
  },
};

export default CourtService;