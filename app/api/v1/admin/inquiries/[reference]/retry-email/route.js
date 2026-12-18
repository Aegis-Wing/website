import { NextResponse } from "next/server";
import { getInquiryByReference, updateInquiryEmailDelivery } from "../../../../../../lib/inquiry-store";
import { dispatchInquiryEmail } from "../../../../../../lib/mailer";
import { requireAdminAuth } from "../../../../../../lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request, context) {
  const auth = requireAdminAuth(request);
  if (!auth.ok) return auth.response;

  try {
    const { reference } = await context.params;
    const inquiry = getInquiryByReference(reference);

    if (!inquiry) {
      return NextResponse.json({ success: false, message: "Inquiry not found." }, { status: 404 });
    }

    const emailResult = await dispatchInquiryEmail(inquiry);
    const updated = await updateInquiryEmailDelivery(reference, emailResult, auth.session.actor || "admin");

    return NextResponse.json({
      success: true,
      email_delivery: emailResult,
      inquiry: updated,
    });
  } catch (error) {
    console.error("[ADMIN RETRY EMAIL ERROR]:", error.message);
    return NextResponse.json({ success: false, message: "Failed to retry email dispatch." }, { status: 500 });
  }
}
