import express from "express";

import {
  trackOpen,
  trackClick,
  getTracking,
} from "../controllers/trackingController.js";

const router = express.Router();

router.get("/open/:campaignId/:recipientId", trackOpen);

router.get("/click/:campaignId/:recipientId", trackClick);

router.get("/campaign/:id", getTracking);

export default router;
