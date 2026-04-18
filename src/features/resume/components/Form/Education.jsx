import React from "react";
import DynamicSection from "./DynamicSection";
import Input from "@/shared/components/Input";
import Select from "@/shared/components/Select";

const DEGREE_OPTIONS = [
  { value: "high-school", label: "High School Diploma" },
  { value: "bachelor", label: "Bachelor's Degree" },
  { value: "master", label: "Master's Degree" },
  { value: "phd", label: "Ph.D." },
];

const Education = (props) => {
  return (
    <DynamicSection
      {...props}
      title="Education"
      icon="🎓"
      addButtonLabel="Add Education"
      renderItem={(item, index) => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <Input
            name={`educations.${index}.school`}
            label="School / University"
            placeholder="MIT"
            required
          />

          <Select
            name={`educations.${index}.degree`}
            label="Degree"
            options={DEGREE_OPTIONS}
            required
          />

          <Input
            name={`educations.${index}.fieldOfStudy`}
            label="Field of Study"
            placeholder="Computer Science"
          />

          <Input
            name={`educations.${index}.gpa`}
            label="GPA (Optional)"
            placeholder="3.8 / 4.0"
          />

          <Input
            name={`educations.${index}.startDate`}
            label="Start Date"
            type="date"
          />

          <Input
            name={`educations.${index}.endDate`}
            label="End Date"
            type="date"
          />
        </div>
      )}
    />
  );
};

export default Education;
