"use client";

import { useState, type FormEvent } from "react";

const TO = "contact@rupaniacademyusa.com";
const ENDPOINT = `https://formsubmit.co/ajax/${TO}`;

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [nameValue, setNameValue] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("_honey")) return;

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      setError("Please complete all required fields.");
      setStatus("error");
      return;
    }

    if (!/^[\p{L} ]+$/u.test(name)) {
      setError("Name can contain letters and spaces only.");
      setStatus("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[^\s@.]{2,}$/u.test(email)) {
      setError("Enter a valid email address with a domain extension.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "New Contact Us message",
          _template: "table",
          _captcha: "false",
          Name: name,
          Email: email,
          Message: message,
          email,
        }),
      });
      const result = await response.json();

      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || "We could not send your message.");
      }

      form.reset();
      setNameValue("");
      setStatus("success");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We could not send your message."
      );
      setStatus("error");
    }
  }

  const inputClassName =
    "mt-2 h-12 w-full rounded-lg border border-ink/15 bg-white px-4 text-sm text-ink outline-none placeholder:text-ink/35 focus:border-gold focus:ring-2 focus:ring-gold/20";

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_18px_50px_rgba(7,23,43,0.08)] sm:p-7"
    >
      <p className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-[#a67a2c]">
        Send a message
      </p>
      <p className="mb-5 text-xs text-ink/60">
        Fields marked <span className="font-bold text-[#a00119]">*</span> are
        required.
      </p>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5">
        <label htmlFor="name" className="text-sm font-semibold text-ink">
          Name <span className="text-[#a00119]" aria-hidden="true">*</span>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={nameValue}
            onChange={(event) =>
              setNameValue(event.currentTarget.value.replace(/[^\p{L} ]/gu, ""))
            }
            className={inputClassName}
          />
        </label>

        <label htmlFor="email" className="text-sm font-semibold text-ink">
          Email <span className="text-[#a00119]" aria-hidden="true">*</span>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClassName}
          />
        </label>

        <label htmlFor="message" className="text-sm font-semibold text-ink">
          Message <span className="text-[#a00119]" aria-hidden="true">*</span>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            maxLength={5000}
            placeholder="How can we help?"
            className="mt-2 w-full resize-y rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none placeholder:text-ink/35 focus:border-gold focus:ring-2 focus:ring-gold/20"
          />
        </label>

        <button
          type="submit"
          disabled={status === "sending"}
          className="h-12 w-full rounded-full bg-gold px-6 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {status === "sending" ? "Sending..." : "Submit"}
        </button>
      </div>

      <div aria-live="polite">
        {status === "success" && (
          <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-semibold text-green-700 ring-1 ring-green-200">
            Thank you! Your message has been sent.
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 ring-1 ring-red-200">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
