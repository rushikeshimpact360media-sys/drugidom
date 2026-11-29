import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type BaseProps = { label: string; name: string; error?: string; hint?: string; required?: boolean };

const control =
  "block w-full border bg-paper px-4 py-3 text-base text-heritage placeholder:text-muted/70 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-polish-red";

export function FormField({
  label,
  name,
  error,
  hint,
  required,
  multiline,
  className,
  ...props
}: BaseProps & { multiline?: boolean; className?: string } & Omit<ComponentPropsWithoutRef<"input">, "name">) {
  const id = `field-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    name,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: cn(control, error ? "border-polish-red" : "border-line"),
  };
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
        {required ? (
          <span className="text-polish-red" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {multiline ? (
        <textarea rows={6} defaultValue={props.defaultValue as string} {...shared} />
      ) : (
        <input {...props} {...shared} />
      )}
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-polish-red">
          {error}
        </p>
      )}
    </div>
  );
}
