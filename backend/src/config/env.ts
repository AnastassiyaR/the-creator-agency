import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  metricsPort: Number(process.env.METRICS_PORT ?? 9464),
  trustProxy: Number(process.env.TRUST_PROXY ?? 1),
  databaseUrl: required("DATABASE_URL"),
  appUrl: required("APP_URL"),
  brevoApiKey: required("BREVO_API_KEY"),
  emailFrom: required("EMAIL_FROM"),
  brevoUrl: process.env.BREVO_API_URL ?? "https://api.brevo.com/v3/smtp/email",
  verifierUrl:
    process.env.EMAIL_VERIFIER_URL ??
    "https://rapid-email-verifier.fly.dev/api/validate",
};
