"use client";
import { useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { site } from "@/content/site";

const types = ["Mobile app", "Website or web app", "Business software (CRM, admin panel)", "Backend or API", "AI feature", "Not sure yet"];

type Status = { kind: "idle" | "sending" | "sent" | "error"; text?: string };

const field =
  "mt-1.5 block w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none";

/**
 * Project enquiry form. Sends through Web3Forms once site.web3formsKey is set;
 * until then it opens a pre-filled email so no enquiry is lost.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    const name = String(data.get("name") ?? "");
    const company = String(data.get("company") ?? "");
    const type = String(data.get("project_type") ?? "");
    const message = String(data.get("message") ?? "");

    if (!site.web3formsKey) {
      const body = `Name: ${name}\nEmail: ${data.get("email")}\n${company ? `Company: ${company}\n` : ""}Project type: ${type}\n\n${message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${type}`)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "sent", text: "Your email app should open with the enquiry filled in. Send it from there." });
      return;
    }

    setStatus({ kind: "sending" });
    data.set("access_key", site.web3formsKey);
    data.set("subject", `Project enquiry: ${type}`);
    data.set("from_name", "Portfolio website");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setStatus({ kind: "sent", text: "Thanks. Your enquiry has been sent, and I'll reply by email." });
    } catch {
      setStatus({ kind: "error", text: `Sorry, that didn't send. Please email me at ${site.email}.` });
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[var(--radius-card)] bg-paper p-6 text-ink shadow-soft md:p-8" aria-labelledby="enquiry-title">
      <h3 id="enquiry-title" className="font-display text-2xl font-bold">Send a project enquiry</h3>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Company <span className="font-normal text-muted">(optional)</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Project type
          <select name="project_type" required defaultValue="" className={field}>
            <option value="" disabled>Choose one</option>
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          What should the app do?
          <textarea name="message" required rows={4} className={field} placeholder="Who will use it, and the main things they need to do." />
        </label>
      </div>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-lg font-semibold text-paper transition-colors hover:bg-accent hover:text-ink disabled:opacity-70 sm:w-auto"
      >
        {status.kind === "sending" ? <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> : null}
        Send project enquiry
        <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
      <p role="status" aria-live="polite" className={`mt-4 text-sm ${status.kind === "error" ? "font-medium text-accent-deep" : "text-muted"}`}>
        {status.text}
      </p>
    </form>
  );
}
