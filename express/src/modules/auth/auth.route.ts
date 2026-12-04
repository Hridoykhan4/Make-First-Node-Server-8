import { Router } from "express";
import { authController } from "./auth.controlller";

const router = Router();
router.post('/login', authController.loginUser )
router.post('/refresh-token', authController.generateToken)

export const authRoute = router