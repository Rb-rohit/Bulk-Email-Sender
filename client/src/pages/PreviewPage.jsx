import PreviewPanel from "../components/PreviewPanel";
import { useEmail } from "../context/EmailContext";


export default function PreviewPage() {
  const { recipients, emailData } = useEmail();

  return (
    <PreviewPanel
      recipients={recipients}
      subject={emailData.subject}
      body={emailData.body}
      fromName={emailData.fromName}
      fromEmail={emailData.fromEmail}
    />
  );
}