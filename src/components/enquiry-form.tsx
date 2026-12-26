"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useActionState, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import { submitEnquiry } from "@/app/actions/enquiry";
import { indianStates } from "@/data/indian-states";
import { trackEvent } from "@/lib/analytics";
import { enquiryFieldNames, enquiryTypes, initialEnquiryState, type EnquiryField, type EnquiryValues } from "@/lib/enquiry-options";
import { fieldError, maxLength, validateEnquiry } from "@/lib/enquiry-rules";

export type ProductOptionGroup = { label: string; items: { value: string; label: string }[] };

export type EnquiryFormProps = {
  kind: "product" | "general";
  /** A fixed product, shown read-only (product pages). */
  product?: { slug: string; name: string };
  /** Product choices (quotation page). */
  productOptions?: ProductOptionGroup[];
  defaultProduct?: string;
  defaultEnquiryType?: string;
  phone: { tel: string; display: string };
};

export function EnquiryForm(props: EnquiryFormProps) {
  const [round, setRound] = useState(0);
  return <EnquiryFormInner key={round} {...props} onReset={() => setRound((r) => r + 1)} />;
}

/** Quotation form that preselects the product named in ?product=. Wrap in <Suspense>. */
export function QuoteFormFromParams(props: Omit<EnquiryFormProps, "kind" | "defaultProduct">) {
  const params = useSearchParams();
  const wanted = params.get("product") ?? "";
  const known = props.productOptions?.some((g) => g.items.some((i) => i.value === wanted));
  return <EnquiryForm kind="product" {...props} defaultProduct={known ? wanted : undefined} />;
}

/** General enquiry form that preselects the enquiry type named in ?type=. Wrap in <Suspense>. */
export function ContactFormFromParams(props: Omit<EnquiryFormProps, "kind" | "defaultEnquiryType">) {
  const params = useSearchParams();
  const wanted = params.get("type") ?? "";
  const known = enquiryTypes.some((t) => t.value === wanted);
  return <EnquiryForm kind="general" {...props} defaultEnquiryType={known ? wanted : undefined} />;
}

function Field({
  id,
  label,
  optional,
  hint,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label} {optional ? <span className="field-hint">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="field-hint mt-1.5">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function EnquiryFormInner({
  kind,
  product,
  productOptions,
  defaultProduct,
  defaultEnquiryType,
  phone,
  onReset,
}: EnquiryFormProps & { onReset: () => void }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialEnquiryState);
  const uid = useId();
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef<HTMLInputElement>(null);
  const startTime = useRef(0);
  // What the last submission was about, for the analytics event (no personal details).
  const submitted = useRef<{ product?: string; enquiryType?: string }>({});
  const tracked = useRef("");

  // Errors on screen: the server's answer, then kept up to date as fields are corrected.
  const [errors, setErrors] = useState<Partial<Record<EnquiryField, string>>>({});
  const [seenState, setSeenState] = useState(state);
  if (state !== seenState) {
    setSeenState(state);
    setErrors(state.status === "invalid" ? state.errors : {});
  }

  /** The control an event came from, if it is one of the checked fields. */
  const checkedField = (target: EventTarget) => {
    const el = target as HTMLInputElement;
    return (enquiryFieldNames as readonly string[]).includes(el.name) ? { el, name: el.name as EnquiryField } : null;
  };

  const check = (name: EnquiryField, value: string) => {
    const message = fieldError(name, value, kind);
    setErrors((current) => (current[name] === message ? current : { ...current, [name]: message }));
  };

  // While typing, only update a field that already shows an error.
  const onChange = (event: FormEvent) => {
    const field = checkedField(event.target);
    if (!field) return;
    // Keep letters and symbols out of the phone number.
    if (field.name === "mobile") {
      const allowed = field.el.value.replace(/[^\d+\s\-().]/g, "");
      if (allowed !== field.el.value) field.el.value = allowed;
    }
    if (errors[field.name]) check(field.name, field.el.value);
  };

  // On leaving a filled field, say straight away if it is wrong.
  const onBlur = (event: FormEvent) => {
    const field = checkedField(event.target);
    if (field && !field.el.readOnly && field.el.value.trim()) check(field.name, field.el.value);
  };

  // Check everything before sending; the server checks again.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const data = new FormData(form);
    const entered: EnquiryValues = {};
    for (const name of enquiryFieldNames) entered[name] = String(data.get(name) ?? "");
    const found = validateEnquiry(entered, kind);
    setErrors(found);
    if (Object.keys(found).length === 0) return;
    event.preventDefault();
    const first = Array.from(form.elements).find((el) => found[(el as HTMLInputElement).name as EnquiryField]);
    requestAnimationFrame(() => (first as HTMLElement | undefined)?.focus());
  };

  const action = (data: FormData) => {
    const field = (name: string) => {
      const v = data.get(name);
      return typeof v === "string" && /^[a-z0-9-]{1,80}$/.test(v) ? v : undefined;
    };
    submitted.current = { product: field("product"), enquiryType: field("enquiryType") };
    formAction(data);
  };

  // Record when the visitor opened the form (a simple check against bots). React
  // resets the form after each submission, so the original time is written back.
  useEffect(() => {
    if (!startTime.current) startTime.current = Date.now();
    if (startedRef.current && !startedRef.current.value) startedRef.current.value = String(startTime.current);
  });

  // Move focus to the result so keyboard and screen reader users hear it.
  useEffect(() => {
    if (state.status === "invalid") {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    } else if (state.status !== "idle") {
      statusRef.current?.focus();
    }
    if (state.status === "sent" && tracked.current !== state.reference) {
      tracked.current = state.reference;
      trackEvent({
        name: "generate_lead",
        params: {
          form_type: kind === "product" ? "quote" : "enquiry",
          enquiry_type: submitted.current.enquiryType,
          product: submitted.current.product,
        },
      });
    }
  }, [state, kind]);

  if (state.status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] border-2 border-green-ink bg-[#eef8f1] p-6 outline-none md:p-8">
        <h3 className="h-panel">{kind === "product" ? "Quotation request sent" : "Enquiry sent"}</h3>
        <p className="mt-3">{state.message}</p>
        <p className="mt-2 text-sm">
          Your reference: <strong className="tabular">{state.reference}</strong>
        </p>
        <button type="button" onClick={onReset} className="btn btn-outline mt-6">
          Send another enquiry
        </button>
      </div>
    );
  }

  const values = state.status === "idle" ? {} : state.values;
  const hasErrors = Object.values(errors).some(Boolean);
  const failed = state.status === "error" || state.status === "not-configured" ? state : null;
  const id = (f: string) => `${uid}-${f}`;
  const invalid = (f: EnquiryField) => (errors[f] ? true : undefined);
  const describedBy = (f: EnquiryField, hint?: string) => (errors[f] ? `${id(f)}-error` : hint ? `${id(f)}-hint` : undefined);
  const mobileHint = "10 digits. Outside India, start with + and your country code.";
  const detailsHint = kind === "general" ? "At least 10 characters." : undefined;
  const submitLabel = kind === "product" ? "Send quotation request" : "Send enquiry";

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={onSubmit}
      onChange={onChange}
      onBlur={onBlur}
      noValidate
      className="grid gap-5 sm:grid-cols-2"
    >
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="page" value={pathname} />
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Leave this field empty</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {hasErrors || failed ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className={`rounded-[var(--radius-card)] border-2 p-4 outline-none sm:col-span-2 ${
            hasErrors ? "border-red-ink bg-[#fdf0ef]" : "border-yellow-deep bg-[#fff8e1]"
          }`}
        >
          <p className="font-semibold">{hasErrors ? "Check the highlighted fields and send the form again." : failed?.message}</p>
          {!hasErrors ? (
            <a href={`tel:${phone.tel}`} className="btn btn-navy mt-3 min-h-11">
              Call {phone.display}
            </a>
          ) : null}
        </div>
      ) : null}

      {kind === "product" && product ? (
        <Field id={id("product")} label="Product" className="sm:col-span-2">
          <input id={id("product")} className="field-input" readOnly value={product.name} />
          <input type="hidden" name="product" value={product.slug} />
        </Field>
      ) : null}

      {kind === "product" && !product && productOptions ? (
        <Field id={id("product")} label="Product" error={errors.product} className="sm:col-span-2">
          <select
            // React resets the form after sending, and a select only takes a new default when remounted.
            key={values.product}
            id={id("product")}
            name="product"
            required
            className="field-input"
            defaultValue={values.product || defaultProduct || ""}
            aria-invalid={invalid("product")}
            aria-describedby={describedBy("product")}
          >
            <option value="" disabled>
              Choose a product
            </option>
            {productOptions.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.items.map((i) => (
                  <option key={i.value} value={i.value}>
                    {i.label}
                  </option>
                ))}
              </optgroup>
            ))}
            <option value="other">Other or custom requirement</option>
          </select>
        </Field>
      ) : null}

      {kind === "general" ? (
        <Field id={id("enquiryType")} label="What is your enquiry about?" error={errors.enquiryType} className="sm:col-span-2">
          <select
            key={values.enquiryType}
            id={id("enquiryType")}
            name="enquiryType"
            required
            className="field-input"
            defaultValue={values.enquiryType || defaultEnquiryType || ""}
            aria-invalid={invalid("enquiryType")}
            aria-describedby={describedBy("enquiryType")}
          >
            <option value="" disabled>
              Choose one
            </option>
            {enquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>
      ) : null}

      <Field id={id("name")} label="Your name" error={errors.name}>
        <input
          id={id("name")}
          name="name"
          maxLength={maxLength.name}
          required
          autoComplete="name"
          className="field-input"
          defaultValue={values.name}
          aria-invalid={invalid("name")}
          aria-describedby={describedBy("name")}
        />
      </Field>
      <Field id={id("company")} label="Company or organisation" optional error={errors.company}>
        <input
          id={id("company")}
          name="company"
          maxLength={maxLength.company}
          autoComplete="organization"
          className="field-input"
          defaultValue={values.company}
          aria-invalid={invalid("company")}
          aria-describedby={describedBy("company")}
        />
      </Field>
      <Field id={id("mobile")} label="Mobile number" hint={mobileHint} error={errors.mobile}>
        <input
          id={id("mobile")}
          name="mobile"
          maxLength={maxLength.mobile}
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          className="field-input"
          defaultValue={values.mobile}
          aria-invalid={invalid("mobile")}
          aria-describedby={describedBy("mobile", mobileHint)}
        />
      </Field>
      <Field id={id("email")} label="Email" optional error={errors.email}>
        <input
          id={id("email")}
          name="email"
          maxLength={maxLength.email}
          type="email"
          autoComplete="email"
          className="field-input"
          defaultValue={values.email}
          aria-invalid={invalid("email")}
          aria-describedby={describedBy("email")}
        />
      </Field>
      <Field id={id("city")} label="City" error={errors.city}>
        <input
          id={id("city")}
          name="city"
          maxLength={maxLength.city}
          required
          autoComplete="address-level2"
          className="field-input"
          defaultValue={values.city}
          aria-invalid={invalid("city")}
          aria-describedby={describedBy("city")}
        />
      </Field>
      <Field id={id("state")} label="State" error={errors.state}>
        <select
          key={values.state}
          id={id("state")}
          name="state"
          required
          className="field-input"
          defaultValue={values.state || ""}
          aria-invalid={invalid("state")}
          aria-describedby={describedBy("state")}
        >
          <option value="" disabled>
            Choose your state
          </option>
          {indianStates.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>

      {kind === "product" ? (
        <Field id={id("quantity")} label="Quantity" optional error={errors.quantity} className="sm:col-span-2">
          <input
            id={id("quantity")}
            name="quantity"
          maxLength={maxLength.quantity}
            className="field-input sm:max-w-xs"
            defaultValue={values.quantity}
            aria-invalid={invalid("quantity")}
            aria-describedby={describedBy("quantity")}
          />
        </Field>
      ) : null}

      <Field
        id={id("details")}
        label={kind === "product" ? "Project details" : "Tell us about your project"}
        optional={kind === "product"}
        hint={detailsHint}
        error={errors.details}
        className="sm:col-span-2"
      >
        <textarea
          id={id("details")}
          name="details"
          maxLength={maxLength.details}
          rows={5}
          required={kind === "general"}
          className="field-input"
          defaultValue={values.details}
          aria-invalid={invalid("details")}
          aria-describedby={describedBy("details", detailsHint)}
        />
      </Field>

      {kind === "product" ? (
        <Field id={id("requirements")} label="Additional requirements" optional error={errors.requirements} className="sm:col-span-2">
          <textarea
            id={id("requirements")}
            name="requirements"
            maxLength={maxLength.requirements}
            rows={3}
            className="field-input"
            defaultValue={values.requirements}
            aria-invalid={invalid("requirements")}
            aria-describedby={describedBy("requirements")}
          />
        </Field>
      ) : null}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-70">
          {pending ? "Sending..." : submitLabel}
        </button>
        <p className="text-slate">
          Or call{" "}
          <a href={`tel:${phone.tel}`} className="link font-bold text-navy tabular">
            {phone.display}
          </a>
        </p>
      </div>
      <p className="text-sm text-slate sm:col-span-2">
        We use these details only to reply to your enquiry. Read our{" "}
        <Link href="/privacy-policy" className="link">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
