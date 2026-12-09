"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { inquirySchema, type InquiryField } from "@/schemas/inquiry";
import { contactCopy } from "@/content/copy/contact";
import { Button } from "@/components/ui/Button";
import { Field, controlClass, describedBy } from "@/components/ui/Form";
import { cn } from "@/lib/cn";

export type ContactFormOptions = {
  categories: Array<{ slug: string; name: string }>;
  /** Destinations offered per category slug. */
  destinations: Record<string, Array<{ slug: string; name: string }>>;
  offices: Array<{ slug: string; label: string }>;
};

export type ContactFormInitial = { category?: string; country?: string; office?: string };

type Status = "idle" | "submitting" | "success" | "failed" | "not-configured" | "spam";

const t = contactCopy.form;
const fieldOrder: InquiryField[] = [
  "fullName",
  "email",
  "phoneCode",
  "phone",
  "residence",
  "office",
  "category",
  "destination",
  "message",
  "consent",
];
const labels: Partial<Record<InquiryField, string>> = {
  fullName: t.fullName,
  email: t.email,
  phoneCode: t.phoneCode,
  phone: t.phone,
  residence: t.residence,
  office: t.office,
  category: t.category,
  destination: t.destination,
  message: t.message,
  consent: "Consent",
};

/**
 * Enquiry form. Validates on the client with the shared zod schema, then posts
 * to /api/inquiry, which validates again. Errors are summarised in an alert and
 * linked to their fields. The destination list depends on the chosen service.
 */
export function ContactForm({
  options,
  initial,
  showDevHints = false,
  className,
}: {
  options: ContactFormOptions;
  initial?: ContactFormInitial;
  showDevHints?: boolean;
  className?: string;
}) {
  const validCategory =
    initial?.category && options.destinations[initial.category] ? initial.category : "";
  const validCountry =
    validCategory && options.destinations[validCategory]?.some((d) => d.slug === initial?.country)
      ? initial!.country!
      : "";
  const validOffice =
    initial?.office && options.offices.some((o) => o.slug === initial.office) ? initial.office : "";

  const [category, setCategory] = useState(validCategory);
  const [destination, setDestination] = useState(validCountry);
  const [errors, setErrors] = useState<Partial<Record<InquiryField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const fid = (name: string) => `${id}-${name}`;

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const destinations = category ? (options.destinations[category] ?? []) : [];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const raw = {
      fullName: form.get("fullName"),
      email: form.get("email"),
      phoneCode: form.get("phoneCode"),
      phone: form.get("phone"),
      residence: form.get("residence"),
      office: form.get("office") ?? "",
      category: form.get("category") ?? "",
      destination: form.get("destination") ?? "",
      message: form.get("message"),
      consent: form.get("consent") === "on",
      website: form.get("website") ?? "",
      startedAt: startedAt.current,
    };
    const parsed = inquirySchema.safeParse(raw);
    if (!parsed.success) {
      const next: Partial<Record<InquiryField, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as InquiryField;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reason?: string;
        fields?: Record<string, string>;
      };
      if (res.ok && body.ok) {
        setStatus("success");
        return;
      }
      if (body.reason === "invalid" && body.fields) {
        setErrors(body.fields as Partial<Record<InquiryField, string>>);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setStatus(
        body.reason === "not-configured"
          ? "not-configured"
          : body.reason === "spam"
            ? "spam"
            : "failed",
      );
    } catch {
      setStatus("failed");
    }
  }

  if (status === "success") {
    return (
      <div className={cn("rounded-lg border border-ink bg-white p-8 md:p-10", className)}>
        <CheckCircle2 aria-hidden="true" strokeWidth={1.5} className="size-8 text-sky" />
        <h2 ref={successRef} tabIndex={-1} className="mt-6 text-h3 outline-none">
          {t.success.title}
        </h2>
        <p className="mt-4 text-muted">{t.success.body}</p>
        <Button
          type="button"
          variant="secondary"
          className="mt-8"
          onClick={() => {
            setStatus("idle");
            startedAt.current = Date.now();
          }}
        >
          {t.success.again}
        </Button>
      </div>
    );
  }

  const errorList = fieldOrder.filter((f) => errors[f]);
  const statusMessage =
    status === "not-configured"
      ? showDevHints
        ? t.notConfiguredDev
        : t.notConfigured
      : status === "failed"
        ? t.failure
        : status === "spam"
          ? t.spam
          : null;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className={cn("rounded-lg border border-line bg-white p-6 md:p-10", className)}
      aria-describedby={`${id}-intro`}
    >
      <h2 className="text-h3">{t.title}</h2>
      <p id={`${id}-intro`} className="mt-2 text-small text-muted">
        {t.intro}
      </p>

      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 rounded-md border border-danger p-5 outline-none"
        >
          <p className="text-small font-semibold text-danger">{t.errorSummary}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-small">
            {errorList.map((f) => (
              <li key={f}>
                <a href={`#${fid(f)}`} className="underline underline-offset-2">
                  {labels[f]}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {statusMessage && (
        <p
          role="alert"
          className="mt-6 rounded-md border border-danger bg-white p-5 text-small font-medium text-danger"
        >
          {statusMessage}
        </p>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field
          id={fid("fullName")}
          label={t.fullName}
          error={errors.fullName}
          required
          className="sm:col-span-2"
        >
          <input
            id={fid("fullName")}
            name="fullName"
            autoComplete="name"
            required
            className={controlClass(!!errors.fullName)}
            {...describedBy(fid("fullName"), errors.fullName)}
          />
        </Field>
        <Field
          id={fid("email")}
          label={t.email}
          error={errors.email}
          required
          className="sm:col-span-2"
        >
          <input
            id={fid("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            className={controlClass(!!errors.email)}
            {...describedBy(fid("email"), errors.email)}
          />
        </Field>
        <div className="grid grid-cols-[7rem_1fr] gap-3 sm:col-span-2">
          <Field id={fid("phoneCode")} label={t.phoneCode} error={errors.phoneCode} required>
            <input
              id={fid("phoneCode")}
              name="phoneCode"
              inputMode="tel"
              autoComplete="tel-country-code"
              defaultValue="+"
              required
              className={controlClass(!!errors.phoneCode)}
              {...describedBy(fid("phoneCode"), errors.phoneCode)}
            />
          </Field>
          <Field id={fid("phone")} label={t.phone} error={errors.phone} hint={t.phoneHint} required>
            <input
              id={fid("phone")}
              name="phone"
              type="tel"
              autoComplete="tel-national"
              required
              className={controlClass(!!errors.phone)}
              {...describedBy(fid("phone"), errors.phone, t.phoneHint)}
            />
          </Field>
        </div>
        <Field id={fid("residence")} label={t.residence} error={errors.residence} required>
          <input
            id={fid("residence")}
            name="residence"
            autoComplete="country-name"
            required
            className={controlClass(!!errors.residence)}
            {...describedBy(fid("residence"), errors.residence)}
          />
        </Field>
        <Field id={fid("office")} label={t.office} error={errors.office}>
          <select
            id={fid("office")}
            name="office"
            defaultValue={validOffice}
            className={controlClass(!!errors.office)}
            {...describedBy(fid("office"), errors.office)}
          >
            <option value="">{t.officeAny}</option>
            {options.offices.map((o) => (
              <option key={o.slug} value={o.slug}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id={fid("category")} label={t.category} error={errors.category} required>
          <select
            id={fid("category")}
            name="category"
            value={category}
            required
            onChange={(e) => {
              setCategory(e.target.value);
              setDestination("");
            }}
            className={controlClass(!!errors.category)}
            {...describedBy(fid("category"), errors.category)}
          >
            <option value="">{t.categoryPlaceholder}</option>
            {options.categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
        <Field id={fid("destination")} label={t.destination} error={errors.destination} required>
          <select
            id={fid("destination")}
            name="destination"
            value={destination}
            required
            disabled={!category}
            onChange={(e) => setDestination(e.target.value)}
            className={cn(
              controlClass(!!errors.destination),
              "disabled:cursor-not-allowed disabled:bg-paper disabled:text-muted",
            )}
            {...describedBy(fid("destination"), errors.destination)}
          >
            <option value="">{category ? t.destinationPlaceholder : t.destinationDisabled}</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id={fid("message")}
          label={t.message}
          error={errors.message}
          hint={t.messageHint}
          required
          className="sm:col-span-2"
        >
          <textarea
            id={fid("message")}
            name="message"
            rows={6}
            required
            className={cn(controlClass(!!errors.message), "py-3")}
            {...describedBy(fid("message"), errors.message, t.messageHint)}
          />
        </Field>

        {/* Honeypot: hidden from people and assistive technology. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={fid("website")}>Website</label>
          <input id={fid("website")} name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <div className="flex gap-3">
            <input
              id={fid("consent")}
              name="consent"
              type="checkbox"
              required
              className="mt-1 size-5 shrink-0 rounded-sm border-field accent-ink"
              {...describedBy(fid("consent"), errors.consent)}
            />
            <label htmlFor={fid("consent")} className="text-small">
              {t.consent}{" "}
              <Link href="/privacy" className="link">
                {t.privacyLink}
              </Link>
            </label>
          </div>
          {errors.consent && (
            <p id={`${fid("consent")}-error`} className="mt-2 text-small font-medium text-danger">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 w-full sm:w-auto"
        aria-live="polite"
      >
        {status === "submitting" ? t.submitting : t.submit}
      </Button>
    </form>
  );
}
