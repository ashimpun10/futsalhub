import RefreshToken from "./refreshToken";
import { RefreshTokenCreationAttributes } from "./refreshToken";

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
}

export default new RefreshTokenService();