import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";
import type { CSSProperties } from "react";
import type { ContactFormValues } from "@/lib/validations/contact";
import { SITE_DETAILS } from "@/db/data";

export interface ContactNotificationEmailProps {
  inquiry: ContactFormValues;
  submittedAt?: string;
}

export function ContactNotificationEmail({
  inquiry,
  submittedAt,
}: ContactNotificationEmailProps) {
  const phoneDisplay = `${inquiry.countryCode} ${inquiry.phoneNumber}`.trim();
  const phoneHref = `tel:${phoneDisplay.replace(/\s+/g, "")}`;

  return (
    <Html lang="en">
      <Head />
      <Preview>
        New inquiry from {inquiry.fullName} ({inquiry.serviceScope})
      </Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section style={styles.header}>
            <Text style={styles.eyebrow}>{SITE_DETAILS.name} · New Lead</Text>
            <Heading as="h1" style={styles.heading}>
              New Project Inquiry
            </Heading>
          </Section>

          <Section style={styles.card}>
            <Text style={styles.leadText}>
              <strong>{inquiry.fullName}</strong> submitted a contact form
              inquiry. Reply directly to this email to respond to them.
            </Text>

            <Section style={styles.summaryBox}>
              <DetailRow label="Full Name" value={inquiry.fullName} />
              <DetailRow
                label="Email"
                value={inquiry.email}
                href={`mailto:${inquiry.email}`}
              />
              <DetailRow
                label="Phone"
                value={phoneDisplay}
                href={phoneHref}
              />
              <DetailRow
                label="Company"
                value={inquiry.company?.trim() || "Not provided"}
              />
              <DetailRow label="Service Scope" value={inquiry.serviceScope} />
              <DetailRow
                label="Target Timeline"
                value={inquiry.timeline}
                isLast={!submittedAt}
              />
              {submittedAt ? (
                <DetailRow label="Submitted At" value={submittedAt} isLast />
              ) : null}
            </Section>

            <Hr style={styles.divider} />

            <Text style={styles.sectionLabel}>Project Details</Text>
            <Text style={styles.detailsText}>{inquiry.details}</Text>
          </Section>

          <Section style={styles.footer}>
            <Text style={styles.footerText}>
              Sent automatically from the {SITE_DETAILS.name} contact form.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

function DetailRow({
  label,
  value,
  href,
  isLast = false,
}: {
  label: string;
  value: string;
  href?: string;
  isLast?: boolean;
}) {
  return (
    <Row style={isLast ? styles.rowLast : styles.row}>
      <Column style={styles.labelCol}>
        <Text style={styles.label}>{label}</Text>
      </Column>
      <Column style={styles.valueCol}>
        {href ? (
          <Link href={href} style={styles.valueLink}>
            {value}
          </Link>
        ) : (
          <Text style={styles.value}>{value}</Text>
        )}
      </Column>
    </Row>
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
    maxWidth: "600px",
    margin: "0 auto",
  },
  header: {
    padding: "0 4px 16px",
  },
  eyebrow: {
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "#1E47C2",
    margin: "0 0 6px",
  },
  heading: {
    fontSize: "24px",
    lineHeight: "1.25",
    fontWeight: 600,
    letterSpacing: "-0.025em",
    color: "#0F172A",
    margin: 0,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: "16px",
    border: "1px solid #E2E8F0",
    padding: "28px",
  },
  leadText: {
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#475569",
    margin: "0 0 20px",
  },
  summaryBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: "12px",
    border: "1px solid #E2E8F0",
    padding: "4px 16px",
  },
  row: {
    borderBottom: "1px solid #E2E8F0",
  },
  rowLast: {},
  labelCol: {
    width: "34%",
    verticalAlign: "top",
    padding: "10px 8px 10px 0",
  },
  valueCol: {
    width: "66%",
    verticalAlign: "top",
    padding: "10px 0",
  },
  label: {
    fontSize: "13px",
    color: "#64748B",
    margin: 0,
  },
  value: {
    fontSize: "13.5px",
    fontWeight: 500,
    color: "#0F172A",
    margin: 0,
  },
  valueLink: {
    fontSize: "13.5px",
    fontWeight: 500,
    color: "#1E47C2",
    textDecoration: "none",
  },
  divider: {
    borderColor: "#E2E8F0",
    margin: "22px 0 18px",
  },
  sectionLabel: {
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "#6E6E73",
    margin: "0 0 10px",
  },
  detailsText: {
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#1E293B",
    backgroundColor: "#F8FAFC",
    border: "1px solid #E2E8F0",
    borderRadius: "12px",
    padding: "14px 16px",
    margin: 0,
    whiteSpace: "pre-wrap",
  },
  footer: {
    padding: "16px 4px 0",
  },
  footerText: {
    fontSize: "12px",
    color: "#94A3B8",
    margin: 0,
  },
};

ContactNotificationEmail.PreviewProps = {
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
  submittedAt: "2026-12-31 17:15 IST",
} satisfies ContactNotificationEmailProps;

export default ContactNotificationEmail;
