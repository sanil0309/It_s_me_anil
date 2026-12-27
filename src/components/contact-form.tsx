"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Check, Copy, Send } from "lucide-react";
import { formEndpoint, site } from "@/data/site";
import { validateContact, type ContactErrors, type ContactValues } from "@/lib/validation";

type Status = "idle" | "sending" | "sent" | "failed" | "mail-opened" | "not-connected";

const empty: ContactValues = { name: "", email: "", message: "" };
const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off" },
] as const;

const messages: Record<Exclude<Status, "idle" | "sending">, string> = {
  sent: "Message sent. Thank you for writing.",
  failed: "The message was not sent. Check your connection and try again, or copy it and send it another way.",
  "mail-opened": "Your email app should now be open with this message. Press send there to deliver it.",
  "not-connected": "Your message was not sent, because this form isn't connected to an inbox yet. You can copy it and send it another way.",
};

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    setStatus("idle");
    setCopied(false);
    // Once a field is marked wrong, clear it as soon as it is fixed.
    if (Object.keys(errors).length) {
      const fresh = validateContact(next);
      setErrors((old) => Object.fromEntries(Object.keys(old).map((k) => [k, fresh[k as keyof ContactValues]]).filter(([, m]) => m)));
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    if (formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        setValues(empty);
      } catch {
        setStatus("failed");
      }
      return;
    }
    if (site.links.email) {
      const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.href = `mailto:${site.links.email}?subject=${subject}&body=${body}`;
      setStatus("mail-opened");
      return;
    }
    setStatus("not-connected");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${values.message}\n\n${values.name}\n${values.email}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="glass grid gap-5 rounded-3xl p-6 sm:p-9">
      {fields.map((f) => {
        const error = errors[f.name];
        const shared = {
          id: `contact-${f.name}`,
          name: f.name,
          value: values[f.name],
          onChange: change,
          required: true,
          autoComplete: f.autoComplete,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `error-${f.name}` : undefined,
          className: "field",
        };
        return (
          <div key={f.name}>
            <label htmlFor={shared.id} className="mb-2 block font-medium">{f.label}</label>
            {f.type === "textarea" ? <textarea {...shared} rows={5} maxLength={4000} /> : <input {...shared} type={f.type} maxLength={200} />}
            {error && <p id={`error-${f.name}`} className="mt-2 text-alert">{error}</p>}
          </div>
        );
      })}
      <div className="pt-1">
        <button type="submit" className="key key-primary" disabled={status === "sending"}>
          <Send size={19} aria-hidden="true" />
          {status === "sending" ? "Sending" : "Send message"}
        </button>
      </div>
      <div role="status">
        {status !== "idle" && status !== "sending" && (
          <div className="rounded-xl border border-line bg-abyss/60 p-4">
            <p>{messages[status]}</p>
            {(status === "not-connected" || status === "failed") && (
              <button type="button" onClick={copy} className="mt-3 inline-flex items-center gap-2 py-1 font-semibold text-cyan">
                {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                {copied ? "Message copied" : "Copy message"}
              </button>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
