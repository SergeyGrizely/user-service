import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/register", UserController.register);
router.post("/login", UserController.login);
router.get("/:id", authMiddleware(), UserController.getUser);
router.get("/", authMiddleware(["admin"]), UserController.getAll);
router.patch("/block/:id", authMiddleware(), UserController.blockUser);

export default router;
