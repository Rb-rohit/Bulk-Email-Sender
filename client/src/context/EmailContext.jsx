import { createContext, useContext, useState } from "react";

const EmailContext = createContext();

export const EmailProvider = ({ children }) => {
  const [recipients, setRecipients] = useState([]);

  const [emailData, setEmailData] = useState({
    fromName: "",
    fromEmail: "",
    subject: "",
    body: "",
  });

  const [tracking, setTracking] = useState({
    delivered: 0,
    opens: 0,
    clicks: 0,
    bounces: 0,
  });

  return (
    <EmailContext.Provider
      value={{
        recipients,
        setRecipients,
        emailData,
        setEmailData,
        tracking,
        setTracking,
      }}
    >
      {children}
    </EmailContext.Provider>
  );
};

export const useEmail = () => useContext(EmailContext);
