import { useEffect, useState } from "react";

import axios from "axios";

export default function CampaignHistoryPage() {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/campaigns", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCampaigns(res.data);
    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        alert("Please login again");
      }
    }
  };

  return (
    <div className="bg-zinc-900 p-5 rounded-xl">
      <h2 className="text-lime-400 text-xl font-semibold mb-4">
        Campaign History
      </h2>

      <div className="w-full overflow-x-auto">
        <table className="w-full table-auto border-collapse text-zinc-300">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400 text-sm">
              {/* text-left aligns the headers perfectly with the data columns below */}
              <th className="text-left pb-3 font-medium">Subject</th>
              <th className="text-left pb-3 font-medium">Recipients</th>
              <th className="text-left pb-3 font-medium">Date</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-800/50 text-sm">
            {campaigns.map((campaign) => (
              <tr
                key={campaign._id}
                className="hover:bg-zinc-800/30 transition-colors"
              >
                <td className="py-3 pr-4 font-medium text-zinc-100">
                  {campaign.subject}
                </td>
                <td className="py-3 pr-4">
                  {campaign.totalRecipients.toLocaleString()}
                </td>
                <td className="py-3 whitespace-nowrap text-zinc-400">
                  {new Date(campaign.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
