import React from "react";
import PropTypes from "prop-types";
import { useField } from "formik";

const Textarea = ({
  label,
  placeholder,
  rows,
  disabled,
  className,
  size,
  variant,
  color,
  required,
  id,
  ...props
}) => {
  const [field, meta] = useField(props.name);

  const isError = meta.touched && meta.error;
  const textareaId = id || props.name;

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

  const textareaClasses =
    `w-full border rounded-xl outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed resize-none ${
      sizes[size] || sizes.md
    } ${selectedColor} ${
      isError ? "border-red-500 focus:ring-red-500/20" : ""
    } ${className}`.trim();

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={textareaId}
          className="text-[10px] uppercase font-bold text-slate-500 tracking-wider ml-1"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <textarea
        {...field} 
        {...props}
        id={textareaId}
        rows={rows}
        className={textareaClasses}
        placeholder={placeholder}
        disabled={disabled}
      />

      {isError && (
        <span className="text-[11px] text-red-500 mt-0.5 ml-1 animate-in fade-in slide-in-from-top-1">
          {meta.error}
        </span>
      )}
    </div>
  );
};

Textarea.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  rows: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  disabled: PropTypes.bool,
  className: PropTypes.string,
  required: PropTypes.bool,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  variant: PropTypes.oneOf(["outline", "filled"]),
  color: PropTypes.oneOf(["primary", "emerald"]),
  id: PropTypes.string,
};

Textarea.defaultProps = {
  rows: 4,
  disabled: false,
  className: "",
  required: false,
  size: "md",
  variant: "filled",
  color: "primary",
};

export default Textarea;
