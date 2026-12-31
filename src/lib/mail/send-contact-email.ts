import { render } from "@react-email/render";
import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site.config";
import { CONTACT_DETAILS, SITE_DETAILS } from "@/db/data";
import { ContactEnquiryEmail } from "@/emails/contact-enquiry-email";
import type { ContactFormValues } from "@/lib/validations/contact";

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

/**
 * Renders the React Email confirmation template and sends it to the form submitter.
 */
export async function sendContactEnquiryEmail(
  inquiry: ContactFormValues
): Promise<SendContactEmailResult> {
  const mailClient = createTransporter();
  if (!mailClient) {
    console.warn(
      "Nodemailer SMTP credentials are incomplete; skipping confirmation email."
    );
    return { sent: false, reason: "SMTP_NOT_CONFIGURED" };
  }

  const meetingLink = siteConfig.meeting.meetingLink?.trim() || undefined;
  const emailElement = ContactEnquiryEmail({ inquiry, meetingLink });

  const [html, text] = await Promise.all([
    render(emailElement),
    render(emailElement, { plainText: true }),
  ]);

  const info = await mailClient.transporter.sendMail({
    from: `"${SITE_DETAILS.name}" <${mailClient.user}>`,
    to: inquiry.email,
    replyTo: CONTACT_DETAILS.email,
    subject: `We received your inquiry — ${SITE_DETAILS.name}`,
    html,
    text,
  });

  return {
    sent: true,
    messageId: info.messageId,
  };
}
