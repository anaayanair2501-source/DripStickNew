import { Check, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onViewTray: () => void;
  onDismiss: () => void;
}

export function Toast({ message, onViewTray, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md px-4 py-3 rounded-full bg-dark-surface-container border border-dark-primary shadow-2xl flex items-center justify-between gap-3 page-settle"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="w-6 h-6 rounded-full bg-dark-primary text-dark-on-primary flex items-center justify-center shrink-0">
          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
        </span>
        <span className="font-body text-[13px] text-dark-on-surface truncate">
          {message}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onViewTray}
          className="font-label text-[12px] font-semibold text-dark-primary hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
        >
          View Tray
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-1 text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
