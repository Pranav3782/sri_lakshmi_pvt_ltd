import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';
import { COMPANY_INFO, FORM_DESTINATION_EMAIL } from '../src/data/companyData';

export interface InquiryPayload {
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
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  if ('body' in req && (req as { body?: unknown }).body !== undefined) {
    const preParsed = (req as { body?: unknown }).body;
    if (typeof preParsed === 'string') {
      return JSON.parse(preParsed);
    }
    return preParsed;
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

export async function handleSendInquiry(req: IncomingMessage, res: ServerResponse): Promise<void> {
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

  // Honeypot spam trap
  if (typeof body._gotcha === 'string' && body._gotcha.trim().length > 0) {
    sendJson(res, 400, { ok: false, error: 'Spam check failed.' });
    return;
  }

  const name = (body.name || '').trim();
  const companyName = (body.companyName || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();
  const service = (body.service || '').trim();
  const manpowerCategory = (body.manpowerCategory || '').trim();
  const headcount = (body.headcount || '').trim();
  const subject = (body.subject || '').trim();
  const message = (body.message || '').trim();
  const source = (body.source || 'Website Form').trim();

  if (!name || name.length > 120) {
    sendJson(res, 400, { ok: false, error: 'Please enter a valid full name.' });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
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

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const companyRecipient = process.env.COMPANY_INQUIRY_EMAIL?.trim() || FORM_DESTINATION_EMAIL;

  if (!smtpUser || !smtpPass) {
    sendJson(res, 503, {
      ok: false,
      error:
        'Email server is not configured yet. Please set SMTP_USER and SMTP_PASS (Gmail App Password) in .env.local or Vercel Environment Variables, or call +91 77769 09413.',
    });
    return;
  }

  const submittedAt = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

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

  const displayMessage = message || 'No additional message provided.';
  const companySubject = subject
    ? `${subject} – Sri Laxmi Enterprises Service`
    : 'New Customer Inquiry – Sri Laxmi Enterprises Service';

  const companyHtml = `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 640px; margin: 0 auto; background: #ffffff; border: 1px solid #e8e4dc;">
      <div style="background: #171717; color: #ffffff; padding: 20px 24px; border-bottom: 4px solid #f36b21;">
        <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #f36b21; font-weight: bold;">
          Sri Laxmi Enterprises Service (Riddhi &amp; Siddhi)
        </div>
        <h2 style="margin: 6px 0 0; font-size: 20px; color: #ffffff;">New Customer Inquiry Received</h2>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #343434;">
          <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold; width: 170px;">Customer Full Name</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(name)}</td></tr>
          ${companyName ? `<tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Company Name</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(companyName)}</td></tr>` : ''}
          <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Email Address</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;"><a href="mailto:${escapeHtml(email)}" style="color: #f36b21;">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Phone Number</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Selected Service</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(service)}</td></tr>
          ${manpowerCategory ? `<tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Manpower Category</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(manpowerCategory)}</td></tr>` : ''}
          ${headcount ? `<tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Estimated Headcount</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(headcount)}</td></tr>` : ''}
          <tr><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4; font-weight: bold;">Form Source</td><td style="padding: 8px 10px; border-bottom: 1px solid #f0ece4;">${escapeHtml(source)}</td></tr>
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
    `Email Address: ${email}`,
    `Phone Number: ${phone}`,
    `Selected Service: ${service}`,
    manpowerCategory ? `Manpower Category: ${manpowerCategory}` : null,
    headcount ? `Estimated Headcount: ${headcount}` : null,
    `Form Source: ${source}`,
    `Date & Time (IST): ${submittedAt}`,
    '',
    'Message / Requirements:',
    displayMessage,
  ]
    .filter(Boolean)
    .join('\n');

  const customerHtml = `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e8e4dc;">
      <div style="background: #171717; color: #ffffff; padding: 20px 24px; border-bottom: 4px solid #f36b21;">
        <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #f36b21; font-weight: bold;">
          Sri Laxmi Enterprises Service (Riddhi &amp; Siddhi)
        </div>
        <h2 style="margin: 6px 0 0; font-size: 19px; color: #ffffff;">We Have Received Your Request</h2>
      </div>
      <div style="padding: 24px; font-size: 14px; line-height: 1.6; color: #343434;">
        <p style="margin-top: 0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
        <p>Thank you for contacting <strong>Sri Laxmi Enterprises Service (Riddhi &amp; Siddhi)</strong>.</p>
        <p>We have successfully received your inquiry. Our team will review your requirements and get back to you as soon as possible.</p>
        <div style="margin: 18px 0; padding: 16px; background: #f7f5ef; border: 1px solid #e8e4dc; border-left: 4px solid #f36b21;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.8px; color: #f36b21; font-weight: bold; margin-bottom: 8px;">Your Submitted Request</div>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Service:</strong> ${escapeHtml(service)}</p>
          <p style="margin: 4px 0;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p style="margin: 4px 0;"><strong>Message:</strong> ${escapeHtml(displayMessage)}</p>
        </div>
        <p>For any immediate assistance, please contact us at <strong>${escapeHtml(COMPANY_INFO.phoneFormatted)}</strong>.</p>
        <p>Thank you for choosing Sri Laxmi Enterprises Service.</p>
        <div style="margin-top: 22px; padding-top: 16px; border-top: 1px solid #e8e4dc; font-size: 13px; color: #555555;">
          <strong style="color: #171717;">Best Regards,</strong><br />
          Sri Laxmi Enterprises Service<br />
          ${escapeHtml(COMPANY_INFO.proprietor)}<br />
          Phone: ${escapeHtml(COMPANY_INFO.phoneFormatted)}<br />
          Email: <a href="mailto:${escapeHtml(COMPANY_INFO.emails.primary)}" style="color: #f36b21;">${escapeHtml(COMPANY_INFO.emails.primary)}</a>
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
    'Your submitted request:',
    `Name: ${name}`,
    `Service: ${service}`,
    `Phone: ${phone}`,
    `Message: ${displayMessage}`,
    '',
    `For any immediate assistance, please contact us at ${COMPANY_INFO.phoneFormatted}.`,
    '',
    'Thank you for choosing Sri Laxmi Enterprises Service.',
    '',
    'Best Regards,',
    'Sri Laxmi Enterprises Service',
    COMPANY_INFO.proprietor,
    `Phone: ${COMPANY_INFO.phoneFormatted}`,
    `Email: ${COMPANY_INFO.emails.primary}`,
  ].join('\n');

  try {
    // 1. Send Company Notification Email
    await transporter.sendMail({
      from: `"Sri Laxmi Enterprises Website" <${smtpUser}>`,
      to: companyRecipient,
      replyTo: email,
      subject: companySubject,
      text: companyText,
      html: companyHtml,
    });

    // 2. Send Automatic Customer Confirmation Email
    await transporter.sendMail({
      from: `"Sri Laxmi Enterprises Service" <${smtpUser}>`,
      to: email,
      replyTo: COMPANY_INFO.emails.primary,
      subject: 'We Have Received Your Request – Sri Laxmi Enterprises Service',
      text: customerText,
      html: customerHtml,
    });

    sendJson(res, 200, {
      ok: true,
      companyEmailSent: true,
      customerEmailSent: true,
    });
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : 'Unknown SMTP error';
    console.error('[send-inquiry] Email delivery failed:', errMsg);
    sendJson(res, 502, {
      ok: false,
      error: `Failed to deliver email (${errMsg}). Please verify SMTP credentials or call ${COMPANY_INFO.phoneFormatted}.`,
    });
  }
}
