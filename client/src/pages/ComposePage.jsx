import RecipientInput from "../components/RecipientInput";
import EmailForm from "../components/EmailForm";
import { useEmail } from "../context/EmailContext";

export default function ComposePage() {
  const {
    recipients,
    setRecipients,
    emailData,
    setEmailData,
  } = useEmail();

  return (
    <>
      <RecipientInput
        recipients={recipients}
        setRecipients={setRecipients}
      />

      <EmailForm
        emailData={emailData}
        setEmailData={setEmailData}
      />
    </>
  );
}