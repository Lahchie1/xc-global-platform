import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { createAdminClient } from "@/lib/supabase/admin";

const resend = new Resend(process.env.RESEND_API_KEY);

interface ReferrerPayload {
  fullName: string;
  email: string;
  phone: string;
  category: string;
  bankName?: string;
  accountNumber?: string;
  accountName?: string;
}

interface ReferredBusinessPayload {
  businessName: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  serviceInterest: string;
  website?: string;
  context?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const referrer: ReferrerPayload = body?.referrer;
    const businesses: ReferredBusinessPayload[] = Array.isArray(body?.businesses)
      ? body.businesses
      : [];
    const confirmations = body?.confirmations;

    if (
      !referrer?.fullName?.trim() ||
      !referrer?.email?.trim() ||
      !referrer?.phone?.trim() ||
      !referrer?.category?.trim()
    ) {
      return NextResponse.json(
        { error: "All required referrer fields must be completed." },
        { status: 400 }
      );
    }

    if (businesses.length === 0) {
      return NextResponse.json(
        { error: "Please add at least one referred business." },
        { status: 400 }
      );
    }

    for (const biz of businesses) {
      if (
        !biz.businessName?.trim() ||
        !biz.contactName?.trim() ||
        !biz.contactEmail?.trim() ||
        !biz.contactPhone?.trim() ||
        !biz.serviceInterest?.trim()
      ) {
        return NextResponse.json(
          { error: "Please complete all required fields for each referred business." },
          { status: 400 }
        );
      }
    }

    if (!confirmations?.permission || !confirmations?.terms) {
      return NextResponse.json(
        { error: "Please accept both confirmation checkboxes before submitting." },
        { status: 400 }
      );
    }

    // Store in Supabase (graceful fallback if migration not yet applied)
    try {
      const adminClient = createAdminClient();
      const rows = businesses.map((biz) => ({
        referrer_name: referrer.fullName.trim(),
        referrer_email: referrer.email.trim(),
        referrer_phone: referrer.phone.trim(),
        referrer_category: referrer.category.trim(),
        bank_name: referrer.bankName?.trim() || null,
        account_number: referrer.accountNumber?.trim() || null,
        account_name: referrer.accountName?.trim() || null,
        business_name: biz.businessName.trim(),
        contact_name: biz.contactName.trim(),
        contact_email: biz.contactEmail.trim(),
        contact_phone: biz.contactPhone.trim(),
        service_interest: biz.serviceInterest.trim(),
        business_website: biz.website?.trim() || null,
        additional_context: biz.context?.trim() || null,
        confirmed_permission: true,
        agreed_terms: true,
        status: "pending",
      }));

      const { error: dbError } = await adminClient.from("referrals").insert(rows);
      if (dbError) {
        console.warn("[Referrals API] Supabase insert note:", dbError.message);
      }

      // Also deliver a copy to the Admin Dashboard Inbox (public.received_emails)
      const subjectLine = `[Referral] ${referrer.fullName.trim()} referred ${businesses.length} business${businesses.length > 1 ? "es" : ""}`;
      const plainSummary = [
        `Referrer: ${referrer.fullName.trim()} (${referrer.category.trim()})`,
        `Email: ${referrer.email.trim()}`,
        `Phone / WhatsApp: ${referrer.phone.trim()}`,
        "",
        ...businesses.map(
          (biz, idx) =>
            `--- Referred Business #${idx + 1} ---\n` +
            `Business Name: ${biz.businessName.trim()}\n` +
            `Contact Person: ${biz.contactName.trim()}\n` +
            `Contact Email: ${biz.contactEmail.trim()}\n` +
            `Contact Phone: ${biz.contactPhone.trim()}\n` +
            `Service of Interest: ${biz.serviceInterest.trim()}\n` +
            (biz.website?.trim() ? `Website / Social: ${biz.website.trim()}\n` : "") +
            (biz.context?.trim() ? `Context: ${biz.context.trim()}\n` : "")
        ),
      ].join("\n");

      const inboxHtml = `
        <div style="font-family: sans-serif; color: #111827; line-height: 1.6;">
          <h3 style="margin: 0 0 8px;">New Referral Submission</h3>
          <p style="margin: 2px 0;"><strong>Referrer:</strong> ${referrer.fullName.trim()} (${referrer.category.trim()})</p>
          <p style="margin: 2px 0;"><strong>Email:</strong> ${referrer.email.trim()}</p>
          <p style="margin: 2px 0;"><strong>Phone / WhatsApp:</strong> ${referrer.phone.trim()}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 14px 0;" />
          ${businesses
            .map(
              (biz, idx) => `
              <div style="margin-bottom: 12px; padding: 12px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px;">
                <p style="margin: 0 0 6px; font-weight: 700;">Referred Business #${idx + 1}: ${biz.businessName.trim()}</p>
                <p style="margin: 2px 0;"><strong>Contact:</strong> ${biz.contactName.trim()}</p>
                <p style="margin: 2px 0;"><strong>Email:</strong> ${biz.contactEmail.trim()}</p>
                <p style="margin: 2px 0;"><strong>Phone:</strong> ${biz.contactPhone.trim()}</p>
                <p style="margin: 2px 0;"><strong>Service:</strong> ${biz.serviceInterest.trim()}</p>
                ${biz.website?.trim() ? `<p style="margin: 2px 0;"><strong>Website / Social:</strong> ${biz.website.trim()}</p>` : ""}
                ${biz.context?.trim() ? `<p style="margin: 2px 0;"><strong>Context:</strong> ${biz.context.trim()}</p>` : ""}
              </div>`
            )
            .join("")}
        </div>
      `;

      const { error: inboxError } = await adminClient
        .from("received_emails")
        .insert({
          resend_email_id: `referral-${crypto.randomUUID()}`,
          from_email: referrer.email.trim(),
          from_name: referrer.fullName.trim(),
          to_email: "hello@xcglobalhq.com",
          subject: subjectLine,
          body_text: plainSummary,
          body_html: inboxHtml,
          is_read: false,
          received_at: new Date().toISOString(),
        });

      if (inboxError) {
        console.warn("[Referrals API] Inbox insert note:", inboxError.message);
      }
    } catch (dbErr) {
      console.warn("[Referrals API] Supabase warning:", dbErr);
    }

    // Send notification email via Resend
    if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "re_placeholder") {
      const fromEmail = process.env.NOTIFICATION_EMAIL_FROM || "hello@xcglobalhq.com";
      const toEmail = process.env.NOTIFICATION_EMAIL_TO || "xcglobalproject@gmail.com";

      const businessHtml = businesses
        .map(
          (biz, idx) => `
          <div style="margin-top: 16px; padding: 16px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h4 style="margin: 0 0 10px; font-size: 14px; color: #111827;">Referred Business #${idx + 1}: ${biz.businessName}</h4>
            <p style="margin: 4px 0; font-size: 13px; color: #374151;"><strong>Contact Person:</strong> ${biz.contactName}</p>
            <p style="margin: 4px 0; font-size: 13px; color: #374151;"><strong>Contact Email:</strong> <a href="mailto:${biz.contactEmail}" style="color: #DB833A;">${biz.contactEmail}</a></p>
            <p style="margin: 4px 0; font-size: 13px; color: #374151;"><strong>Contact Phone:</strong> ${biz.contactPhone}</p>
            <p style="margin: 4px 0; font-size: 13px; color: #374151;"><strong>Service of Interest:</strong> ${biz.serviceInterest}</p>
            ${biz.website ? `<p style="margin: 4px 0; font-size: 13px; color: #374151;"><strong>Website / Social:</strong> ${biz.website}</p>` : ""}
            ${biz.context ? `<p style="margin: 4px 0; font-size: 13px; color: #374151;"><strong>Context:</strong> ${biz.context}</p>` : ""}
          </div>`
        )
        .join("");

      const hasBank =
        referrer.bankName?.trim() ||
        referrer.accountNumber?.trim() ||
        referrer.accountName?.trim();

      await resend.emails.send({
        from: fromEmail.includes("<") ? fromEmail : `XC Global <${fromEmail}>`,
        to: [toEmail],
        replyTo: referrer.email.trim(),
        subject: `[Referral] ${referrer.fullName} referred ${businesses.length} business${businesses.length > 1 ? "es" : ""}`,
        html: `
          <div style="font-family: sans-serif; max-width: 640px; margin: 0 auto; color: #111827;">
            <div style="background: #111827; padding: 24px 32px; border-radius: 12px 12px 0 0;">
              <h1 style="color: #DB833A; margin: 0; font-size: 18px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">
                XC Global — New Referral Submission
              </h1>
            </div>
            <div style="background: #ffffff; padding: 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
              <h3 style="font-size: 13px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 12px;">Referrer Details</h3>
              <p style="margin: 4px 0; font-size: 13px;"><strong>Name:</strong> ${referrer.fullName}</p>
              <p style="margin: 4px 0; font-size: 13px;"><strong>Email:</strong> <a href="mailto:${referrer.email}" style="color: #DB833A;">${referrer.email}</a></p>
              <p style="margin: 4px 0; font-size: 13px;"><strong>Phone / WhatsApp:</strong> ${referrer.phone}</p>
              <p style="margin: 4px 0; font-size: 13px;"><strong>Category:</strong> ${referrer.category}</p>
              ${
                hasBank
                  ? `<p style="margin: 8px 0 0; font-size: 13px;"><strong>Bank Details:</strong> ${referrer.bankName || ""} • ${referrer.accountNumber || ""} • ${referrer.accountName || ""}</p>`
                  : `<p style="margin: 8px 0 0; font-size: 12px; color: #6b7280;"><em>Bank details deferred until eligible for first payout.</em></p>`
              }

              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
              <h3 style="font-size: 13px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 8px;">Referred Businesses (${businesses.length})</h3>
              ${businessHtml}

              <div style="margin-top: 24px; padding: 14px; background: #f9fafb; border-radius: 8px; font-size: 12px; color: #9ca3af;">
                Received via xcglobalhq.com/refer-and-earn • ${new Date().toUTCString()}
              </div>
            </div>
          </div>
        `,
      });
    }

    return NextResponse.json({ success: true, count: businesses.length });
  } catch (error) {
    console.error("[Referrals API Error]", error);
    return NextResponse.json(
      { error: "Failed to submit referral. Please try again." },
      { status: 500 }
    );
  }
}
