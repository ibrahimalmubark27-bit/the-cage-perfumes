import type { ReactNode } from "react";
import { cn } from "../utils/cn";
import { useEscape, useLockBody } from "../store";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  label: string;
}

export function Modal({ open, onClose, children, className, label }: ModalProps) {
  useLockBody(open);
  useEscape(open, onClose);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <div className="animate-fade-in absolute inset-0 bg-ink-900/55 backdrop-blur-sm" onClick={onClose} />
      <div className={cn("animate-rise relative w-full", className)}>{children}</div>
    </div>
  );
}
