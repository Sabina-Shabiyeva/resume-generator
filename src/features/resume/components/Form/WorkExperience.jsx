import React from "react";
import DynamicSection from "./DynamicSection";
import Input from "@/shared/components/Input";
import Textarea from "@/shared/components/Textarea";

const WorkExperience = (props) => {
  return (
    <DynamicSection
      {...props}
      title="Work Experience"
      icon="💼"
      addButtonLabel="Add Experience"
      renderItem={(item, index) => (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <Input
              name={`experiences.${index}.role`}
              label="Job Title / Position"
              placeholder="Senior Software Engineer"
              required
            />
            <Input
              name={`experiences.${index}.company`}
              label="Company"
              placeholder="Google Inc."
              required
            />
            <Input
              name={`experiences.${index}.startDate`}
              label="Start Date"
              type="date"
            />
            <Input
              name={`experiences.${index}.endDate`}
              label="End Date"
              type="date"
              disabled={item.current}
            />
            
            <Input
              type="checkbox"
              name={`experiences.${index}.current`}
              label="I currently work here"
              id={`curr-work-${index}`}
            />
          </div>

          <div className="mt-5">
            <Textarea
              name={`experiences.${index}.description`}
              rows="4"
              label="Description / Key Achievements"
              placeholder="• Led the development of core product features..."
              className="bg-[#161d2a] border border-slate-700/50 p-4 rounded-xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all resize-none"
            />
          </div>
        </>
      )}
    />
  );
};

export default WorkExperience;
