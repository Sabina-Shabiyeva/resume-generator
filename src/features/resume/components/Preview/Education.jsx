import React from "react";

const Education = ({ data }) => {
  if (!data || !data.educations || data.educations.length === 0) return null;

  return (
    <div className="space-y-4 pb-10">
      <h3 className="text-[10px] uppercase tracking-[3px] font-black text-slate-500 border-b border-slate-700/50 pb-2 mb-2">
        Education
      </h3>

      <div className="space-y-6">
        {data.educations.map((edu, index) => (
          <div key={index} className="space-y-1">
            {(edu.degree || edu.fieldOfStudy) && (
              <h4 className="text-white font-extrabold text-[14px] leading-tight">
                {edu.degree !== "Select degree" ? edu.degree : ""}{" "}
                {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ""}
              </h4>
            )}

            {edu.school && (
              <p className="text-[11px] text-slate-400">{edu.school}</p>
            )}

            {(edu.startDate || edu.endDate) && (
              <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">
                {edu.startDate} {edu.endDate ? `– ${edu.endDate}` : ""}
              </p>
            )}

            {edu.gpa && (
              <p className="text-[9px] text-blue-400/80 font-black uppercase tracking-widest mt-1">
                GPA: {edu.gpa}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
