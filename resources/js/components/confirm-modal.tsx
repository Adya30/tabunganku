import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { type ReactNode, useEffect, useId, useRef } from 'react';
import { cn } from '@/lib/utils';

type ConfirmModalProps = {
    open: boolean;
    title: string;
    description: ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    tone?: 'danger' | 'brand';
    icon?: string;
    loading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
};

const FOCUSABLE_SELECTOR =
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ConfirmModal({
    open,
    title,
    description,
    confirmLabel = 'Ya, lanjutkan',
    cancelLabel = 'Batal',
    tone = 'danger',
    loading = false,
    onConfirm,
    onCancel,
}: ConfirmModalProps) {
    const titleId = useId();
    const descriptionId = useId();
    const dialogRef = useRef<HTMLDivElement>(null);
    const cancelButtonRef = useRef<HTMLButtonElement>(null);
    const onCancelRef = useRef(onCancel);
    const loadingRef = useRef(loading);
    const reduceMotion = useReducedMotion();
    const isDanger = tone === 'danger';

    useEffect(() => {
        onCancelRef.current = onCancel;
        loadingRef.current = loading;
    }, [onCancel, loading]);

    useEffect(() => {
        if (!open) {
            return;
        }

        const previouslyFocused = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        const focusFrame = window.requestAnimationFrame(() => {
            cancelButtonRef.current?.focus();
        });

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape' && !loadingRef.current) {
                event.preventDefault();
                onCancelRef.current();

                return;
            }

            if (event.key !== 'Tab' || !dialogRef.current) {
                return;
            }

            const focusable = Array.from(
                dialogRef.current.querySelectorAll<HTMLElement>(
                    FOCUSABLE_SELECTOR,
                ),
            );

            if (focusable.length === 0) {
                event.preventDefault();

                return;
            }

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            window.cancelAnimationFrame(focusFrame);
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
            previouslyFocused?.focus();
        };
    }, [open]);

    return (
        <AnimatePresence>
            {open ? (
                <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center">
                    <motion.div
                        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        onClick={() => {
                            if (!loading) {
                                onCancel();
                            }
                        }}
                        aria-hidden="true"
                    />

                    <motion.div
                        ref={dialogRef}
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby={titleId}
                        aria-describedby={descriptionId}
                        tabIndex={-1}
                        className="relative w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-xl focus:outline-none"
                        initial={
                            reduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.94, y: 16 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={
                            reduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.96, y: 8 }
                        }
                        transition={{
                            duration: 0.22,
                            ease: 'easeOut',
                        }}
                    >
                        <h2
                            id={titleId}
                            className="text-base font-semibold text-navy-900"
                        >
                            {title}
                        </h2>
                        <div
                            id={descriptionId}
                            className="mt-2 text-sm leading-relaxed text-slate-600"
                        >
                            {description}
                        </div>

                        <div className="mt-6 flex justify-end gap-2">
                            <button
                                ref={cancelButtonRef}
                                type="button"
                                onClick={onCancel}
                                disabled={loading}
                                className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {cancelLabel}
                            </button>
                            <button
                                type="button"
                                onClick={onConfirm}
                                disabled={loading}
                                className={cn(
                                    'flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
                                    isDanger
                                        ? 'bg-red-600 hover:bg-red-700 focus-visible:outline-red-600'
                                        : 'bg-brand-600 hover:bg-brand-700 focus-visible:outline-brand-600',
                                )}
                            >
                                {loading ? (
                                    <i
                                        className="fa-solid fa-spinner fa-spin"
                                        aria-hidden="true"
                                    />
                                ) : null}
                                {confirmLabel}
                            </button>
                        </div>
                    </motion.div>
                </div>
            ) : null}
        </AnimatePresence>
    );
}
