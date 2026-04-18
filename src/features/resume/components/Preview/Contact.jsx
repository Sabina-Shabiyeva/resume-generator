import React from "react";

const Contact = ({ data }) => {
  if (!data) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-[10px] uppercase tracking-[3px] font-black text-slate-500 border-b border-slate-700/50 pb-2 mb-4">
        Contact
      </h3>
      <div className="space-y-4 text-[12px]">
        {data.email && (
          <div className="flex items-center gap-2">
            <span className="w-4 h-4">
              ✉
            </span>
            <span className="text-slate-400 truncate">{data.email}</span>
          </div>
        )}
        {data.phone && (
          <div className="flex items-center gap-2">
            <span className="w-4 h-4">
              📞
            </span>
            <span className="text-slate-400">{data.phone}</span>
          </div>
        )}
        {data.location && (
          <div className="flex items-center gap-2">
            <span className="w-4 h-4">
              📍
            </span>
            <span className="text-slate-400">{data.location}</span>
          </div>
        )}
        {data.website && (
          <div className="flex items-center gap-2">
            <span className="w-4 h-4">
              🔗
            </span>
            <span className="text-slate-400 truncate tracking-tighter">
              {data.website}
            </span>
          </div>
        )}
        {data.linkedin && (
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 ">
              in
            </span>
            <span className="text-slate-400 truncate tracking-tighter">
              {data.linkedin}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;
