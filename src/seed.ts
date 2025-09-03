import { AppDataSource } from "./data-source";
import { User } from "./entities/user.entity";
import { hashPassword } from "./utils/auth.util";

async function seed() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(User);

  const adminExists = await repo.findOne({ where: { email: "admin@test.com" } });
  if (!adminExists) {
    const admin = repo.create({
      fullName: "Admin User",
      birthDate: "1990-01-01",
      email: "admin@test.com",
      password: await hashPassword("admin123"),
      role: "admin",
      status: "active"
    });
    await repo.save(admin);
    console.log("Admin created");
  }

  process.exit();
}

seed();
