import { useState } from "react";

export function fieldClass(error?: string, valid?: boolean) {
  const base = "w-full rounded-lg border px-3 py-2 outline-none focus:ring-2";
  if (error) return `${base} border-red-500 focus:ring-red-500`;
  if (valid) return `${base} border-green-500 focus:ring-blue-500`;
  return `${base} border-gray-300 focus:ring-blue-500`;
}

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  error?: string;
  valid?: boolean;
  children?: React.ReactNode;
};

export default function FormField({ label, error, valid, children, type = "text", ...inputProps }: Props) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={inputProps.name} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <input
          {...inputProps}
          id={inputProps.name}
          type={isPassword && visible ? "text" : type}
          className={`${fieldClass(error, valid)} ${isPassword ? "pr-16" : ""}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 px-3 text-lg"
          >
            {visible ? "🙈" : "👁️"}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {children}
    </div>
  );
}
