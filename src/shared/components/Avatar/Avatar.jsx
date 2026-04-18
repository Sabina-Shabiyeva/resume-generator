import React from "react";
import PropTypes from "prop-types";

const Avatar = ({ src, size = "md", className = "", isPreview = false }) => {
  const sizes = {
    sm: "w-12 h-12",
    md: "w-20 h-20",
    lg: "w-32 h-32",
    xl: "w-40 h-40",
  };

  return (
    <div className={`relative ${sizes[size]} rounded-full ${className}`}>
      {isPreview && (
        <div className="absolute inset-0 rounded-full p-[3px] shadow-2xl">
          <div className="w-full h-full rounded-full overflow-hidden border-[3px] border-[#1a1f3c]">
            {src ? (
              <img
                src={src}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-500 font-bold">
                ?
              </div>
            )}
          </div>
        </div>
      )}

      {!isPreview && (
        <div className="w-full h-full rounded-full overflow-hidden bg-slate-800 border border-slate-700 flex items-center justify-center shadow-inner">
          {src ? (
            <img
              src={src}
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-2xl text-slate-500">?</span>
          )}
        </div>
      )}
    </div>
  );
};

Avatar.propTypes = {
  src: PropTypes.string, // Base64 və ya URL string formatında
  size: PropTypes.oneOf(["sm", "md", "lg", "xl"]), // Yalnız bu ölçülər qəbul edilir
  className: PropTypes.string,
  isPreview: PropTypes.bool,
};

Avatar.defaultProps = {
  size: "md",
  className: "",
  isPreview: false,
};

export default Avatar;
