import { forwardRef, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import clsx from "clsx";

interface PasswordInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, error, className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">
          {label}
        </label>

        <div
          className={clsx(
            "flex h-12 items-center rounded-lg border bg-white px-3",
            error
              ? "border-red-500"
              : "border-slate-300 focus-within:border-blue-600",
            "focus-within:ring-2 focus-within:ring-blue-200"
          )}
        >
          <Lock
            size={18}
            className="mr-2 text-slate-400"
          />

          <input
            ref={ref}
            type={showPassword ? "text" : "password"}
            className={clsx(
              "flex-1 bg-transparent outline-none",
              className
            )}
            {...props}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        {error && (
          <p className="text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;