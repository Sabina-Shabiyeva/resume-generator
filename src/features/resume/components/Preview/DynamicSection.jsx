import React from "react";

const DynamicSection = ({ title, items = [] }) => {
  return (
    <div className="mt-10">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-8 h-[3px] rounded-full bg-gradient-to-r from-[#5170ef] to-[#3ab5e3]" />
        <h2 className="text-[11px] tracking-[0.25em] font-extrabold text-[#1a1f3c] uppercase">
          {title}
        </h2>
        <div className="flex-grow h-[1px] bg-slate-100" />
      </div>

      <div className="flex flex-col gap-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-[#f8faff] border border-slate-50 rounded-2xl p-1.5 md:p-3 relative overflow-hidden"
          >
            <div
              className={`absolute left-0 top-0 h-full w-1 ${item.date ? "bg-gradient-to-b from-[#4a1d96] to-[#2196f3]" : "bg-[#5b6ef1]"}`}
            />

            <div className="flex justify-between items-start mb-1">
              {item.title && (
                <h3 className="text-md font-extrabold text-[#1a1f3c]">
                  {item.title}
                </h3>
              )}
              {item.date && (
                <span className="bg-[#ebe9f9] text-[#7a5bf3] text-[9px] font-bold px-3 py-1.5 rounded-full border border-[#d5d2ed] whitespace-nowrap">
                  {item.date}
                </span>
              )}
            </div>

            {item.subtitle && (
              <p className="text-[#5b6ef1] text-[13px] font-bold mb-3">
                {item.subtitle}
              </p>
            )}

            {item.description && (
              <div className="text-slate-500 text-sm leading-relaxed space-y-1">
                {Array.isArray(item.description) ? (
                  item.description.map((line, i) => <p key={i}>{line}</p>)
                ) : (
                  <p>{item.description}</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DynamicSection;
