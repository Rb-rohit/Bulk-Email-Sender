import { useNavigate } from "react-router-dom";

export default function EmailForm({
  emailData,
  setEmailData,
}) {
    const navigate = useNavigate();
  return (
    <div className="bg-zinc-900 p-5 rounded-xl">
      <h2 className="mb-4 text-lime-400">
        Email Content
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label>From Name</label>
          <input
            type="text"
            value={emailData.fromName}
            onChange={(e) =>
              setEmailData({
                ...emailData,
                fromName: e.target.value,
              })
            }
            className="w-full p-3 rounded bg-zinc-800"
          />
        </div>

        <div>
          <label>From Email</label>
          <input
            type="email"
            value={emailData.fromEmail}
            onChange={(e) =>
              setEmailData({
                ...emailData,
                fromEmail: e.target.value,
              })
            }
            className="w-full p-3 rounded bg-zinc-800"
          />
        </div>
      </div>

      <div className="mt-4">
        <label>Subject</label>
        <input
          type="text"
          value={emailData.subject}
          onChange={(e) =>
            setEmailData({
              ...emailData,
              subject: e.target.value,
            })
          }
          className="w-full p-3 rounded bg-zinc-800"
        />
      </div>

      <div className="mt-4">
        <label>Body</label>
        <textarea
          rows="8"
          value={emailData.body}
          onChange={(e) =>
            setEmailData({
              ...emailData,
              body: e.target.value,
            })
          }
          className="w-full p-3 rounded bg-zinc-800"
        />

        <button
        onClick={() => navigate("/dashboard/preview")}
        className="w-full bg-lime-400 text-black py-3 rounded-lg mt-4"
      >
        Preview Before Sending →
      </button>
      </div>
    </div>
  );
}