import { Op } from "sequelize";
import RefreshToken from "./refreshToken.js";
import { RefreshTokenCreationAttributes } from "./refreshToken.js";

class RefreshTokenService {
  async createRefreshToken(data: RefreshTokenCreationAttributes): Promise<RefreshToken> {
    return await RefreshToken.create(data);
  }
   async deleteUser(id: number): Promise<boolean> {
    const deletedCount = await RefreshToken.destroy({ where: { id } });
    return deletedCount > 0;
  }
  async getRefreshTokenByToken(token: string): Promise<RefreshToken | null> {
    return await RefreshToken.findOne({ where: { token , revoked: false },raw:true });
  }

  async replaceToken(token: string,oldToken: string): Promise<void> {
      await RefreshToken.update(
        { replacedbytoken: token }, // values to set
        {
          where: { token: oldToken }, // condition
        },
      );
    }

    async revokeToken(token: string, ): Promise<void> {
      await RefreshToken.update(
        { revoked: true }, // values to set
        {
          where: { token }, // condition
        },
      );
    }

    async cleanupExpiredRevokedTokens(): Promise<number> {
    const deleted:number=await RefreshToken.destroy({
      where: {
        [Op.or]: [
          { revoked: true },
          { expiresat: { [Op.lt]: new Date() } } 
        ]
      },
      
      
    });
    return deleted;
  }

}



export default new RefreshTokenService();