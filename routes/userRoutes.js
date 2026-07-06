import express from "express";
import { getProfile ,updateProfile, toggleFollowUser, updateBio,updateUsername,updateProfileImage } from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";
import {uploadProfileImage} from "../controllers/userController.js";


const router = express.Router();
router.get("/me", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.post("/:id/follow",protect,toggleFollowUser)
router.put("/bio", protect, updateBio);
router.put("/update-username",protect,updateUsername);
router.put("/profile-image", protect, updateProfileImage);
router.post("/upload-profile",protect,upload.single("image"),uploadProfileImage);
export default router;