import { forwardRef } from 'react';
import type { SelectHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface FormSelectOption {
  value: string;
  label: string;
}

export interface FormSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  icon?: ReactNode;
  error?: string;
  options: readonly FormSelectOption[];
}

/**
 * Labeled `<select>` with an optional leading icon and inline error message.
 * Forwards its ref so it plugs straight into react-hook-form's `register`.
 */
export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ label, icon, error, options, className, id, name, ...props }, ref) => {
    const selectId = id ?? name;

    return (
      <div>
        <label htmlFor={selectId} className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          {label}
        </label>
        <div className="relative">
          {icon && (
            <span className="absolute left-3 top-2.5 text-slate-400 [&>svg]:w-4 [&>svg]:h-4">
              {icon}
            </span>
          )}
          <select
            id={selectId}
            name={name}
            ref={ref}
            aria-invalid={error ? true : undefined}
            className={cn(
              'w-full pr-3 py-2 rounded-lg border bg-white dark:bg-[#161130] text-slate-900 dark:text-white outline-none text-xs transition-colors',
              icon ? 'pl-9' : 'pl-3',
              error
                ? 'border-red-300 dark:border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                : 'border-slate-200 dark:border-purple-900/40 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500',
              className
            )}
            {...props}
          >
            {options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        {error && <p className="mt-1 text-[11px] text-red-600">{error}</p>}
      </div>
    );
  }
);

FormSelect.displayName = 'FormSelect';
