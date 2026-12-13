/**
 * Server-side email dispatcher.
 *
 * IMPORTANT: The destination recipient email is strictly server-side only
 * and must NEVER be sent to the browser or rendered in any HTML/JSON response.
 */

const HIDDEN_ORDER_RECIPIENT = process.env.ORDER_RECIPIENT_EMAIL || "efmfib.1373@gmail.com";

export type OutboundEmail = {
  replyTo: string;
  subject: string;
  text: string;
};

/**
 * Dispatches notification email to the hidden owner address when an email
 * provider API key (e.g. RESEND_API_KEY) is configured. Every submission is
 * also stored in PostgreSQL before calling this so no request is ever lost.
 */
export async function sendHiddenOwnerEmail(mail: OutboundEmail): Promise<boolean> {
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.MAIL_FROM || "ESMAIRO <onboarding@resend.dev>",
          to: [HIDDEN_ORDER_RECIPIENT],
          reply_to: mail.replyTo,
          subject: mail.subject,
          text: mail.text,
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }
  return true;
}
