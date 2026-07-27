import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import clsx from "clsx";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, Props>(
  ({ label, error, icon, className, ...props }, ref) => {
    return (
      <div className="space-y-2">

        <label className="text-sm font-medium text-slate-700">
          {label}
        </label>

        <div
          className={clsx(
            "flex h-12 items-center rounded-lg border border-slate-300 bg-white px-3",
            "focus-within:border-blue-600",
            "focus-within:ring-2 focus-within:ring-blue-200",
            error && "border-red-500 ring-red-200"
          )}
        >
          {icon && (
            <div className="mr-2 text-slate-400">
              {icon}
            </div>
          )}

          <input
            ref={ref}
            className={clsx(
              "flex-1 outline-none bg-transparent",
              className
            )}
            {...props}
          />
        </div>

        {error && (
          <span className="text-sm text-red-600">
            {error}
          </span>
        )}

      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;