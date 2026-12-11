import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface CopyFieldProps {
  label: string;
  value: string;
  mono?: boolean;
  highlight?: boolean;
}

export function CopyField({
  label,
  value,
  mono = true,
  highlight = false,
}: CopyFieldProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`flex flex-col gap-3 rounded-lg border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
        highlight
          ? 'border-[#164E38]/30 bg-[#164E38]/[0.03]'
          : 'border-slate-200 bg-white'
      }`}
    >
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p
          className={`mt-0.5 break-words text-[13px] font-semibold text-slate-900 sm:text-sm ${
            mono ? 'font-mono tracking-tight tabular-nums' : ''
          }`}
        >
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[40px] w-full shrink-0 items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-[#164E38] hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38] sm:min-h-[36px] sm:w-auto whitespace-nowrap"
        aria-label={`Kopieren ${label}`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#164E38]" aria-hidden="true" />
            <span className="text-[#164E38]">Kopiert</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>Kopieren</span>
          </>
        )}
      </button>
    </div>
  );
}
