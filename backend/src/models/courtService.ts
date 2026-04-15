import courtModel from "./courts.js";
import { CourtCreationAttributes as CourtInput } from "./courts.js";


const CourtService = {
  getAllCourts: async () => {
    return await courtModel.findAll({raw:true});
  },
  async findById(id: number) {
    return await courtModel.findByPk(id);
  },
  async findByRating(rating: number) {
    return await courtModel.findOne({where: {rating}});
  },
  async findByAddress(address: string) {
    return await courtModel.findOne({where:{address}})
  },
  async findByRate(rate: number) {
    return await courtModel.findOne({where:{rate}})
  },
  async createCourt(courtData: CourtInput) {
  try {
    return await courtModel.create(courtData);
  } catch (error) {
    console.error("Failed to create court:", error);
    throw error;
  }
}

}

export default CourtService;