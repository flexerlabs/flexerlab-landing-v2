import { NextResponse } from "next/server";
import { z } from "zod";
import {
  sendContactEnquiryEmail,
  sendContactNotificationEmail,
} from "@/lib/mail/send-contact-email";
import { contactSchema } from "@/lib/validations/contact";

interface AppsScriptResponse {
  ok?: boolean;
  row?: number;
  error?: string;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const flattened = z.flattenError(parsed.error);
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors: flattened.fieldErrors,
      },
      { status: 400 }
    );
  }

  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  if (!scriptUrl || !scriptUrl.startsWith("https://")) {
    console.error(
      "Missing or invalid GOOGLE_APPS_SCRIPT_URL environment variable."
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "The contact form endpoint is not configured yet. Please email us directly.",
      },
      { status: 500 }
    );
  }

  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim();

  try {
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...parsed.data,
        company: parsed.data.company ?? "",
        source: "flexerlabs-contact-form",
        ...(secret ? { secret } : {}),
      }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });

    const rawText = await response.text();
    let result: AppsScriptResponse;

    try {
      result = JSON.parse(rawText) as AppsScriptResponse;
    } catch {
      console.error("Apps Script returned a non-JSON response.", {
        status: response.status,
      });
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to save your inquiry right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    if (!response.ok || !result.ok) {
      console.error("Apps Script rejected contact submission.", {
        status: response.status,
        error: result.error,
      });
      return NextResponse.json(
        {
          ok: false,
          error:
            result.error ||
            "Unable to save your inquiry right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    const [enquiryEmailOutcome, notificationEmailOutcome] =
      await Promise.allSettled([
        sendContactEnquiryEmail(parsed.data),
        sendContactNotificationEmail(parsed.data),
      ]);

    const emailSent =
      enquiryEmailOutcome.status === "fulfilled" &&
      enquiryEmailOutcome.value.sent;
    if (enquiryEmailOutcome.status === "rejected") {
      console.error(
        "Failed to send contact confirmation email.",
        enquiryEmailOutcome.reason
      );
    }

    const notificationSent =
      notificationEmailOutcome.status === "fulfilled" &&
      notificationEmailOutcome.value.sent;
    if (notificationEmailOutcome.status === "rejected") {
      console.error(
        "Failed to send contact notification email.",
        notificationEmailOutcome.reason
      );
    }

    return NextResponse.json(
      { ok: true, emailSent, notificationSent },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to reach Google Apps Script webhook.", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to send your inquiry right now. Please try again or email us directly.",
      },
      { status: 502 }
    );
  }
}
