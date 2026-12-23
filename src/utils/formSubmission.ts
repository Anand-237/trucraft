import { BRAND } from '../data/siteData';

export const SUBMISSION_EMAIL = 'anandnm37@gmail.com';

const FAST_HANDOFF_MS = 1200;

export type DeliveryStatus = 'sending' | 'delivered' | 'failed';

export interface SubmissionResult {
  ok: boolean;
  pending?: boolean;
  via: 'custom-endpoint' | 'email-relay' | 'failed';
  errorMessage?: string;
}

interface RelayResponse {
  success?: boolean | string;
  message?: string;
}

export async function dispatchFormSubmission(
  subject: string,
  replyTo: string,
  fields: Record<string, string>,
  onBackgroundComplete?: (finalResult: SubmissionResult) => void
): Promise<SubmissionResult> {
  const customEndpoint = import.meta.env.VITE_SUBMISSION_ENDPOINT?.trim();
  const via: SubmissionResult['via'] = customEndpoint ? 'custom-endpoint' : 'email-relay';
  const endpoint =
    customEndpoint || `https://formsubmit.co/ajax/${encodeURIComponent(SUBMISSION_EMAIL)}`;

  const payload = customEndpoint
    ? {
        subject,
        replyTo,
        recipient: SUBMISSION_EMAIL,
        submittedAt: new Date().toISOString(),
        ...fields,
      }
    : {
        _subject: subject,
        _replyto: replyTo,
        ...fields,
      };

  const requestPromise: Promise<SubmissionResult> = (async () => {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        keepalive: true,
      });

      const data = (await response.json().catch(() => null)) as RelayResponse | null;

      if (!response.ok) {
        return {
          ok: false,
          via: 'failed',
          errorMessage:
            data?.message ||
            `Submission service returned status ${response.status}. Please use the direct Email or WhatsApp option below.`,
        };
      }

      if (data && (data.success === false || data.success === 'false')) {
        return {
          ok: false,
          via: 'failed',
          errorMessage: data.message
            ? `${data.message} Please also check ${SUBMISSION_EMAIL} or use Email App / WhatsApp below.`
            : 'Submission could not be completed. Please use Email App or WhatsApp below.',
        };
      }

      return { ok: true, via };
    } catch {
      return {
        ok: false,
        via: 'failed',
        errorMessage:
          'Unable to reach the automatic submission service from your browser. You can dispatch this brief immediately using the Email or WhatsApp buttons below.',
      };
    }
  })();

  let settledFast = false;

  const timerPromise = new Promise<SubmissionResult>((resolve) => {
    window.setTimeout(() => {
      if (!settledFast) {
        settledFast = true;
        resolve({ ok: true, pending: true, via });
      }
    }, FAST_HANDOFF_MS);
  });

  const immediateResult = await Promise.race([
    requestPromise.then((res) => {
      settledFast = true;
      return res;
    }),
    timerPromise,
  ]);

  if (immediateResult.pending && onBackgroundComplete) {
    void requestPromise.then((finalResult) => {
      onBackgroundComplete(finalResult);
    });
  }

  return immediateResult;
}

export function buildMailtoHref(subject: string, lines: string[]): string {
  const body = lines.join('\n');
  return `mailto:${SUBMISSION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppHref(lines: string[]): string {
  const text = lines.join('\n');
  return `https://wa.me/${BRAND.contactPlaceholders.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
