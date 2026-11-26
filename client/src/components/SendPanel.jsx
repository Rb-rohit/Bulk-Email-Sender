import { useEmail } from "../context/EmailContext";
import axios from "axios";

export default function SendPanel() {
  const { recipients, emailData, setTracking } = useEmail();

  const handleSend = async () => {
    try {
      const token = localStorage.getItem("token");

      // Create Campaign
      const campaignRes = await axios.post(
        "http://localhost:5000/api/campaigns",
        {
          ...emailData,
          recipients,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const campaignId = campaignRes.data._id;

      // Send Emails
      const sendRes = await axios.post(
        `http://localhost:5000/api/campaigns/${campaignId}/send`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setTracking({
        delivered: sendRes.data.delivered,
        opens: sendRes.data.opens,
        clicks: sendRes.data.clicks,
        bounces: sendRes.data.bounces,
      });

      alert(`${sendRes.data.delivered} emails sent successfully`);
    } catch (error) {
      console.error(error);
      alert("Failed to send emails");
    }
  };

  return (
    <div className="bg-zinc-900 p-5 rounded-xl">
      <h2 className="text-lime-400 mb-4">Send Campaign</h2>

      <div className="space-y-2 mb-4">
        <p>
          <strong>From:</strong> {emailData.fromName}
        </p>
        <p>
          <strong>Email:</strong> {emailData.fromEmail}
        </p>
        <p>
          <strong>Subject:</strong> {emailData.subject}
        </p>
        <p>
          <strong>Total Recipients:</strong> {recipients.length}
        </p>
      </div>

      <button
        onClick={handleSend}
        className="w-full mt-4 bg-lime-400 text-black py-3 rounded-lg font-semibold"
      >
        Send Emails
      </button>
    </div>
  );
}
