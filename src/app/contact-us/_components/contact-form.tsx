"use client";
import { useEffect, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { CONTACT_FORM_OPTIONS } from "@/db/data";
import { COUNTRY_CALLING_CODES } from "@/constants/country-codes";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";

const SERVICE_OPTIONS = CONTACT_FORM_OPTIONS.serviceScopes;

const TIMELINE_OPTIONS = CONTACT_FORM_OPTIONS.timelines;

export function ContactForm() {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic") ?? "";
  const reducedMotion = useReducedMotion();
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const formId = useId();
  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
  const countryCodeId = `${formId}-country-code`;
  const phoneId = `${formId}-phone`;
  const companyId = `${formId}-company`;
  const scopeId = `${formId}-scope`;
  const timelineId = `${formId}-timeline`;
  const detailsId = `${formId}-details`;

  const matchedScope =
    SERVICE_OPTIONS.find(
      (opt) => opt.toLowerCase() === topicParam.toLowerCase()
    ) ?? "";

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    shouldFocusError: true,
    defaultValues: {
      fullName: "",
      email: "",
      countryCode: "+1",
      phoneNumber: "",
      company: "",
      serviceScope: matchedScope,
      timeline: "",
      details:
        topicParam && !matchedScope
          ? `Inquiry regarding: ${topicParam}\n\n`
          : "",
    },
  });

  const {
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { isSubmitting },
  } = form;

  useEffect(() => {
    if (matchedScope) {
      setValue("serviceScope", matchedScope);
    }
  }, [matchedScope, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof ContactFormValues, string[]>>;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          (
            Object.entries(data.fieldErrors) as Array<
              [keyof ContactFormValues, string[] | undefined]
            >
          ).forEach(([field, messages]) => {
            const firstMessage = messages?.[0];
            if (firstMessage) {
              setError(field, { type: "server", message: firstMessage });
            }
          });
        }

        setSubmitError(
          data?.error ??
          "Unable to send your inquiry right now. Please try again or email us directly."
        );
        return;
      }

      setSubmittedName(values.fullName);
      reset();
    } catch {
      setSubmitError(
        "Unable to send your inquiry right now. Please check your connection and try again."
      );
    }
  };

  if (submittedName) {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.3, ease: "easeOut" }}
        className="rounded-2xl border border-[#1e47c2]/25 bg-slate-50/70 p-6 sm:p-8"
      >
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-slate-950">
          Inquiry received
        </h2>
        <p className="mt-3 max-w-[50ch] text-[15.5px] leading-[1.6] text-slate-600">
          Thank you, {submittedName}. We have logged your project brief and will
          reply within one business day with proposed times for a scoping call.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedName(null)}
          className="mt-6 inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-5 text-[14px] font-semibold text-slate-900 transition-colors hover:border-[#1e47c2] hover:text-[#1e47c2]"
        >
          Send another inquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-labelledby="contact-form-heading"
      className="flex flex-col gap-6"
    >
      <h2
        id="contact-form-heading"
        className="text-[22px] font-semibold tracking-[-0.02em] text-slate-950"
      >
        Project brief
      </h2>

      <Controller
        name="fullName"

        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2">
            <FieldLabel
              htmlFor={nameId}
              className="text-[14px] font-medium text-slate-900"
            >
              Full name <span aria-hidden="true" className="text-[#1e47c2]">*</span>
            </FieldLabel>
            <Input
              {...field}
              id={nameId}
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid ? `${nameId}-error` : undefined
              }
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
            />
            {fieldState.invalid && (
              <FieldError
                id={`${nameId}-error`}
                errors={[fieldState.error]}
                className="text-[13.5px] font-medium text-red-700"
              />
            )}
          </Field>
        )}
      />

      <Controller
        name="email"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2">
            <FieldLabel
              htmlFor={emailId}
              className="text-[14px] font-medium text-slate-900"
            >
              Work email <span aria-hidden="true" className="text-[#1e47c2]">*</span>
            </FieldLabel>
            <Input
              {...field}
              id={emailId}
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid ? `${emailId}-error` : undefined
              }
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
            />
            {fieldState.invalid && (
              <FieldError
                id={`${emailId}-error`}
                errors={[fieldState.error]}
                className="text-[13.5px] font-medium text-red-700"
              />
            )}
          </Field>
        )}
      />
      <Field className="gap-2">
        <FieldLabel
          htmlFor={phoneId}
          className="text-[14px] font-medium text-slate-900"
        >
          Phone Number <span aria-hidden="true" className="text-[#1e47c2]">*</span>
        </FieldLabel>
        <div className="flex items-start gap-2.5">
          <Controller
            name="countryCode"
            control={form.control}
            render={({ field, fieldState }) => (
              <select
                {...field}
                id={countryCodeId}
                aria-label="Country code"
                aria-invalid={fieldState.invalid}
                className="min-h-12 w-[132px] shrink-0 truncate rounded-xl border border-slate-300 bg-white px-3 text-base text-slate-950 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600 sm:w-[168px]"
              >
                {COUNTRY_CALLING_CODES.map((option) => (
                  <option key={option.iso} value={option.code}>
                    {option.name} ({option.code})
                  </option>
                ))}
              </select>
            )}
          />
          <Controller
            name="phoneNumber"
            control={form.control}
            render={({ field, fieldState }) => (
              <div className="flex-1">
                <Input
                  {...field}
                  id={phoneId}
                  type="tel"
                  autoComplete="tel-national"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? `${phoneId}-error` : undefined
                  }
                  className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
                />
                {fieldState.invalid && (
                  <FieldError
                    id={`${phoneId}-error`}
                    errors={[fieldState.error]}
                    className="mt-2 text-[13.5px] font-medium text-red-700"
                  />
                )}
              </div>
            )}
          />
        </div>
      </Field>

      <Controller
        name="company"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2">
            <FieldLabel
              htmlFor={companyId}
              className="text-[14px] font-medium text-slate-900"
            >
              Company or team
            </FieldLabel>
            <Input
              {...field}
              value={field.value ?? ""}
              id={companyId}
              type="text"
              autoComplete="organization"
              enterKeyHint="next"
              aria-invalid={fieldState.invalid}
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2]"
            />
          </Field>
        )}
      />

      <Controller
        name="serviceScope"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2">
            <FieldLabel
              htmlFor={scopeId}
              className="text-[14px] font-medium text-slate-900"
            >
              Primary focus{" "}
              <span aria-hidden="true" className="text-[#1e47c2]">*</span>
            </FieldLabel>
            <select
              {...field}
              id={scopeId}
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid ? `${scopeId}-error` : undefined
              }
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
            >
              <option value="">Select a service area</option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldState.invalid && (
              <FieldError
                id={`${scopeId}-error`}
                errors={[fieldState.error]}
                className="text-[13.5px] font-medium text-red-700"
              />
            )}
          </Field>
        )}
      />

      <Controller
        name="timeline"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2">
            <FieldLabel
              htmlFor={timelineId}
              className="text-[14px] font-medium text-slate-900"
            >
              Target timeline{" "}
              <span aria-hidden="true" className="text-[#1e47c2]">*</span>
            </FieldLabel>
            <select
              {...field}
              id={timelineId}
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid ? `${timelineId}-error` : undefined
              }
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
            >
              <option value="">Select a timeline</option>
              {TIMELINE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldState.invalid && (
              <FieldError
                id={`${timelineId}-error`}
                errors={[fieldState.error]}
                className="text-[13.5px] font-medium text-red-700"
              />
            )}
          </Field>
        )}
      />

      <Controller
        name="details"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2">
            <FieldLabel
              htmlFor={detailsId}
              className="text-[14px] font-medium text-slate-900"
            >
              Project goals &amp; context{" "}
              <span aria-hidden="true" className="text-[#1e47c2]">*</span>
            </FieldLabel>
            <FieldDescription
              id={`${detailsId}-hint`}
              className="text-[13px] text-slate-500"
            >
              Briefly describe your current stack, key deliverables, or
              constraints (minimum 20 characters).
            </FieldDescription>
            <textarea
              {...field}
              id={detailsId}
              rows={5}
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid
                  ? `${detailsId}-hint ${detailsId}-error`
                  : `${detailsId}-hint`
              }
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
            />
            {fieldState.invalid && (
              <FieldError
                id={`${detailsId}-error`}
                errors={[fieldState.error]}
                className="text-[13.5px] font-medium text-red-700"
              />
            )}
          </Field>
        )}
      />

      {submitError ? (
        <div
          role="alert"
          aria-live="assertive"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] font-medium text-red-800"
        >
          {submitError}
        </div>
      ) : null}

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#1e47c2] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#173ca6] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Sending inquiry..." : "Send project inquiry"}
        </button>
      </div>
    </form>
  );
}
