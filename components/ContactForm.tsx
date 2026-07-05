"use client";

import { FormEvent } from "react";
import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/snehasingh0330@gmail.com",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: "Portfolio Contact Message",
            _template: "table",
            _captcha: "false",
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Message was not sent");
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          name="name"
          placeholder="Your Name"
          aria-label="Your Name"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Your Email"
          aria-label="Your Email"
          required
        />
      </div>
      <textarea
        name="message"
        placeholder="Your Message"
        aria-label="Your Message"
        required
      />
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Message"}
        <Send size={15} />
      </button>
      {status === "sent" ? (
        <p className="form-status success">Message sent successfully.</p>
      ) : null}
      {status === "error" ? (
        <p className="form-status error">
          Please fill all fields correctly and try again.
        </p>
      ) : null}
    </form>
  );
}
