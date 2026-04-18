import React from "react";
import DynamicSection from "./DynamicSection";
import Input from "@/shared/components/Input";
import Textarea from "@/shared/components/Textarea"; 

const Project = (props) => {
  return (
    <DynamicSection
      {...props}
      title="Projects"
      icon="🚀"
      addButtonLabel="Add Project"
      renderItem={(item, index) => (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <Input
              name={`projects.${index}.name`}
              label="Project Name"
              placeholder="E-commerce Dashboard"
              required
            />
            <Input
              name={`projects.${index}.link`}
              label="Link / GitHub URL"
              placeholder="https://github.com/sabina/project"
            />
          </div>

          <div className="mt-5">
            <Textarea
              name={`projects.${index}.description`}
              label="Description"
              rows="3"
              placeholder="Briefly describe the project, your role, and key features..."
            />
          </div>

          <div className="mt-5">
            <Input
              name={`projects.${index}.technologies`}
              label="Technologies Used"
              placeholder="React, Tailwind CSS, TypeScript, Vite"
            />
          </div>
        </>
      )}
    />
  );
};

export default Project;
