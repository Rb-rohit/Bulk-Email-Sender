import Campaign from "../models/Campaign.js";


import transporter from "../services/mailService.js";

import {replaceVariables} from "../utils/templateHelper.js";

export const createCampaign = async (req, res) => {
  try {
    const {
      fromName,
      fromEmail,
      subject,
      body,
      recipients,
    } = req.body;

    const campaign =
      await Campaign.create({
        userId: req.user._id,

        fromName,
        fromEmail,

        subject,
        body,

        recipients,

        totalRecipients:
          recipients.length,
      });

    res.status(201).json(campaign);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find({
        userId: req.user._id,
      }).sort({
        createdAt: -1,
      });

    res.json(campaigns);
  } catch (error) {
    res.status(500).json({message: error.message,});
  }
};

export const getCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({message:"Campaign not found",});
    }

    res.json(campaign);
  } catch (error) {
    res.status(500).json({message: error.message,});
  }
};

export const deleteCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({message: "Campaign not found",});
    }

    await campaign.deleteOne();

    res.json({message: "Campaign deleted",});
  } catch (error) {
    res.status(500).json({message: error.message,});
  }
};

export const sendCampaign = async (req, res) => {
    try {
      const campaign = await Campaign.findById(req.params.id);

      if (!campaign) {
        return res.status(404).json({message: "Campaign not found",});
      }

      let delivered = 0;

      for (const recipient of campaign.recipients) {
        const subject = replaceVariables(
          campaign.subject,
          recipient
        );

        let body = replaceVariables(
          campaign.body,
          recipient
        );

        // Open tracking pixel
        const trackingPixel = `
          <img
            src="http://localhost:5000/api/tracking/open/${campaign._id}/${recipient._id}"
            width="1"
            height="1"
            style="display:none"
          />
        `;

        body += trackingPixel;

        try {
          await transporter.sendMail({
            from: `${campaign.fromName} <${campaign.fromEmail}>`,
            to: recipient.email,
            subject,
            html: body,
        });

        delivered++;

        } catch (error) {
          console.log(
            recipient.email,
            error.message
          );

          campaign.bounces = (campaign.bounces || 0) + 1;
        }
      }
      campaign.delivered = delivered;

      campaign.status = "sent";

      await campaign.save();

      res.json({
        success: true,
        delivered,
      });
    } catch (error) {
      res.status(500).json({message: error.message,});
    }
  };