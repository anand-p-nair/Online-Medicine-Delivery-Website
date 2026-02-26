import express from "express";
import { loginUser, registerUser, verifyOTP } from "../controllers/userController.js";

const useRouter = express.Router();

// POST /api/user/register
useRouter.post("/register", registerUser);

// POST /api/user/login
useRouter.post("/login", loginUser);

// POST /api/user/verify-otp
useRouter.post("/verify-otp", verifyOTP);

export default useRouter;
