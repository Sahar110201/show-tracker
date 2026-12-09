import { Router } from "express";
import { register, login, logout, me } from "../controllers/auth.js";
import { requireAuth } from "../middleware/require-auth.js";
import { registerLimiter, loginLimiter } from "../middleware/rate-limit.js";

const router = Router();

// This creates an account and signs the new user in
router.post("/register", registerLimiter, register);

// This signs a user in with their email and password
router.post("/login", loginLimiter, login);

// This signs the user out and removes the session
router.post("/logout", logout);

// This returns the signed-in user, or a 401
router.get("/me", requireAuth, me);

export default router;
