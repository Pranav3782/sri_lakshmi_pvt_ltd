import { FORM_DESTINATION_EMAIL } from '../data/companyData';

export interface FormSubmitResult {
  ok: boolean;
  error?: string;
}

/**
 * Sends a website form response to FORM_DESTINATION_EMAIL via FormSubmit.
 * Changing FORM_DESTINATION_EMAIL in src/data/companyData.ts automatically
 * updates the recipient for all forms on the website.
 */
export async function submitFormToEmail(
  subject: string,
  payload: Record<string, string>
): Promise<FormSubmitResult> {
  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(FORM_DESTINATION_EMAIL)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          ...payload,
        }),
      }
    );

    if (!response.ok) {
      return {
        ok: false,
        error: 'Unable to send your request right now. Please try again or call us directly.',
      };
    }

    const data = (await response.json().catch(() => null)) as { success?: string | boolean } | null;
    if (data && (data.success === false || data.success === 'false')) {
      return {
        ok: false,
        error: 'Submission could not be delivered. Please try again or contact us by phone.',
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Network error while sending your enquiry. Please check your connection and try again.',
    };
  }
}
