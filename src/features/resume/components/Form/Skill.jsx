import React from "react";
import DynamicSection from "./DynamicSection";
import Input from "@/shared/components/Input";
import Select from "@/shared/components/Select";

const PROFICIENCY_OPTIONS = [
  { value: "Beginner", label: "Beginner" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Advanced", label: "Advanced" },
  { value: "Expert", label: "Expert" },
];

const Skill = (props) => {
  return (
    <DynamicSection
      {...props}
      title="Skills"
      icon="⚡"
      addButtonLabel="Add Skill"
      renderItem={(item, index) => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <Input
            name={`skills.${index}.name`}
            label="Skill Name"
            placeholder="React, Python, Figma..."
            required
          />

          <Select
            name={`skills.${index}.level`}
            label="Proficiency Level"
            options={PROFICIENCY_OPTIONS}
            required
          />
        </div>
      )}
    />
  );
};

export default Skill;
