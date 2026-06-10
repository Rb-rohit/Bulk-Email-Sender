export const replaceVariables = (
  text,
  recipient
) => {
  return text
    .replace(
      /{{name}}/gi,
      recipient.name || ""
    )
    .replace(
      /{{email}}/gi,
      recipient.email || ""
    )
    .replace(
      /{{company}}/gi,
      recipient.company || ""
    );
};