import express from "express";
import protect from "../middlewares/authMiddleware.js";
import upload from "../configs/multer.js";

import {
  enhanceJobDescription,
  enhanceSummary,
  uploadResumeAI
} from "../controllers/aiControllers.js";

const aiRouter = express.Router();


aiRouter.post("/enhance-pro-sum", protect, enhanceSummary);
aiRouter.post("/enhance-pro-desc", protect, enhanceJobDescription);


aiRouter.post(
  "/upload-resume",
  protect,
  upload.single("file"),
  uploadResumeAI
);

export default aiRouter;