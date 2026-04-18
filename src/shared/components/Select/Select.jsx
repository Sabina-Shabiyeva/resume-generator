import React from "react";
import PropTypes from "prop-types";
import { useField } from "formik";

const Select = ({ label, options, required, className, ...props }) => {
  const [field, meta] = useField(props);
  const isError = meta.touched && meta.error;

  const selectId = props.id || props.name;

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-[10px] uppercase font-bold text-slate-500 tracking-wider ml-1"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative group">
        <select
          {...field}
          {...props}
          id={selectId}
          className={`
            w-full h-[41px] px-4 bg-[#161d2a] border rounded-xl text-slate-200 text-sm 
            outline-none transition-all duration-200 appearance-none cursor-pointer
            ${isError ? "border-red-500 focus:ring-red-500/20" : "border-slate-700 focus:border-blue-500/50"}
            ${className}
          `.trim()}
        >
          <option value="" disabled>
            Select an option
          </option>

          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#1e2532]">
              {opt.label}
            </option>
          ))}
        </select>

        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 group-hover:text-blue-400 transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      {isError && (
        <span className="text-[11px] text-red-500 mt-0.5 ml-1 animate-in fade-in slide-in-from-top-1">
          {meta.error}
        </span>
      )}
    </div>
  );
};

Select.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      label: PropTypes.string,
    }),
  ).isRequired,
  required: PropTypes.bool,
  className: PropTypes.string,
};

export default Select;
