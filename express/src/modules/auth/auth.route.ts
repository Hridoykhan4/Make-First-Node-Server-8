import { Router } from "express";
import { authController } from "./auth.controlller";

const router = Router();
router.post('/login', authController.loginUser )

export const authRoute = router