import { describe, expect, it, vi } from "vitest";

import { sendBrevoEmail } from "./brevo";

describe("sendBrevoEmail", () => {
  it("posts expected Brevo REST v3 payload with api-key header", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ messageId: "<msg-123@brevo>" }),
    });

    const result = await sendBrevoEmail(
      {
        to: "athlete@settable.app",
        subject: "Verify your Settable email",
        html: "<p>Hello</p>",
        text: "Hello",
      },
      {
        apiKey: "xkeysib-test-key",
        senderEmail: "hello@settable.app",
        senderName: "Settable",
        fetchImpl: fetchMock as unknown as typeof fetch,
      },
    );

    expect(result).toEqual({ ok: true, messageId: "<msg-123@brevo>" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.brevo.com/v3/smtp/email");
    expect(init.method).toBe("POST");
    expect((init.headers as Record<string, string>)["api-key"]).toBe("xkeysib-test-key");
    const parsed = JSON.parse(init.body as string);
    expect(parsed.sender).toEqual({ email: "hello@settable.app", name: "Settable" });
    expect(parsed.to).toEqual([{ email: "athlete@settable.app" }]);
    expect(parsed.subject).toBe("Verify your Settable email");
    expect(parsed.htmlContent).toBe("<p>Hello</p>");
  });

  it("skips cleanly without crashing when BREVO_API_KEY is missing in non-production", async () => {
    const fetchMock = vi.fn();

    const result = await sendBrevoEmail(
      {
        to: "dev@settable.app",
        subject: "Dev test",
        html: "<p>Dev</p>",
      },
      {
        apiKey: "",
        nodeEnv: "development",
        fetchImpl: fetchMock as unknown as typeof fetch,
      },
    );

    expect(result.ok).toBe(true);
    expect(result.skipped).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns structured error on Brevo API non-2xx response", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      text: async () => '{"message":"Key not found"}',
    });

    const result = await sendBrevoEmail(
      {
        to: "athlete@settable.app",
        subject: "Reset",
        html: "<p>Reset</p>",
      },
      {
        apiKey: "bad-key",
        nodeEnv: "production",
        fetchImpl: fetchMock as unknown as typeof fetch,
      },
    );

    expect(result.ok).toBe(false);
    expect(result.error).toContain("401");
  });
});
