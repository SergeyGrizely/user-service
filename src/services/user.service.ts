import { AppDataSource } from "../data-source";
import { User } from "../entities/user.entity";
import { hashPassword, comparePassword } from "../utils/auth.util";

export class UserService {
  private repo = AppDataSource.getRepository(User);

  async register(userData: Partial<User>) {
    const existing = await this.repo.findOne({ where: { email: userData.email } });
    if (existing) throw new Error("Email already exists");

    const hashed = await hashPassword(userData.password!);
    const user = this.repo.create({ ...userData, password: hashed });
    return this.repo.save(user);
  }

  async login(email: string, password: string) {
    const user = await this.repo.findOne({ where: { email } });
    if (!user) throw new Error("User not found");

    const match = await comparePassword(password, user.password);
    if (!match) throw new Error("Incorrect password");

    return user;
  }

  async getById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  async getAll() {
    return this.repo.find();
  }

  async blockUser(id: number) {
    const user = await this.getById(id);
    if (!user) throw new Error("User not found");
    user.status = "blocked";
    return this.repo.save(user);
  }
}
