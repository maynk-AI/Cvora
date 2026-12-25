import express from "express";
import protect from "../middlewares/authMiddleware.js";
import upload from "../configs/multer.js";

import {
  createResumes,
  deleteResume,
  getPublicResumeById,
  getResumeById,
  updateResume,
} from "../controllers/resumeController.js";

const router = express.Router();

router.post("/create", protect, createResumes);
router.put("/update",protect,upload.single("image"),updateResume);
router.delete("/delete/:resumeId", protect, deleteResume);
router.get("/get/:resumeId", protect, getResumeById);
router.get("/public/:resumeId", getPublicResumeById);

export default router;