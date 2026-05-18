import express from "express";
import { createStory,
    getStories,
    getMyStories,
    getStoryById,
    deleteStory,
    updateStory,
    toggleLike,
    addComment,
    getComments }
     from "../controllers/storyController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createStory);
router.get("/", getStories);
router.get("/my",protect,getMyStories)
router.get("/:id", getStoryById);
router.delete("/:id", protect, deleteStory);
router.put("/:id",protect,updateStory);
router.post("/:id/like", protect, toggleLike);
router.post("/:id/comment", protect, addComment);
router.get("/:id/comments", getComments);

export default router;