import express from "express";

import {
  createCampaign,
  getCampaigns,
  getCampaign,
  deleteCampaign,
  sendCampaign,
} from "../controllers/campaignController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createCampaign);

router.get("/", protect, getCampaigns);

router.get("/:id", protect, getCampaign);

router.delete("/:id", protect, deleteCampaign);

router.post("/:id/send", protect, sendCampaign);

export default router;
