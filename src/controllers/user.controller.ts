import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { generateToken } from "../utils/auth.util";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { RegisterUserDto } from "../dto/user.dto";

const service = new UserService();

export class UserController {
  static async register(req: Request, res: Response) {
    const dto = plainToInstance(RegisterUserDto, req.body);
    const errors = await validate(dto);
    if (errors.length > 0) return res.status(400).json({ errors });

    try {
      const user = await service.register(dto);
      res.json(user);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const user = await service.login(req.body.email, req.body.password);
      const token = generateToken(user.id, user.role);
      res.json({ token });
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }

  static async getUser(req: Request, res: Response) {
    const userId = parseInt(req.params.id);
    const requester = (req as any).user;
    if (requester.role !== "admin" && requester.id !== userId) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const user = await service.getById(userId);
    res.json(user);
  }

  static async getAll(req: Request, res: Response) {
    const users = await service.getAll();
    res.json(users);
  }

  static async blockUser(req: Request, res: Response) {
    const userId = parseInt(req.params.id);
    const requester = (req as any).user;
    if (requester.role !== "admin" && requester.id !== userId) {
      return res.status(403).json({ message: "Forbidden" });
    }
    const user = await service.blockUser(userId);
    res.json({ message: `User ${user.id} blocked` });
  }
}
