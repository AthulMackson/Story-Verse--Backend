import express from "express";
import { getProfile ,updateProfile, toggleFollowUser } from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";


const router = express.Router();

router.get("/me", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.post("/:id/follow",protect,toggleFollowUser)
export default router;