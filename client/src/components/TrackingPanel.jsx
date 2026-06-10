import { useEffect } from "react";
import { useEmail } from "../context/EmailContext";
import axios from "axios";


export default function TrackingPanel() {

  const {
    tracking,
    setTracking,
    campaignId,
  } = useEmail();

  useEffect(() => {
    const loadTracking =
      async () => {
        const res =
          await axios.get(
            `http://localhost:5000/api/tracking/campaign/${campaignId}`
          );

        setTracking(res.data);
      };

    if (campaignId) {
      loadTracking();
    }
  }, [campaignId]);

  return (
    <div className="bg-zinc-900 p-5 rounded-xl">
      <h2 className="text-lime-400 mb-6 text-xl font-semibold">
        Email Tracking
      </h2>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-zinc-800 p-4 rounded-lg">
          <h3 className="text-zinc-400 text-sm">Delivered</h3>
          <p className="text-3xl font-bold mt-2">
            {tracking.delivered}
          </p>
        </div>

        <div className="bg-zinc-800 p-4 rounded-lg">
          <h3 className="text-zinc-400 text-sm">Opens</h3>
          <p className="text-3xl font-bold mt-2">
            {tracking.opens}
          </p>
        </div>

        <div className="bg-zinc-800 p-4 rounded-lg">
          <h3 className="text-zinc-400 text-sm">Clicks</h3>
          <p className="text-3xl font-bold mt-2">
            {tracking.clicks}
          </p>
        </div>

        <div className="bg-zinc-800 p-4 rounded-lg">
          <h3 className="text-zinc-400 text-sm">Bounces</h3>
          <p className="text-3xl font-bold mt-2">
            {tracking.bounces}
          </p>
        </div>
      </div>
    </div>
  );
}