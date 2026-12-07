"use client";

import { useEffect, useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { CONTACT_FORM_OPTIONS } from "@/db/data";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters)."),
  email: z
    .string()
    .trim()
    .email("Enter a valid work email address (e.g., name@company.com)."),
  company: z.string().trim().optional(),
  serviceScope: z
    .string()
    .min(1, "Select the primary area you need help with."),
  timeline: z.string().min(1, "Select your target timeline."),
  details: z
    .string()
    .trim()
    .min(20, "Share at least 20 characters about your project or goals."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const SERVICE_OPTIONS = CONTACT_FORM_OPTIONS.serviceScopes;

const TIMELINE_OPTIONS = CONTACT_FORM_OPTIONS.timelines;

export function ContactForm() {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic") ?? "";
  const reducedMotion = useReducedMotion();
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const formId = useId();
  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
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
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = form
  useEffect(() => {
    if (matchedScope) {
      setValue("serviceScope", matchedScope);
    }
  }, [matchedScope, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 350));
    setSubmittedName(values.fullName);
    reset();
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
            <FieldLabel htmlFor="form-rhf-demo-title">
              Full name <span aria-hidden="true" className="text-[#1e47c2]">*</span>
            </FieldLabel>
            <Input
              {...field}
              id="name"
              autoComplete="name"
              enterKeyHint="next"
              aria-invalid={fieldState.invalid}
              placeholder="Login button not working on mobile"
              className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
            />
            {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} className="text-[13.5px] font-medium text-red-700" />
            )}
          </Field>
        )}
      />

      <div className="flex flex-col gap-2">
        <label
          htmlFor={nameId}
          className="text-[14px] font-medium text-slate-900"
        >
          Full name <span aria-hidden="true" className="text-[#1e47c2]">*</span>
        </label>
        <input
          id={nameId}
          type="text"
          autoComplete="name"
          enterKeyHint="next"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? `${nameId}-error` : undefined}
          {...register("fullName")}
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
        />
        {errors.fullName ? (
          <p
            id={`${nameId}-error`}
            role="alert"
            className="text-[13.5px] font-medium text-red-700"
          >
            {errors.fullName.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor={emailId}
          className="text-[14px] font-medium text-slate-900"
        >
          Work email <span aria-hidden="true" className="text-[#1e47c2]">*</span>
        </label>
        <input
          id={emailId}
          type="email"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${emailId}-error` : undefined}
          {...register("email")}
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
        />
        {errors.email ? (
          <p
            id={`${emailId}-error`}
            role="alert"
            className="text-[13.5px] font-medium text-red-700"
          >
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor={companyId}
          className="text-[14px] font-medium text-slate-900"
        >
          Company or team
        </label>
        <input
          id={companyId}
          type="text"
          autoComplete="organization"
          enterKeyHint="next"
          {...register("company")}
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor={scopeId}
          className="text-[14px] font-medium text-slate-900"
        >
          Primary focus{" "}
          <span aria-hidden="true" className="text-[#1e47c2]">*</span>
        </label>
        <select
          id={scopeId}
          aria-invalid={Boolean(errors.serviceScope)}
          aria-describedby={errors.serviceScope ? `${scopeId}-error` : undefined}
          {...register("serviceScope")}
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
        >
          <option value="">Select a service area</option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.serviceScope ? (
          <p
            id={`${scopeId}-error`}
            role="alert"
            className="text-[13.5px] font-medium text-red-700"
          >
            {errors.serviceScope.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor={timelineId}
          className="text-[14px] font-medium text-slate-900"
        >
          Target timeline{" "}
          <span aria-hidden="true" className="text-[#1e47c2]">*</span>
        </label>
        <select
          id={timelineId}
          aria-invalid={Boolean(errors.timeline)}
          aria-describedby={
            errors.timeline ? `${timelineId}-error` : undefined
          }
          {...register("timeline")}
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
        >
          <option value="">Select a timeline</option>
          {TIMELINE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.timeline ? (
          <p
            id={`${timelineId}-error`}
            role="alert"
            className="text-[13.5px] font-medium text-red-700"
          >
            {errors.timeline.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor={detailsId}
          className="text-[14px] font-medium text-slate-900"
        >
          Project goals &amp; context{" "}
          <span aria-hidden="true" className="text-[#1e47c2]">*</span>
        </label>
        <p id={`${detailsId}-hint`} className="text-[13px] text-slate-500">
          Briefly describe your current stack, key deliverables, or constraints
          (minimum 20 characters).
        </p>
        <textarea
          id={detailsId}
          rows={5}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={
            errors.details
              ? `${detailsId}-hint ${detailsId}-error`
              : `${detailsId}-hint`
          }
          {...register("details")}
          className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base text-slate-950 placeholder:text-slate-400 focus-visible:border-[#1e47c2] aria-[invalid=true]:border-red-600"
        />
        {errors.details ? (
          <p
            id={`${detailsId}-error`}
            role="alert"
            className="text-[13.5px] font-medium text-red-700"
          >
            {errors.details.message}
          </p>
        ) : null}
      </div>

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
