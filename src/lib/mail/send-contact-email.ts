import { render } from "@react-email/render";
import nodemailer from "nodemailer";
import type { ReactElement } from "react";
import { siteConfig } from "@/config/site.config";
import { CONTACT_DETAILS, SITE_DETAILS } from "@/db/data";
import { ContactEnquiryEmail } from "@/emails/contact-enquiry-email";
import { ContactNotificationEmail } from "@/emails/contact-notification-email";
import type { ContactFormValues } from "@/lib/validations/contact";

const NOTIFICATION_RECIPIENT = "flexerrlabs@gmail.com";

export interface SendContactEmailResult {
  sent: boolean;
  messageId?: string;
  reason?: string;
}

function createTransporter() {
  const host = siteConfig.mail.host?.trim();
  const user = siteConfig.mail.userName?.trim();
  const pass = siteConfig.mail.password?.trim();
  const rawPort = siteConfig.mail.port?.trim();
  const port = rawPort ? Number.parseInt(rawPort, 10) : 587;

  if (!host || !user || !pass || Number.isNaN(port)) {
    return null;
  }

  return {
    user,
    transporter: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    }),
  };
}

async function renderAndSendEmail({
  element,
  to,
  replyTo,
  subject,
}: {
  element: ReactElement;
  to: string;
  replyTo: string;
  subject: string;
}): Promise<SendContactEmailResult> {
  const mailClient = createTransporter();
  if (!mailClient) {
    console.warn(
      "Nodemailer SMTP credentials are incomplete; skipping email."
    );
    return { sent: false, reason: "SMTP_NOT_CONFIGURED" };
  }

  const [html, text] = await Promise.all([
    render(element),
    render(element, { plainText: true }),
  ]);

  const info = await mailClient.transporter.sendMail({
    from: `"${SITE_DETAILS.name}" <${mailClient.user}>`,
    to,
    replyTo,
    subject,
    html,
    text,
  });

  return {
    sent: true,
    messageId: info.messageId,
  };
}

/**
 * Renders the confirmation template and sends it to the form submitter.
 */
export async function sendContactEnquiryEmail(
  inquiry: ContactFormValues
): Promise<SendContactEmailResult> {
  const meetingLink = siteConfig.meeting.meetingLink?.trim() || undefined;
  return renderAndSendEmail({
    element: ContactEnquiryEmail({ inquiry, meetingLink }),
    to: inquiry.email,
    replyTo: CONTACT_DETAILS.email,
    subject: `We received your inquiry — ${SITE_DETAILS.name}`,
  });
}

/**
 * Renders the internal lead notification template with all enquirer details and sends it to the team.
 */
export async function sendContactNotificationEmail(
  inquiry: ContactFormValues
): Promise<SendContactEmailResult> {
  const submittedAt = new Date().toISOString();
  return renderAndSendEmail({
    element: ContactNotificationEmail({ inquiry, submittedAt }),
    to: NOTIFICATION_RECIPIENT,
    replyTo: inquiry.email,
    subject: `New Inquiry from ${inquiry.fullName} — ${inquiry.serviceScope}`,
  });
}
