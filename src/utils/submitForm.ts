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
  companyEmailSent?: boolean;
  customerEmailSent?: boolean;
  error?: string;
}

const REQUEST_TIMEOUT_MS = 15_000;

/**
 * Submits a customer inquiry to the server-side /api/send-inquiry endpoint,
 * which sends both the company notification email and the customer confirmation email.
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
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as FormSubmitResult | null;

    if (!response.ok || !data?.ok || !data.companyEmailSent || !data.customerEmailSent) {
      return {
        ok: false,
        error:
          data?.error ||
          'Unable to deliver your enquiry right now. Please try again or call +91 77769 09413.',
      };
    }

    return {
      ok: true,
      companyEmailSent: true,
      customerEmailSent: true,
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return {
        ok: false,
        error: 'Request timed out while sending your enquiry. Please try again.',
      };
    }
    return {
      ok: false,
      error: 'Network error while sending your enquiry. Please check your connection and try again.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
