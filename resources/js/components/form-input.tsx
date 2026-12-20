import { type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type FormInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
    id: string;
    label: string;
    error?: string;
    hint?: string;
    icon?: ReactNode;
    trailing?: ReactNode;
};

export default function FormInput({
    id,
    label,
    error,
    hint,
    icon,
    trailing,
    className,
    ...props
}: FormInputProps) {
    const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

    return (
        <div className="space-y-1">
            <label
                htmlFor={id}
                className="block text-sm font-medium text-navy-900"
            >
                {label}
            </label>
            <div className="relative">
                {icon ? (
                    <span
                        className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400"
                        aria-hidden="true"
                    >
                        {icon}
                    </span>
                ) : null}
                <input
                    id={id}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={describedBy}
                    className={cn(
                        'h-11 w-full rounded-xl border bg-white text-base text-navy-900 transition duration-200 outline-none placeholder:text-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500',
                        icon ? 'pl-10' : 'pl-4',
                        trailing ? 'pr-11' : 'pr-4',
                        error
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-200 hover:border-slate-300 focus:border-brand-600 focus:ring-brand-100',
                        className,
                    )}
                    {...props}
                />
                {trailing ? (
                    <span className="absolute inset-y-0 right-0 flex items-center pr-1">
                        {trailing}
                    </span>
                ) : null}
            </div>
            {error ? (
                <p
                    id={`${id}-error`}
                    className="text-xs text-red-600"
                    role="alert"
                >
                    {error}
                </p>
            ) : hint ? (
                <p id={`${id}-hint`} className="text-xs text-slate-500">
                    {hint}
                </p>
            ) : null}
        </div>
    );
}
