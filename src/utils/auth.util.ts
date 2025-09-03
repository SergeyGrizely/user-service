import * as bcrypt from "bcrypt";
import * as jwt from "jsonwebtoken";
import * as dotenv from "dotenv";
dotenv.config();

const SECRET = process.env.JWT_SECRET!;

export const hashPassword = (password: string) => bcrypt.hash(password, 10);
export const comparePassword = (password: string, hash: string) => bcrypt.compare(password, hash);
export const generateToken = (userId: number, role: string) =>
  jwt.sign({ id: userId, role }, SECRET, { expiresIn: "1h" });
export const verifyToken = (token: string) => jwt.verify(token, SECRET);
