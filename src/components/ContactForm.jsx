"use client";

import { useState } from "react";
import { api } from "@/lib/api";

const inputClass = "w-full px-4 py-3.5 rounded-2xl editorial-input text-sm";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.message.trim()) return;
    setStatus("sending");
    setError("");
    try {
      await api.post("/contact", form);
      setForm({ name: "", email: "", message: "" });
      setStatus("sent");
    } catch (err) {
      setError(err.message || "Could not send your message.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full space-y-4 text-left">
      <div className="grid sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Name (optional)"
          maxLength={100}
          value={form.name}
          onChange={update("name")}
          className={inputClass}
        />
        <input
          type="email"
          placeholder="Email (optional)"
          maxLength={254}
          value={form.email}
          onChange={update("email")}
          className={inputClass}
        />
      </div>
      <textarea
        required
        rows={5}
        maxLength={2000}
        placeholder="Your message"
        value={form.message}
        onChange={update("message")}
        className={`${inputClass} resize-y`}
      />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p
          role="status"
          className={`text-sm font-medium ${
            status === "error" ? "text-danger" : "text-emeraldAccent"
          }`}
        >
          {status === "sent" && "Thanks! Your message has been sent."}
          {status === "error" && error}
        </p>
        <button
          type="submit"
          disabled={status === "sending" || !form.message.trim()}
          className="px-7 py-3 rounded-full btn-primary text-sm font-medium disabled:opacity-45 cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
        >
          <span>{status === "sending" ? "Sending…" : "Send message"}</span>
          {status !== "sending" && <span aria-hidden="true">→</span>}
        </button>
      </div>
    </form>
  );
}
