import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadCSV,
  getRecipients,
} from "../controllers/recipientController.js";

const router = express.Router();

router.post("/upload", upload.single("file"), uploadCSV);

router.get("/:campaignId", getRecipients);

export default router;
