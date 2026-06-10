import Campaign from "../models/Campaign.js";
import Recipient from "../models/Recipient.js";

export const trackOpen = async (req, res) => {
  try {
    const {
      campaignId,
      recipientId,
    } = req.params;

    const recipient = await Recipient.findById(recipientId);

    if (recipient && !recipient.opened) {
      recipient.opened = true;

      await recipient.save();

      await Campaign.findByIdAndUpdate(
        campaignId,
        {
          $inc: {
            opens: 1,
          },
        }
      );
    }
    

    const pixel =
      Buffer.from(
        "R0lGODlhAQABAPAAAP///wAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==",
        "base64"
      );

    res.writeHead(200, {
      "Content-Type": "image/gif",
      "Content-Length":
        pixel.length,
    });

    res.end(pixel);
  } catch (error) {
    res.status(500).send();
  }
};

export const trackClick = async (req, res) => {
  try {
    const {campaignId, recipientId,} = req.params;

    const { url } = req.query;

    const recipient = await Recipient.findById(recipientId);

    if (recipient && !recipient.clicked) {
      recipient.clicked = true;

      await recipient.save();

      await Campaign.findByIdAndUpdate(
        campaignId,
        {
          $inc: {
            clicks: 1,
          },
        }
      );
    }

    res.redirect(url);
  } catch (error) {
    res.status(500).send();
  }
};

export const getTracking = async (req, res) => {
    try {
      const campaign = await Campaign.findById(req.params.id);

      res.json({
        delivered: campaign.delivered,
        opens: campaign.opens,
        clicks: campaign.clicks,
        bounces: campaign.bounces,
      });
    } catch (error) {
      res.status(500).json({message: error.message,});
    }
  };