import * as React from "react";
import { cn } from "@/registry/lib/cn";
import { Label } from "@/registry/atoms/label/label";
import { Input, type InputProps } from "@/registry/atoms/input/input";

export interface FormFieldProps extends InputProps {
  label: string;
  description?: string;
  error?: string;
  containerClassName?: string;
}

export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  (
    {
      id,
      label,
      description,
      error,
      required,
      disabled,
      containerClassName,
      className,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const fieldId = id ?? generatedId;
    const messageId = `${fieldId}-message`;
    const hasMessage = Boolean(error || description);

    return (
      <div
        data-slot="form-field"
        className={cn("flex w-full flex-col gap-1.5", containerClassName)}
      >
        <Label
          htmlFor={fieldId}
          className={cn(disabled && "cursor-not-allowed opacity-70")}
        >
          <span>{label}</span>
          {required && (
            <span aria-hidden="true" className="ml-1 text-status-danger">
              *
            </span>
          )}
        </Label>

        <Input
          ref={ref}
          id={fieldId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={className}
          {...props}
        />

        {error ? (
          <p
            id={messageId}
            role="alert"
            data-slot="form-field-error"
            className="text-xs font-medium text-status-danger"
          >
            {error}
          </p>
        ) : description ? (
          <p
            id={messageId}
            data-slot="form-field-description"
            className="text-xs text-ink-secondary"
          >
            {description}
          </p>
        ) : null}
      </div>
    );
  },
);
FormField.displayName = "FormField";
