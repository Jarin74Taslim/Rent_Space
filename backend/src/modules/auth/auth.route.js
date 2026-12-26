import { Router } from "express";
import { loginuser, register } from "./auth.controller.js";

const router = Router();
router.post("/register" ,register)

router.post("/loginuser" ,loginuser)

export default router;