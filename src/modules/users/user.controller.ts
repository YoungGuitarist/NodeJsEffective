import { Request, Response } from "express";
import { userService } from "./user.service";
import jwt from "jsonwebtoken";
import { AuthRequest } from "../../middkeware/auth.middleware";
import * as dotenv from "dotenv";

dotenv.config();

export class UserController {
  async register(req: Request, res: Response) {
    try {
      const { fullName, birthDate, email, password } = req.body;
      const user = await userService.register(fullName, birthDate, email, password);
      delete user.password;
      return res.json(user);
    } catch (err: any) {
      return res.status(400).json({ message: err.message });
    }
  }

  async login(req: Request, res: Response) {
    const { email, password } = req.body;
    const user = await userService.getUserByEmail(email);
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const match = await require("bcrypt").compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: "7d" });
    return res.json({ token });
  }

  async getMe(req: AuthRequest, res: Response) {
    const id = Number(req.params.id);
    if (req.user!.role !== "admin" && req.user!.id !== id)
      return res.status(403).json({ message: "Forbidden" });

    const user = await userService.getUserById(id);
    delete user.password;
    return res.json(user);
  }

  async getAll(req: AuthRequest, res: Response) {
    const users = await userService.getAllUsers();
    users.forEach((u: any) => delete u.password);
    return res.json(users);
  }

  async block(req: AuthRequest, res: Response) {
    const id = Number(req.params.id);
    if (req.user!.role !== "admin" && req.user!.id !== id)
      return res.status(403).json({ message: "Forbidden" });

    const blocked = await userService.blockUser(id);
    delete blocked.password;
    return res.json(blocked);
  }
}

export const userController = new UserController();
