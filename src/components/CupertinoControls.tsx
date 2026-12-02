import React from 'react';
import { RotateCcw, X } from 'lucide-react';

export interface SegmentedOption<T extends string> {
  id: T;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface SegmentedControlProps<T extends string> {
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  layoutId?: string;
  compact?: boolean;
}

/**
 * Apple-grade Segmented Control with concentric radius (10px outer - 3px pad = 7px thumb)
 * and Apple Snappy CSS spring curve (cubic-bezier(0.2, 0, 0, 1)).
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  compact = false,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center p-[3px] rounded-[10px] bg-[var(--surface-grouped)] border border-[var(--separator-hairline)]"
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            disabled={opt.disabled}
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className={`inline-flex items-center justify-center gap-1.5 font-medium rounded-[7px] transition-[background-color,color,box-shadow,transform] duration-180 ease-[var(--ease-apple-snappy)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed apple-focus ${
              compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs'
            } ${
              active
                ? 'bg-[var(--surface-elevated)] text-[var(--label-primary)] shadow-[var(--shadow-control)]'
                : 'text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface UndoToastItem {
  id: string;
  message: string;
  undoLabel?: string;
  onUndo?: () => void;
}

interface UndoToastProps {
  toast: UndoToastItem | null;
  onDismiss: () => void;
}

/**
 * Floating Liquid Glass Forgiveness Toast (Undo > Alert per Apple HIG).
 */
export function UndoToast({ toast, onDismiss }: UndoToastProps) {
  if (!toast) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div
        key={toast.id}
        className="pointer-events-auto apple-liquid-glass-sheet rounded-[14px] px-4 py-2.5 flex items-center gap-3 max-w-md transition-[opacity,transform] duration-200 ease-[var(--ease-apple-smooth)]"
      >
        <span className="text-[13px] font-medium text-[var(--label-primary)]">
          {toast.message}
        </span>
        {toast.onUndo && (
          <button
            type="button"
            onClick={() => {
              toast.onUndo?.();
              onDismiss();
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-tint)] rounded-[7px] transition-colors whitespace-nowrap shrink-0 cursor-pointer apple-focus"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{toast.undoLabel ?? '撤销'}</span>
          </button>
        )}
        <button
          type="button"
          onClick={onDismiss}
          aria-label="关闭提示"
          className="p-1 text-[var(--label-tertiary)] hover:text-[var(--label-primary)] rounded-[6px] transition-colors cursor-pointer apple-focus"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
