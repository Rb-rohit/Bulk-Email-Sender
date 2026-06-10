import fs from "fs";
import csv from "csv-parser";

import Recipient from "../models/Recipient.js";

export const uploadCSV = async (req, res) => {
  try {
    console.log("FILE:", req.file);

    if (!req.file) {
      return res.status(400).json({message: "No file uploaded",});
    }

    console.log("Path:", req.file.path);
    console.log("Exists:", fs.existsSync(req.file.path));

    const recipients = [];

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (row) => {
        console.log("ROW:", row);

        const email = row.email || row.Email;
        const name = row.name || row.Name;
        const company = row.company || row.Company;

        console.log({email, name, company,});
        
        if (!email || !email.trim()) {
          console.log("SKIPPED ROW:", row);
          return;
        }
          
        recipients.push({
          email: email.trim(),
          name: name?.trim() || "",
          company: company?.trim() || "",
        });
      })
      .on("end", async () => {
        try{
          console.log("FINAL RECIPIENTS:", recipients);
          console.log("TOTAL:", recipients.length);

          const saved = await Recipient.insertMany(recipients);

          res.json({
            success: true,
            count: saved.length,
            recipients: saved,
          });
        } catch(error) {
          console.error("INSERT ERROR:", error);

          res.status(500).json({message: error.message,});
        }
      });
  } catch (error) {
    console.error(error);

    res.status(500).json({message: error.message,});
  }
};

export const getRecipients = async (req, res) => {
    try {
      const recipients =
        await Recipient.find({
          campaignId:
            req.params.campaignId,
        });

      res.json(recipients);
    } catch (error) {
      res.status(500).json({message: error.message,});
    }
  };