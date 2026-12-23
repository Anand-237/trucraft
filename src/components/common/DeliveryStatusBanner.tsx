import { Mail, MessageCircle } from 'lucide-react';
import {
  type DeliveryStatus,
  buildMailtoHref,
  buildWhatsAppHref,
} from '../../utils/formSubmission';

interface DeliveryStatusBannerProps {
  status: DeliveryStatus;
  errorNote?: string | null;
  subject: string;
  summaryLines: string[];
}

export function DeliveryStatusBanner({
  status,
  errorNote,
  subject,
  summaryLines,
}: DeliveryStatusBannerProps) {
  if (status !== 'failed') {
    return null;
  }

  return (
    <div
      role="alert"
      className="space-y-2.5 rounded-xl border border-[#A60000]/35 bg-[#FFF5F5] p-3.5 text-xs text-[#171717]"
    >
      <p className="font-medium text-[#A60000]">
        {errorNote || 'Automatic submission encountered an error.'}
      </p>
      <div className="flex flex-wrap gap-2">
        <a
          href={buildMailtoHref(subject, summaryLines)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#8CCCEB] bg-white px-3.5 py-1.5 font-semibold text-[#171717] hover:bg-[#EFF8FD]"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Send via Email App</span>
        </a>
        <a
          href={buildWhatsAppHref(summaryLines)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#8CCCEB] bg-white px-3.5 py-1.5 font-semibold text-[#171717] hover:bg-[#EFF8FD]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Send via WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
