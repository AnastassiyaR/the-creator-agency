import { env } from "../config/env.js";

export async function sendConfirmationEmail(to: string, link: string) {
  const response = await fetch(env.brevoUrl, {
    method: "POST",
    headers: {
      "api-key": env.brevoApiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender: { name: "The Creator", email: env.emailFrom },
      to: [{ email: to }],
      subject: "Confirm your email",
      htmlContent: `<p>Please confirm your email address:</p>
<p><a href="${link}">Confirm my email</a></p>
<p>The link expires in 24 hours. If you didn't sign up, ignore this message.</p>`,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Brevo ${response.status}: ${await response.text()}`);
  }
}
