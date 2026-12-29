export interface BrevoEmailInput {
  to: string;
  subject: string;
  html: string;
  text?: string;
  from?: string;
}

export interface BrevoSendOptions {
  apiKey?: string;
  senderEmail?: string;
  senderName?: string;
  nodeEnv?: string;
  fetchImpl?: typeof fetch;
}

export interface BrevoSendResult {
  ok: boolean;
  skipped?: boolean;
  messageId?: string;
  error?: string;
}

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

function parseSender(from?: string, defaultEmail?: string, defaultName?: string) {
  if (from) {
    const match = from.match(/^(.+?)\s*<([^>]+)>$/);
    if (match) {
      return { name: match[1].trim(), email: match[2].trim() };
    }
    if (from.includes("@")) {
      return { name: defaultName || "Settable", email: from.trim() };
    }
  }
  return {
    name: defaultName || "Settable",
    email: defaultEmail || "hello@settable.app",
  };
}

export async function sendBrevoEmail(input: BrevoEmailInput, options: BrevoSendOptions = {}): Promise<BrevoSendResult> {
  const apiKey = options.apiKey !== undefined ? options.apiKey : (process.env.BREVO_API_KEY ?? "");
  const nodeEnv = options.nodeEnv ?? process.env.NODE_ENV ?? "development";
  const fetchImpl = options.fetchImpl ?? fetch;

  if (!apiKey) {
    if (nodeEnv !== "production") {
      console.info(`[Settable Mail][dev-skip] To: ${input.to} | Subject: ${input.subject}`);
      return { ok: true, skipped: true };
    }
    return { ok: false, error: "BREVO_API_KEY is not configured" };
  }

  const sender = parseSender(
    input.from,
    options.senderEmail ?? process.env.BREVO_SENDER_EMAIL ?? "hello@settable.app",
    options.senderName ?? process.env.BREVO_SENDER_NAME ?? "Settable",
  );

  try {
    const response = await fetchImpl(BREVO_ENDPOINT, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender,
        to: [{ email: input.to }],
        subject: input.subject,
        htmlContent: input.html,
        ...(input.text ? { textContent: input.text } : {}),
      }),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      return {
        ok: false,
        error: `Brevo API error (${response.status}): ${body || "Request failed"}`,
      };
    }

    const data = (await response.json().catch(() => ({}))) as { messageId?: string };
    return { ok: true, messageId: data.messageId };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Failed to send email via Brevo",
    };
  }
}
