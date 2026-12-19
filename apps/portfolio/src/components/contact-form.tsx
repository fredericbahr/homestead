import { PUBLIC_EMAILJS_PUBLIC_KEY, PUBLIC_EMAILJS_SERVICE_ID, PUBLIC_EMAILJS_TEMPLATE_ID } from "astro:env/client";
import { DencryptButton } from "@components/ui/button-deycrpt.tsx";
import { Input } from "@components/ui/input.tsx";
import { Textarea } from "@components/ui/textarea.tsx";
import emailjs from "@emailjs/browser";
import type { LanguageProp } from "@i18n/ui.ts";
import { getTranslations } from "@i18n/utils.ts";
import { cn } from "@lib/utils.ts";
import { type SyntheticEvent, useState } from "react";

const fields = ["name", "email", "message"] as const;
type Field = (typeof fields)[number];
type FieldErrors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "error";

// Deliberately loose: something@something.tld. The mail provider does the real check.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactFormProps extends LanguageProp {}

export function ContactForm({ lang }: ContactFormProps) {
  const t = getTranslations(lang);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate(values: Record<Field, string>): FieldErrors {
    const result: FieldErrors = {};

    for (const field of fields) {
      if (values[field] === "") {
        result[field] = t("contact.required");
      }
    }

    if (result.email === undefined && !emailPattern.test(values.email)) {
      result.email = t("contact.invalidEmail");
    }

    return result;
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const readTrimmed = (name: string) => String(data.get(name) ?? "").trim();
    const values = Object.fromEntries(fields.map((field) => [field, readTrimmed(field)])) as Record<Field, string>;

    // Bots fill every field. Pretend it worked so they don't retry.
    if (readTrimmed("website") !== "") {
      form.reset();
      setStatus("success");
      return;
    }

    const fieldErrors = validate(values);
    setErrors(fieldErrors);
    const firstInvalid = fields.find((field) => fieldErrors[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      setStatus("idle");
      return;
    }

    if (!(PUBLIC_EMAILJS_PUBLIC_KEY && PUBLIC_EMAILJS_SERVICE_ID && PUBLIC_EMAILJS_TEMPLATE_ID)) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        PUBLIC_EMAILJS_SERVICE_ID,
        PUBLIC_EMAILJS_TEMPLATE_ID,
        // Parameter names match the existing EmailJS template.
        { from_completeName: values.name, from_emailcontact: values.email, message: values.message },
        { publicKey: PUBLIC_EMAILJS_PUBLIC_KEY }
      );
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function clearError(field: Field) {
    if (errors[field] !== undefined) {
      setErrors(({ [field]: _, ...rest }) => rest);
    }
  }

  const fieldProps = (field: Field) => ({
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    "aria-invalid": errors[field] !== undefined,
    id: `contact-${field}`,
    name: field,
    onInput: () => clearError(field),
    placeholder: t(`contact.${field}`),
    required: true,
  });

  const fieldError = (field: Field) =>
    errors[field] && (
      <p className="text-destructive text-sm" id={`contact-${field}-error`}>
        {errors[field]}
      </p>
    );

  const sending = status === "sending";

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit}>
      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-1 lg:row-start-1">
          <label className="sr-only" htmlFor="contact-name">
            {t("contact.name")}
          </label>
          <Input autoComplete="name" {...fieldProps("name")} />
          {fieldError("name")}
        </div>
        <div className="flex flex-col gap-1 lg:row-start-2">
          <label className="sr-only" htmlFor="contact-email">
            {t("contact.email")}
          </label>
          <Input autoComplete="email" type="email" {...fieldProps("email")} />
          {fieldError("email")}
        </div>
        <div className="flex flex-col gap-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <label className="sr-only" htmlFor="contact-message">
            {t("contact.message")}
          </label>
          <Textarea className="h-full min-h-24" {...fieldProps("message")} />
          {fieldError("message")}
        </div>
      </div>

      {/* Honeypot: hidden from people and screen readers, tempting for bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">{t("contact.honeypot")}</label>
        <input autoComplete="off" id="contact-website" name="website" tabIndex={-1} type="text" />
      </div>

      <div className="flex flex-col-reverse items-end gap-4 lg:flex-row lg:items-center lg:justify-end">
        <p
          aria-live="polite"
          className={cn("text-sm", status === "success" && "text-primary", status === "error" && "text-destructive")}
          role="status"
        >
          {status === "success" && t("contact.success")}
          {status === "error" && t("contact.error")}
        </p>
        <DencryptButton
          className="shrink-0"
          disabled={sending}
          label={sending ? t("contact.sending") : t("contact.send")}
          type="submit"
        />
      </div>
    </form>
  );
}
