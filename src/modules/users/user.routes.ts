import { Router } from "express";
import { userController } from "./user.controller";
import { requireAdmin } from "../../middkeware/role.middleware";
import { authMiddleware } from "../../middkeware/auth.middleware";

const router = Router();

router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/:id", authMiddleware, userController.getMe);
router.get("/", authMiddleware, requireAdmin, userController.getAll);
router.post("/:id/block", authMiddleware, userController.block);

export default router;
