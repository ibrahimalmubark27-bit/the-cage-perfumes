import { useStore } from "../store";
import { CheckIcon } from "./Icons";

export function Toasts() {
  const { toasts, dismissToast, cartOpen } = useStore();

  // The open bag already lists new items — a toast would only cover its footer.
  if (cartOpen) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 px-4"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-rise pointer-events-auto flex max-w-full items-center gap-4 rounded-full bg-ink-900 py-3 pe-3 ps-5 text-sm text-cream-50 shadow-lift"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-400 text-ink-900">
            <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
          <span>{toast.message}</span>
          {toast.actionLabel && (
            <button
              type="button"
              onClick={() => {
                toast.onAction?.();
                dismissToast(toast.id);
              }}
              className="shrink-0 rounded-full border border-gold-500/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-gold-300 transition-colors duration-200 hover:bg-gold-400 hover:text-ink-900"
            >
              {toast.actionLabel}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
