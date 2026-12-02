import express from "express";
import { getPostById, getPosts } from "../controllers/postController.js";

const router = express.Router();

// Public routes: visitors can only read posts.
router.get("/", getPosts);
router.get("/:id", getPostById);

export default router;
