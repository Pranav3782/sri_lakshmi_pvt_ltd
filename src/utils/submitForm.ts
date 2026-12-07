import { FORM_DESTINATION_EMAIL } from '../data/companyData';

export interface InquirySubmission {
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

export interface FormSubmitResult {
  ok: boolean;
  companyEmailSent: boolean;
  customerEmailSent: boolean;
  error?: string;
}

const REQUEST_TIMEOUT_MS = 18_000;

/**
 * Safely converts unknown error values (including objects like { code, message })
 * into a plain string so React never receives a raw object as a child (Error #31).
 */
function safeExtractErrorMessage(rawError: unknown, fallback: string): string {
  if (typeof rawError === 'string' && rawError.trim()) {
    return rawError.trim();
  }
  if (rawError && typeof rawError === 'object') {
    const obj = rawError as Record<string, unknown>;
    if (typeof obj.message === 'string' && obj.message.trim()) {
      return obj.message.trim();
    }
    if (typeof obj.error === 'string' && obj.error.trim()) {
      return obj.error.trim();
    }
  }
  return fallback;
}

/**
 * Submits a customer inquiry to /api/send-inquiry.
 * Never throws and never returns non-string error objects.
 */
export async function submitFormToEmail(payload: InquirySubmission): Promise<FormSubmitResult> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch('/api/send-inquiry', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        recipientEmail: FORM_DESTINATION_EMAIL,
      }),
      signal: controller.signal,
    });

    const rawText = await response.text().catch(() => '');
    let data: Record<string, unknown> | null = null;
    if (rawText) {
      try {
        const parsed = JSON.parse(rawText);
        if (parsed && typeof parsed === 'object') {
          data = parsed as Record<string, unknown>;
        }
      } catch {
        data = null;
      }
    }

    const companyEmailSent = Boolean(data?.companyEmailSent);
    const customerEmailSent = Boolean(data?.customerEmailSent);

    if (!response.ok || data?.ok !== true || !companyEmailSent) {
      const technicalMsg = safeExtractErrorMessage(
        data?.error ?? data?.message ?? data,
        `HTTP ${response.status}`
      );
      console.error('[submitFormToEmail] Submission failed:', response.status, technicalMsg);

      return {
        ok: false,
        companyEmailSent: false,
        customerEmailSent: false,
        error:
          "We're sorry, but your request could not be submitted at the moment. Please try again or contact us directly.",
      };
    }

    return {
      ok: true,
      companyEmailSent: true,
      customerEmailSent,
    };
  } catch (err) {
    console.error(
      '[submitFormToEmail] Network or timeout error:',
      err instanceof Error ? err.message : err
    );
    return {
      ok: false,
      companyEmailSent: false,
      customerEmailSent: false,
      error:
        "We're sorry, but your request could not be submitted at the moment. Please try again or contact us directly.",
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
