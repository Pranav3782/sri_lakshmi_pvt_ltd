import { FORM_DESTINATION_EMAIL, WEB3FORMS_ACCESS_KEY } from '../data/companyData';

export interface FormSubmitResult {
  ok: boolean;
  error?: string;
}

/**
 * Sends a website form response to FORM_DESTINATION_EMAIL.
 * 1. Uses Web3Forms if WEB3FORMS_ACCESS_KEY is configured in src/data/companyData.ts.
 * 2. Otherwise uses FormSubmit (via local Vite proxy in dev to avoid CORS, or direct FormData in prod).
 */
export async function submitFormToEmail(
  subject: string,
  payload: Record<string, string>
): Promise<FormSubmitResult> {
  // 1. Web3Forms (recommended when WEB3FORMS_ACCESS_KEY is set)
  if (WEB3FORMS_ACCESS_KEY.trim()) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY.trim(),
          subject,
          from_name: 'Sri Lakshmi Enterprises Website',
          ...payload,
        }),
      });

      const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!response.ok || !data?.success) {
        return {
          ok: false,
          error: data?.message || 'Unable to send your request right now. Please try again or call us directly.',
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

  // 2. FormSubmit fallback (uses FormData to avoid JSON CORS preflight, and Vite proxy in dev)
  const formData = new FormData();
  formData.append('_subject', subject);
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');
  for (const [key, val] of Object.entries(payload)) {
    formData.append(key, val);
  }

  const endpoint = import.meta.env.DEV
    ? `/api/formsubmit/ajax/${FORM_DESTINATION_EMAIL}`
    : `https://formsubmit.co/ajax/${FORM_DESTINATION_EMAIL}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    });

    if (!response.ok) {
      if (response.status >= 500) {
        return {
          ok: false,
          error: `Email relay (formsubmit.co) is temporarily unavailable (HTTP ${response.status}). Add a free WEB3FORMS_ACCESS_KEY in src/data/companyData.ts or call +91 77769 09413.`,
        };
      }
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
      error: 'Unable to reach the email service. Please add a free WEB3FORMS_ACCESS_KEY in src/data/companyData.ts or call +91 77769 09413.',
    };
  }
}
