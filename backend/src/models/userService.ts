import User from "./users.js";
import { UserCreationAttributes } from "./users.js";

class UserService {
  async createUser(data: UserCreationAttributes): Promise<User> {
    const user = await User.create(data,{raw:true});
    return user;
  }

  async getUserById(id: number): Promise<User | null> {
    return await User.findByPk(id,{raw:true,attributes: { exclude: ["password"] }});
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await User.findOne({ where: { email },raw:true });
  }

  async getUserByUsername(username: string): Promise<User | null> {
    return await User.findOne({ where: { username },raw:true });
  }

  async updateUser(id: number, data: Partial<UserCreationAttributes>): Promise<User | null> {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.update(data);
    return user;
  }

  async deleteUser(id: number): Promise<boolean> {
    const deletedCount = await User.destroy({ where: { id } });
    return deletedCount > 0;
  }

  async getAllUsers(): Promise<User[]> {
    return await User.findAll();
  }
}

const  userService = new UserService();
export default userService