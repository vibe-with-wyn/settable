import { render } from "@react-email/components";

import { sendBrevoEmail } from "./brevo";

interface EmailPayload {
  from?: string;
  to: string;
  subject: string;
  text: string;
  react?: React.ReactElement;
}

export const sendEmail = async ({ from, to, subject, text, react }: EmailPayload) => {
  const html = react ? await render(react) : `<p>${text}</p>`;
  const result = await sendBrevoEmail({
    from,
    to,
    subject,
    text,
    html,
  });

  if (!result.ok) {
    console.error("[Settable Mail]", result.error);
  }

  return result;
};
