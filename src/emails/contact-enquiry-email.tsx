import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { CSSProperties } from "react";
import type { ContactFormValues } from "@/lib/validations/contact";
import { CONTACT_DETAILS, SITE_DETAILS } from "@/db/data";

export interface ContactEnquiryEmailProps {
  inquiry: ContactFormValues;
  meetingLink?: string;
}

export function ContactEnquiryEmail({ inquiry }: ContactEnquiryEmailProps) {
  const firstName =
    inquiry.fullName.trim().split(/\s+/)[0] || inquiry.fullName;

  return (
    <Html lang="en">
      <Head />
      <Preview>
        Thanks for reaching out to {SITE_DETAILS.name}. Our team will get back
        to you soon.
      </Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section style={styles.header}>
            <Text style={styles.brand}>{SITE_DETAILS.name}</Text>
          </Section>

          <Section style={styles.card}>
            <Heading as="h1" style={styles.heading}>
              Hi {firstName},
            </Heading>
            <Text style={styles.paragraph}>
              Thanks for reaching out to {SITE_DETAILS.name}. Our team has
              received your inquiry and will reach out to you{" "}
              {CONTACT_DETAILS.responseTime.toLowerCase()} through your contact
              details.
            </Text>

            <Hr style={styles.divider} />

            <Text style={styles.signOff}>
              Best regards,
              <br />
              The {SITE_DETAILS.name} Team
            </Text>
          </Section>

          <Section style={styles.footer}>
            <Text style={styles.footerText}>
              Need to add anything? Reply to this email or write to{" "}
              <Link
                href={`mailto:${CONTACT_DETAILS.email}`}
                style={styles.footerLink}
              >
                {CONTACT_DETAILS.email}
              </Link>
              .
            </Text>
            <Text style={styles.footerMeta}>
              © {SITE_DETAILS.copyrightYear} {SITE_DETAILS.name} ·{" "}
              <Link href={SITE_DETAILS.url} style={styles.footerLink}>
                {SITE_DETAILS.url.replace(/^https?:\/\//, "")}
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const styles: Record<string, CSSProperties> = {
  body: {
    backgroundColor: "#F5F5F7",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    margin: 0,
    padding: "32px 16px",
    color: "#1D1D1F",
  },
  container: {
    maxWidth: "560px",
    margin: "0 auto",
  },
  header: {
    padding: "0 4px 16px",
  },
  brand: {
    fontSize: "18px",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    color: "#0F172A",
    margin: 0,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: "16px",
    border: "1px solid #E2E8F0",
    padding: "32px 28px",
  },
  heading: {
    fontSize: "22px",
    lineHeight: "1.3",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    color: "#0F172A",
    margin: "0 0 12px",
  },
  paragraph: {
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#475569",
    margin: 0,
  },
  divider: {
    borderColor: "#E2E8F0",
    margin: "24px 0 20px",
  },
  signOff: {
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#334155",
    margin: 0,
  },
  footer: {
    padding: "18px 4px 0",
  },
  footerText: {
    fontSize: "13px",
    lineHeight: "1.5",
    color: "#6E6E73",
    margin: "0 0 6px",
  },
  footerMeta: {
    fontSize: "12px",
    color: "#94A3B8",
    margin: 0,
  },
  footerLink: {
    color: "#1E47C2",
    textDecoration: "none",
  },
};

ContactEnquiryEmail.PreviewProps = {
  inquiry: {
    fullName: "Alex Rivera",
    email: "alex@acme.io",
    countryCode: "+1",
    phoneNumber: "4155550192",
    company: "Acme Labs",
    serviceScope: "Web Platform & Engineering",
    timeline: "1–3 months",
    details:
      "We are rebuilding our customer onboarding portal in Next.js and need help with architecture, design system implementation, and performance optimization.",
  },
} satisfies ContactEnquiryEmailProps;

export default ContactEnquiryEmail;
