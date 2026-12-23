// Optional Vercel Serverless endpoint (/api/submit-inquiry).
// Set VITE_SUBMISSION_ENDPOINT=/api/submit-inquiry and CRM_WEBHOOK_URL (or RESEND_API_KEY)
// in Vercel Environment Variables to route quote/contact forms to a custom CRM or email API.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body ?? {});
  const webhookUrl = process.env.CRM_WEBHOOK_URL?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail = process.env.TEAM_INBOX_EMAIL?.trim() || 'anandnm37@gmail.com';

  try {
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!webhookRes.ok) {
        return res.status(502).json({ ok: false, error: 'Upstream CRM webhook failed' });
      }
      return res.status(200).json({ ok: true, channel: 'crm-webhook' });
    }

    if (resendApiKey) {
      const entries = Object.entries(body)
        .filter(([key]) => !key.startsWith('_'))
        .map(([key, val]) => `${key}: ${String(val)}`)
        .join('\n');

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL?.trim() || 'TruCraft Website <onboarding@resend.dev>',
          to: [recipientEmail],
          reply_to: body.replyTo || body.Email || undefined,
          subject: body.subject || 'New Website Inquiry | TRUCRAFT INTERIOR',
          text: entries,
        }),
      });

      if (!resendRes.ok) {
        return res.status(502).json({ ok: false, error: 'Resend API rejected message' });
      }
      return res.status(200).json({ ok: true, channel: 'resend' });
    }

    // Fallback to FormSubmit server-to-server forward when no custom CRM/Resend key is set
    const relayRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: body.subject || 'New Website Inquiry | TRUCRAFT INTERIOR',
          _replyto: body.replyTo || body.email || body.Email || '',
          ...body,
        }),
      }
    );

    if (!relayRes.ok) {
      return res.status(502).json({ ok: false, error: 'Email relay failed' });
    }
    return res.status(200).json({ ok: true, channel: 'email-relay' });
  } catch {
    return res.status(500).json({ ok: false, error: 'Unexpected dispatch error' });
  }
}
