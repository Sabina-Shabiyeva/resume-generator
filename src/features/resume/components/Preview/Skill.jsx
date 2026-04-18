import React from "react";

const Skill = ({ data }) => {
  if (!data || !data.skills || data.skills.length === 0) return null;

  const getLevelPercentage = (level) => {
    const levels = {
      Beginner: "25%",
      Elementary: "40%",
      Intermediate: "60%",
      UpperIntermediate: "75%",
      Advanced: "90%",
      Expert: "100%",
    };
    return levels[level] || "50%"; 
  };

  return (
    <div className="space-y-4">
      <h3 className="text-[10px] uppercase tracking-[3px] font-black text-slate-500 border-b border-slate-700/50 pb-2 mb-2">
        Skills
      </h3>

      <div className="space-y-6">
        {data.skills.map((skill, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center text-[11px] font-bold">
              <span className="text-white">{skill.name}</span>
              <span className="bg-[#252b4d] text-blue-400 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-tighter shadow-inner border border-blue-500/10">
                {skill.level}
              </span>
            </div>

            <div className="h-1.5 w-full bg-[#252b4d] rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)] transition-all duration-500"
                style={{ width: getLevelPercentage(skill.level) }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skill;
