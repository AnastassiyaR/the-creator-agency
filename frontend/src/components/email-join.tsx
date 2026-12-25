"use client";

import { useState, type FormEvent } from "react";
import useTranslation from "next-translate/useTranslation";
import { useConfirmed, watchSignup } from "@/lib/signup-status";

export function EmailJoin({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const confirmed = useConfirmed();

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const inputId = compact ? "footer-email" : "hero-email";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecking(true);
    setError(null);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      if (result.error) setError(result.error);
      else {
        watchSignup(result.statusId);
        setSubmitted(true);
      }
    } catch {
      setError("server");
    } finally {
      setChecking(false);
    }
  }

  const content = submitted || confirmed ? (
    <p className="form-feedback" role="status">
      {t(confirmed ? "common:email.confirmed" : "common:email.success")}
    </p>
  ) : (
    <form className="email-form" onSubmit={submit}>
      <label
        className="sr-only"
        htmlFor={inputId}
      >
        {t("common:email.label")}
      </label>
      <input
        id={inputId}
        name="email"
        type="email"
        placeholder={t("common:email.placeholder")}
        autoComplete="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setError(null);
        }}
        aria-invalid={error !== null}
        aria-describedby={error ? `${inputId}-error` : undefined}
        required
      />
      <button
        type="submit"
        className="button button-pink"
        disabled={checking}
      >
        {t(checking ? "common:email.checking" : "common:email.join")}
      </button>
    </form>
  );

  return (
    <div className={`email-join${compact ? " email-join-compact" : ""}`}>
      {content}
      {error && (
        <p id={`${inputId}-error`} className="form-error" role="alert">
          {t(`common:email.errors.${error}`)}
        </p>
      )}
    </div>
  );
}
