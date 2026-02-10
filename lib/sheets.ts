export async function sendToSheetsWebhook(payload: Record<string, unknown>) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    return { ok: false, skipped: true };
  }

  const secret = process.env.GOOGLE_SHEETS_SHARED_SECRET;

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(secret ? { "x-ekdodo-secret": secret } : {})
    },
    body: JSON.stringify({ ...payload, ...(secret ? { secret } : {}) })
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Google Sheets webhook failed.");
  }

  return { ok: true };
}
