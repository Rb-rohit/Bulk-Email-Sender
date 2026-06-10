import { useNavigate } from "react-router-dom";

export default function PreviewPanel({
    recipients = [],
    subject = "",
    body = "",
    fromName = "",
    fromEmail = "",
    trackingEnabled = true,
}) {
    const navigate = useNavigate();
    const recipient = recipients?.[0];

    const replaceVariables = (text) => {
        if (!recipient) return text;

        return text
            .replace(/{{name}}/gi, recipient.name || "")
            .replace(/{{email}}/gi, recipient.email || "")
            .replace(/{{company}}/gi, recipient.company || "Your Company");
        };

    const previewSubject = replaceVariables(subject);
    const previewBody = replaceVariables(body);

    return (
        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
        
            <h2 className="text-lg font-semibold text-lime-400 mb-4">
                Email Preview
            </h2>

            {/* Recipient Selector */}
            <div className="mb-4">
                <label className="text-sm text-zinc-400 block mb-2">
                    Preview Recipient
                </label>

                <select className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white">
                    {recipients?.length > 0 ? (
                        recipients?.map((user, index) => (
                            <option key={index}>
                                {user.name} ({user.email})
                            </option>
                        ))
                    ) : (
                            <option>No recipients available</option>
                        )}
                </select>
            </div>

            {/* Email Device */}
            <div className="border border-zinc-700 rounded-xl overflow-hidden">
                {/* Browser Header */}
                <div className="bg-zinc-800 flex items-center gap-2 px-4 py-3 border-b border-zinc-700">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>

                    <div className="flex-1 bg-zinc-900 rounded px-3 py-1 text-xs text-zinc-400 ml-4">
                        Mail Preview
                    </div>
                </div>

                {/* Email Content */}
                <div className="p-6 bg-zinc-950">
                    {/* Header */}
                    <div className="border-b border-zinc-800 pb-4 mb-4">
                        <div className="grid grid-cols-[80px_1fr] gap-y-2 text-sm">
                            <span className="text-zinc-500">From</span>
                            <span>
                                {fromName || "Sender"} &lt;
                                {fromEmail || "sender@example.com"}&gt;
                            </span>

                            <span className="text-zinc-500">To</span>
                            <span>
                                {recipient
                                    ? `${recipient.name} <${recipient.email}>`
                                    : "-"}
                            </span>

                            <span className="text-zinc-500">Subject</span>
                            <span>{previewSubject || "(No Subject)"}</span>
                        </div>
                    </div>

                    {/* Subject */}
                    <h1 className="text-2xl font-bold mb-4">
                        {previewSubject || "(No Subject)"}
                    </h1>

                    {/* Body */}
                    <div className="whitespace-pre-wrap text-zinc-300 leading-relaxed">
                        {previewBody || "Email content will appear here..."}
                    </div>

                    {/* Tracking Notice */}
                    {trackingEnabled && (
                        <div className="mt-6 border-t border-zinc-800 pt-4 text-xs text-zinc-500">
                            🔍 Open Tracking Enabled • Click Tracking Enabled
                        </div>
                    )}
                </div>
            </div>

            {/* Continue Button */}
            <button onClick={() => navigate("/dashboard/send")} className="w-full mt-6 bg-lime-400 hover:bg-lime-300 text-black font-semibold py-3 rounded-lg transition">
                Continue to Send →
            </button>
        </div>
    );
}