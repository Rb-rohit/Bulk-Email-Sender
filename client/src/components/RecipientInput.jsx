import { useState } from "react";
import axios from "axios";

export default function RecipientInput({
    recipients,
    setRecipients,
}) {
    const [email, setEmail] = useState("");
    const [csvHint, setCsvHint] = useState("");

    const addEmail = () => {
        if (!email) return;

        setRecipients([
            ...recipients,
            {
                email,
                name: email.split("@")[0],
            },
        ]);

        setEmail("");
    };

    const handleCSVUpload = async (e) => {
        const file = e.target.files[0];

            if (!file) return;
try{
    const formData =
    new FormData();

    formData.append(
        "file",
        file
    );

    const res =
        await axios.post(
            "http://localhost:5000/api/recipients/upload",
            formData
        );

    console.log(res.data);
} catch (error) {
    console.error(error);
    alert("CSV upload failed");
    return;
}
        

        const reader = new FileReader();

        reader.onload = (event) => {
            const text = event.target.result;
            const lines = text.split("\n").slice(1);

            let added = 0;
            const newRecipients = [...recipients];

            lines.forEach((line) => {
                const cols = line.split(",");

                const email = cols[0]?.trim().replace(/"/g, "");
                const name =
                    cols[1]?.trim().replace(/"/g, "") ||
                    email?.split("@")[0];

                if (
                    email &&
                    email.includes("@") &&
                    !newRecipients.find((r) => r.email === email)
                ) {
                    newRecipients.push({
                        email,
                        name,
                    });
                    added++;
                }
            });

            setRecipients(newRecipients);
            setCsvHint(`${added} recipients imported`);
        };
        reader.readAsText(file);
    };

    return (
        <div className="bg-zinc-900 p-5 rounded-xl mb-5">
            <h2 className="mb-4 text-lime-400">
                Recipients
            </h2>

            <div className="flex gap-2">
                <input
                    type="email"
                    placeholder="Enter Email"
                    className="flex-1 p-3 rounded bg-zinc-800"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button
                    onClick={addEmail}
                    className="bg-lime-400 text-black px-5 rounded"
                >
                    Add
                </button>
            </div>

            <div className="flex gap-3 mt-3">
            {/* CSV Import */}
                <div className="flex items-center gap-3 mb-4">
                    <label className="cursor-pointer bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg text-sm border border-zinc-700">
                        ↑ Import CSV
                        <input
                            type="file"
                            accept=".csv"
                            onChange={handleCSVUpload}
                            className="hidden"
                        />
                    </label>

                    <span className="text-xs text-zinc-400">
                        {csvHint}
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
                {recipients.map((item, index) => (
                    <span
                        key={index}
                        className="bg-zinc-800 px-3 py-1 rounded-full"
                    >
                        {item.email}
                    </span>
                ))}
            </div>
        </div>
    );
}