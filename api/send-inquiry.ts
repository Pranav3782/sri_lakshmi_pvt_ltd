import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

const DEFAULT_COMPANY_EMAILS = [
  'rishimuni413@gmail.com',
  'pathakavinash685@gmail.com',
];
const COMPANY_PHONE = '+91 77769 09413';
const COMPANY_PUBLIC_EMAIL = 'rishimuni413@gmail.com';
const COMPANY_PROPRIETOR = 'Rishimuni Pathak';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface InquiryPayload {
  name: string;
  companyName?: string;
  email: string;
  phone: string;
  service: string;
  manpowerCategory?: string;
  headcount?: string;
  subject?: string;
  message?: string;
  source: string;
  recipientEmails?: string[];
  _gotcha?: string;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 6;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sendJson(res: ServerResponse, statusCode: number, body: Record<string, unknown>) {
  if (res.writableEnded) return;
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function parseRecipientList(rawList: unknown): string[] {
  const items = Array.isArray(rawList)
    ? rawList.map((v) => String(v))
    : typeof rawList === 'string'
      ? rawList.split(/[,\s;]+/)
      : [];
  const valid = items
    .map((s) => s.trim())
    .filter((s) => EMAIL_REGEX.test(s));
  return Array.from(new Set(valid));
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  if ('body' in req && (req as { body?: unknown }).body !== undefined) {
    const preParsed = (req as { body?: unknown }).body;
    if (typeof preParsed === 'string') {
      return preParsed ? JSON.parse(preParsed) : {};
    }
    return preParsed ?? {};
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    if (Buffer.concat(chunks).length > 64 * 1024) {
      throw new Error('Payload too large');
    }
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

async function sendViaResend(params: {
  apiKey: string;
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: params.from,
        to: params.to,
        reply_to: params.replyTo,
        subject: params.subject,
        html: params.html,
        text: params.text,
      }),
      signal: controller.signal,
    });
    const data = (await resp.json().catch(() => null)) as { id?: string; message?: string } | null;
    if (!resp.ok || !data?.id) {
      console.error('[send-inquiry] Resend rejected email:', resp.status, data?.message || 'Unknown');
      return false;
    }
    return true;
  } catch (err) {
    console.error('[send-inquiry] Resend error:', err instanceof Error ? err.message : err);
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      sendJson(res, 405, { ok: false, error: 'Method not allowed. Use POST.' });
      return;
    }

    const forwarded = req.headers['x-forwarded-for'];
    const clientIp =
      (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0])?.trim() ||
      req.socket?.remoteAddress ||
      'unknown';

    if (isRateLimited(clientIp)) {
      sendJson(res, 429, {
        ok: false,
        error: 'Too many requests. Please wait a minute before submitting again.',
      });
      return;
    }

    let body: Partial<InquiryPayload>;
    try {
      body = (await readJsonBody(req)) as Partial<InquiryPayload>;
    } catch {
      sendJson(res, 400, { ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Honeypot spam protection
    if (typeof body._gotcha === 'string' && body._gotcha.trim().length > 0) {
      sendJson(res, 400, { ok: false, error: 'Spam check failed.' });
      return;
    }

    const name = String(body.name || '').trim();
    const companyName = String(body.companyName || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const service = String(body.service || '').trim();
    const manpowerCategory = String(body.manpowerCategory || '').trim();
    const headcount = String(body.headcount || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();
    const source = String(body.source || 'Website Form').trim();

    if (!name || name.length > 120) {
      sendJson(res, 400, { ok: false, error: 'Please enter a valid full name.' });
      return;
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (!/^[0-9+\-\s()]{8,18}$/.test(phone)) {
      sendJson(res, 400, { ok: false, error: 'Please enter a valid phone number.' });
      return;
    }
    if (!service) {
      sendJson(res, 400, { ok: false, error: 'Please select a service.' });
      return;
    }
    if (message.length > 3000) {
      sendJson(res, 400, { ok: false, error: 'Message is too long (max 3000 characters).' });
      return;
    }

    const envRecipients = parseRecipientList(process.env.COMPANY_INQUIRY_EMAIL);
    const bodyRecipients = parseRecipientList(body.recipientEmails);
    const companyRecipients =
      envRecipients.length > 0
        ? envRecipients
        : bodyRecipients.length > 0
          ? bodyRecipients
          : DEFAULT_COMPANY_EMAILS;

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const resendFrom = process.env.RESEND_FROM_EMAIL?.trim() || 'onboarding@resend.dev';
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || 465);

    if (!resendApiKey && (!smtpUser || !smtpPass)) {
      console.error('[send-inquiry] Missing email provider credentials (SMTP_USER/SMTP_PASS or RESEND_API_KEY).');
      sendJson(res, 503, {
        ok: false,
        companyEmailSent: false,
        customerEmailSent: false,
        error: 'Email service is not configured on the server.',
      });
      return;
    }

    const submittedAt = new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'medium',
      timeZone: 'Asia/Kolkata',
    }).format(new Date());

    const displayMessage = message || 'No additional message provided.';
    const companySubject = subject
      ? `New Customer Inquiry – Sri Laxmi Enterprises Service (${subject})`
      : 'New Customer Inquiry – Sri Laxmi Enterprises Service';

    const companyHtml = `
      <div style="font-family: Arial, Helvetica, sans-serif; max-width: 640px; margin: 0 auto; background: #ffffff; border: 1px solid #e8e4dc;">
        <div style="background: #171717; color: #ffffff; padding: 20px 24px; border-bottom: 4px solid #f36b21;">
          <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #f36b21; font-weight: bold;">
            Sri Laxmi Enterprises Service (Riddhi &amp; Siddhi)
          </div>
          <h2 style="margin: 6px 0 0; font-size: 20px; color: #ffffff;">New Customer Inquiry</h2>
        </div>
        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #343434;">
            <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold; width: 170px;">Customer Full Name</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(name)}</td></tr>
            ${companyName ? `<tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Company Name</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(companyName)}</td></tr>` : ''}
            <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Customer Email</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;"><a href="mailto:${escapeHtml(email)}" style="color: #f36b21;">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Phone Number</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Selected Service</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(service)}</td></tr>
            ${manpowerCategory ? `<tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Manpower Category</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(manpowerCategory)}</td></tr>` : ''}
            ${headcount ? `<tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Estimated Headcount</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(headcount)}</td></tr>` : ''}
            ${subject ? `<tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Subject</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(subject)}</td></tr>` : ''}
            <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Source Page</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(source)}</td></tr>
            <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Submitted At (IST)</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(submittedAt)}</td></tr>
          </table>
          <div style="margin-top: 18px; padding: 14px; background: #f7f5ef; border-left: 4px solid #f36b21;">
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #777777; font-weight: bold; margin-bottom: 6px;">Message / Requirements</div>
            <div style="font-size: 14px; color: #171717; white-space: pre-wrap;">${escapeHtml(displayMessage)}</div>
          </div>
        </div>
      </div>
    `;

    const companyText = [
      'New Customer Inquiry – Sri Laxmi Enterprises Service',
      '--------------------------------------------------',
      `Customer Full Name: ${name}`,
      companyName ? `Company Name: ${companyName}` : null,
      `Customer Email: ${email}`,
      `Phone Number: ${phone}`,
      `Selected Service: ${service}`,
      manpowerCategory ? `Manpower Category: ${manpowerCategory}` : null,
      headcount ? `Estimated Headcount: ${headcount}` : null,
      subject ? `Subject: ${subject}` : null,
      `Source Page: ${source}`,
      `Submission Date & Time (IST): ${submittedAt}`,
      '',
      'Message / Requirements:',
      displayMessage,
    ]
      .filter(Boolean)
      .join('\n');

    const customerSubject = 'Your Inquiry Has Been Received – Sri Laxmi Enterprises Service';
    const customerHtml = `
      <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e8e4dc;">
        <div style="background: #171717; color: #ffffff; padding: 20px 24px; border-bottom: 4px solid #f36b21;">
          <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #f36b21; font-weight: bold;">
            Sri Laxmi Enterprises Service (Riddhi &amp; Siddhi)
          </div>
          <h2 style="margin: 6px 0 0; font-size: 19px; color: #ffffff;">Your Inquiry Has Been Received</h2>
        </div>
        <div style="padding: 24px; font-size: 14px; line-height: 1.6; color: #343434;">
          <p style="margin-top: 0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
          <p>Thank you for contacting <strong>Sri Laxmi Enterprises Service (Riddhi &amp; Siddhi)</strong>.</p>
          <p>We have successfully received your inquiry. Our team will review your requirements and get back to you as soon as possible.</p>
          <div style="margin: 18px 0; padding: 16px; background: #f7f5ef; border: 1px solid #e8e4dc; border-left: 4px solid #f36b21;">
            <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.8px; color: #f36b21; font-weight: bold; margin-bottom: 8px;">Your inquiry details</div>
            <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 4px 0;"><strong>Service:</strong> ${escapeHtml(service)}</p>
            <p style="margin: 4px 0;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>
            <p style="margin: 4px 0;"><strong>Message:</strong> ${escapeHtml(displayMessage)}</p>
          </div>
          <p>Thank you for choosing Sri Laxmi Enterprises Service.</p>
          <div style="margin-top: 22px; padding-top: 16px; border-top: 1px solid #e8e4dc; font-size: 13px; color: #555555;">
            <strong style="color: #171717;">Best Regards,</strong><br />
            Sri Laxmi Enterprises Service<br />
            ${escapeHtml(COMPANY_PROPRIETOR)}<br />
            Contact: ${escapeHtml(COMPANY_PHONE)}
          </div>
        </div>
      </div>
    `;

    const customerText = [
      `Dear ${name},`,
      '',
      'Thank you for contacting Sri Laxmi Enterprises Service (Riddhi & Siddhi).',
      'We have successfully received your inquiry. Our team will review your requirements and get back to you as soon as possible.',
      '',
      'Your inquiry details:',
      `Name: ${name}`,
      `Service: ${service}`,
      `Phone: ${phone}`,
      `Message: ${displayMessage}`,
      '',
      'Thank you for choosing Sri Laxmi Enterprises Service.',
      '',
      'Best Regards,',
      'Sri Laxmi Enterprises Service',
      COMPANY_PROPRIETOR,
      `Contact: ${COMPANY_PHONE}`,
    ].join('\n');

    let companyEmailSent = false;
    let customerEmailSent = false;

    if (resendApiKey) {
      companyEmailSent = await sendViaResend({
        apiKey: resendApiKey,
        from: `Sri Laxmi Enterprises Service <${resendFrom}>`,
        to: companyRecipients,
        replyTo: email,
        subject: companySubject,
        html: companyHtml,
        text: companyText,
      });

      if (companyEmailSent) {
        customerEmailSent = await sendViaResend({
          apiKey: resendApiKey,
          from: `Sri Laxmi Enterprises Service <${resendFrom}>`,
          to: [email],
          replyTo: COMPANY_PUBLIC_EMAIL,
          subject: customerSubject,
          html: customerHtml,
          text: customerText,
        });
      }
    } else if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      });

      try {
        const companyInfo = await transporter.sendMail({
          from: `"Sri Laxmi Enterprises Service Website" <${smtpUser}>`,
          to: companyRecipients,
          replyTo: email,
          subject: companySubject,
          text: companyText,
          html: companyHtml,
        });
        const acceptedSet = new Set(
          (companyInfo.accepted || []).map((addr) => String(addr).toLowerCase())
        );
        companyEmailSent = companyRecipients.every((addr) => acceptedSet.has(addr.toLowerCase()));
      } catch (err) {
        console.error('[send-inquiry] Company notification email failed:', err instanceof Error ? err.message : err);
        companyEmailSent = false;
      }

      if (companyEmailSent) {
        try {
          const customerInfo = await transporter.sendMail({
            from: `"Sri Laxmi Enterprises Service" <${smtpUser}>`,
            to: email,
            replyTo: COMPANY_PUBLIC_EMAIL,
            subject: customerSubject,
            text: customerText,
            html: customerHtml,
          });
          customerEmailSent = Array.isArray(customerInfo.accepted) && customerInfo.accepted.length > 0;
        } catch (err) {
          console.error('[send-inquiry] Customer confirmation email failed:', err instanceof Error ? err.message : err);
          customerEmailSent = false;
        }
      }
    }

    if (!companyEmailSent) {
      sendJson(res, 502, {
        ok: false,
        companyEmailSent: false,
        customerEmailSent: false,
        error: 'Unable to submit your request right now. Please try again or contact us directly at +91 77769 09413.',
      });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      companyEmailSent: true,
      customerEmailSent,
      recipientsAccepted: companyRecipients.length,
    });
  } catch (err) {
    console.error('[send-inquiry] Unexpected handler error:', err instanceof Error ? err.message : err);
    sendJson(res, 500, {
      ok: false,
      companyEmailSent: false,
      customerEmailSent: false,
      error: 'Unable to submit your request right now. Please try again or contact us directly at +91 77769 09413.',
    });
  }
}
