import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import { useField } from "formik";

const Input = forwardRef(
  (
    {
      label,
      placeholder,
      disabled,
      className,
      size,
      variant,
      color,
      required,
      type,
      id,
      ...props
    },
    ref,
  ) => {
    const [field, meta, helpers] = useField({ name: props.name, type });

    const isCheckbox = type === "checkbox";
    const isFile = type === "file";
    const isError = meta.touched && meta.error;
    const inputId = id || props.name;

    const sizes = {
      sm: "px-2 py-1 text-xs",
      md: "px-4 py-2.5 text-sm",
      lg: "px-5 py-3 text-base",
    };

    const variants = {
      outline: {
        primary:
          "bg-transparent border-slate-700 text-slate-200 focus:border-blue-500/50 focus:ring-blue-500/20",
        emerald:
          "bg-transparent border-emerald-300 text-emerald-900 focus:border-emerald-500",
      },
      filled: {
        primary:
          "bg-[#161d2a] border-slate-700/50 text-slate-200 focus:bg-[#1c2535] focus:border-blue-500/50",
        emerald: "bg-emerald-50 border-transparent text-emerald-900",
      },
    };

    const selectedVariant = variants[variant] || variants.filled;
    const selectedColor = selectedVariant[color] || selectedVariant.primary;

    const inputClasses = isCheckbox
      ? `w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-500 focus:ring-blue-500/20 cursor-pointer transition-all ${className}`
      : `w-full border rounded-xl outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${sizes[size] || sizes.md} ${selectedColor} ${isError ? "border-red-500 focus:ring-red-500/20" : ""} ${className}`.trim();

    if (isFile) {
      return (
        <input
          type="file"
          ref={ref}
          name={field.name}
          onChange={(e) => {
            if (props.onChange) {
              props.onChange(e);
            } else {
              helpers.setValue(e.currentTarget.files[0]);
            }
          }}
          accept={props.accept}
          className="hidden" 
          disabled={disabled}
        />
      );
    }

    if (isCheckbox) {
      return (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <input
              {...field}
              {...props}
              type="checkbox"
              id={inputId}
              checked={field.value}
              className={inputClasses}
              disabled={disabled}
            />
            {label && (
              <label
                htmlFor={inputId}
                className="text-sm text-slate-400 cursor-pointer select-none"
              >
                {label} {required && <span className="text-red-500">*</span>}
              </label>
            )}
          </div>
          {isError && (
            <span className="text-[11px] text-red-500 ml-6">{meta.error}</span>
          )}
        </div>
      );
    }

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-[10px] uppercase font-bold text-slate-500 tracking-wider ml-1"
          >
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        <div className="relative">
          <input
            {...field}
            {...props}
            id={inputId}
            type={type}
            className={inputClasses}
            placeholder={placeholder}
            disabled={disabled}
          />
        </div>
        {isError && (
          <span className="text-[11px] text-red-500 mt-0.5 ml-1 animate-in fade-in slide-in-from-top-1">
            {meta.error}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

Input.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  required: PropTypes.bool,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  variant: PropTypes.oneOf(["outline", "filled"]),
  color: PropTypes.oneOf(["primary", "emerald"]),
  type: PropTypes.string,
  id: PropTypes.string,
  accept: PropTypes.string,
  onChange: PropTypes.func,
};

Input.defaultProps = {
  disabled: false,
  className: "",
  required: false,
  size: "md",
  variant: "filled",
  color: "primary",
  type: "text",
};

export default Input;
