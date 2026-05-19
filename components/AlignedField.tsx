import type { ReactNode } from "react";

type AlignedFieldProps = {
  label: string;
  htmlFor?: string;
  helper?: string;
  children: ReactNode;
  className?: string;
};

export function AlignedField({
  label,
  htmlFor,
  helper,
  children,
  className = "",
}: AlignedFieldProps) {
  return (
    <div className={`grid grid-cols-1 gap-1 sm:grid-cols-[8rem_1fr] sm:items-start sm:gap-4 ${className}`}>
      <label htmlFor={htmlFor} className="form-label-col sm:pt-2.5">
        {label}
      </label>
      <div className="min-w-0 space-y-1">
        {children}
        {helper && <p className="text-xs opacity-60">{helper}</p>}
      </div>
    </div>
  );
}


