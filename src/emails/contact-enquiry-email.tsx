import {
  Body,
  Button,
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
import { CONTACT_DETAILS, SITE_DETAILS } from "@/db/data";

export interface ContactEnquiryEmailProps {
  inquiry: ContactFormValues;
  meetingLink?: string;
}

export function ContactEnquiryEmail({
  inquiry,
  meetingLink,
}: ContactEnquiryEmailProps) {
  const firstName = inquiry.fullName.trim().split(/\s+/)[0] || inquiry.fullName;
  const phoneDisplay = `${inquiry.countryCode} ${inquiry.phoneNumber}`.trim();

  return (
    <Html lang="en">
      <Head />
      <Preview>
        We received your inquiry at {SITE_DETAILS.name} — here is a summary and
        what happens next.
      </Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section style={styles.header}>
            <Text style={styles.brand}>{SITE_DETAILS.name}</Text>
            <Text style={styles.eyebrow}>Project Inquiry Confirmation</Text>
          </Section>

          <Section style={styles.card}>
            <Heading as="h1" style={styles.heading}>
              Thank you, {firstName}.
            </Heading>
            <Text style={styles.paragraph}>
              We have received your project brief and logged it with our
              engineering team. You can expect a personal reply{" "}
              {CONTACT_DETAILS.responseTime.toLowerCase()} with proposed times
              for a 30-minute technical alignment call.
            </Text>

            {meetingLink ? (
              <Section style={styles.ctaWrap}>
                <Button href={meetingLink} style={styles.button}>
                  Book a Scoping Call
                </Button>
              </Section>
            ) : null}

            <Hr style={styles.divider} />

            <Text style={styles.sectionLabel}>Submission Summary</Text>

            <Section style={styles.summaryBox}>
              <SummaryRow label="Name" value={inquiry.fullName} />
              <SummaryRow label="Email" value={inquiry.email} />
              <SummaryRow label="Phone" value={phoneDisplay} />
              {inquiry.company ? (
                <SummaryRow label="Company" value={inquiry.company} />
              ) : null}
              <SummaryRow label="Service Scope" value={inquiry.serviceScope} />
              <SummaryRow
                label="Target Timeline"
                value={inquiry.timeline}
                isLast
              />
            </Section>

            <Section style={styles.detailsWrap}>
              <Text style={styles.detailsLabel}>Project Details</Text>
              <Text style={styles.detailsText}>{inquiry.details}</Text>
            </Section>

            <Hr style={styles.divider} />

            <Text style={styles.sectionLabel}>What Happens Next</Text>
            {CONTACT_DETAILS.nextSteps.map((step, index) => (
              <Text key={step} style={styles.stepText}>
                <span style={styles.stepNumber}>0{index + 1}</span>
                {step}
              </Text>
            ))}
          </Section>

          <Section style={styles.footer}>
            <Text style={styles.footerText}>
              Questions before our call? Reply directly to this email or reach
              us at{" "}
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

function SummaryRow({
  label,
  value,
  isLast = false,
}: {
  label: string;
  value: string;
  isLast?: boolean;
}) {
  return (
    <Row style={isLast ? styles.summaryRowLast : styles.summaryRow}>
      <Column style={styles.summaryLabelCol}>
        <Text style={styles.summaryLabel}>{label}</Text>
      </Column>
      <Column style={styles.summaryValueCol}>
        <Text style={styles.summaryValue}>{value}</Text>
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
    padding: "0 4px 20px",
  },
  brand: {
    fontSize: "18px",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    color: "#0F172A",
    margin: "0 0 4px",
  },
  eyebrow: {
    fontSize: "12px",
    fontWeight: 500,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "#6E6E73",
    margin: 0,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: "16px",
    border: "1px solid #E2E8F0",
    padding: "32px 28px",
  },
  heading: {
    fontSize: "24px",
    lineHeight: "1.25",
    fontWeight: 600,
    letterSpacing: "-0.025em",
    color: "#0F172A",
    margin: "0 0 12px",
  },
  paragraph: {
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#475569",
    margin: "0 0 20px",
  },
  ctaWrap: {
    margin: "4px 0 8px",
  },
  button: {
    backgroundColor: "#1E47C2",
    borderRadius: "10px",
    color: "#FFFFFF",
    fontSize: "14px",
    fontWeight: 600,
    textDecoration: "none",
    textAlign: "center",
    display: "inline-block",
    padding: "12px 20px",
  },
  divider: {
    borderColor: "#E2E8F0",
    margin: "24px 0",
  },
  sectionLabel: {
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "#6E6E73",
    margin: "0 0 12px",
  },
  summaryBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: "12px",
    border: "1px solid #E2E8F0",
    padding: "4px 16px",
  },
  summaryRow: {
    borderBottom: "1px solid #E2E8F0",
  },
  summaryRowLast: {},
  summaryLabelCol: {
    width: "36%",
    verticalAlign: "top",
    padding: "10px 8px 10px 0",
  },
  summaryValueCol: {
    width: "64%",
    verticalAlign: "top",
    padding: "10px 0",
  },
  summaryLabel: {
    fontSize: "13px",
    color: "#64748B",
    margin: 0,
  },
  summaryValue: {
    fontSize: "13.5px",
    fontWeight: 500,
    color: "#0F172A",
    margin: 0,
  },
  detailsWrap: {
    marginTop: "16px",
  },
  detailsLabel: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#64748B",
    margin: "0 0 6px",
  },
  detailsText: {
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#334155",
    backgroundColor: "#F8FAFC",
    border: "1px solid #E2E8F0",
    borderRadius: "12px",
    padding: "12px 16px",
    margin: 0,
    whiteSpace: "pre-wrap",
  },
  stepText: {
    fontSize: "14px",
    lineHeight: "1.55",
    color: "#334155",
    margin: "0 0 10px",
  },
  stepNumber: {
    display: "inline-block",
    fontSize: "12px",
    fontWeight: 600,
    color: "#1E47C2",
    marginRight: "10px",
  },
  footer: {
    padding: "20px 4px 0",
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

export default ContactEnquiryEmail;
