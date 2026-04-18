import React, { useMemo } from "react";
import { Formik, Form as FormikForm } from "formik";
import {
  useResumeForm,
  resumeValidationSchema,
} from "@/features/resume/hooks/useResumeForm";
import PersonalInformation from "./PersonalInformation";
import ProfessionalSummary from "./ProfessionalSummary";
import Education from "./Education";
import Project from "./Project";
import Skill from "./Skill";
import WorkExperience from "./WorkExperience";
import Button from "@/shared/components/Button";

const SECTION_INITIAL_VALUES = {
  experiences: {
    company: "",
    role: "",
    startDate: "",
    endDate: "",
    current: false,
    description: "",
  },
  educations: {
    school: "",
    degree: "Select degree",
    fieldOfStudy: "",
    gpa: "",
    startDate: "",
    endDate: "",
  },
  skills: { name: "", level: "Intermediate" },
  projects: { name: "", link: "", description: "", technologies: "" },
};

const Form = ({ onSave }) => {
  const initialValues = useMemo(
    () => ({
      firstName: "",
      lastName: "",
      jobTitle: "",
      email: "",
      phone: "",
      photo: "",
      location: "",
      website: "",
      linkedin: "",
      summary: "",
      experiences: [],
      educations: [],
      skills: [],
      projects: [],
    }),
    [],
  );

  const handleSubmit = (values) => {
    onSave(values);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={resumeValidationSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {(formik) => {
        const { addItem, removeItem, handleReset } = useResumeForm(formik);

        return (
          <FormikForm className="flex flex-col space-y-6">
            <PersonalInformation />
            <ProfessionalSummary />

            <WorkExperience
              items={formik.values.experiences}
              onAdd={() =>
                addItem("experiences", SECTION_INITIAL_VALUES.experiences)
              }
              onRemove={(index) => removeItem("experiences", index)}
              addButtonLabel="Add Experience"
            />

            <Education
              items={formik.values.educations}
              onAdd={() =>
                addItem("educations", SECTION_INITIAL_VALUES.educations)
              }
              onRemove={(index) => removeItem("educations", index)}
              addButtonLabel="Add Education"
            />

            <Skill
              items={formik.values.skills}
              onAdd={() => addItem("skills", SECTION_INITIAL_VALUES.skills)}
              onRemove={(index) => removeItem("skills", index)}
              addButtonLabel="Add Skill"
            />

            <Project
              items={formik.values.projects}
              onAdd={() => addItem("projects", SECTION_INITIAL_VALUES.projects)}
              onRemove={(index) => removeItem("projects", index)}
              addButtonLabel="Add Project"
            />

            <div className="flex items-center justify-end gap-4 ">
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={handleReset}
                className="text-slate-400 hover:text-white font-medium"
              >
                Reset
              </Button>
              <Button
                type="submit"
                variant="outline"
                size="md"
                isLoading={formik.isSubmitting}
              >
                Save
              </Button>
            </div>
          </FormikForm>
        );
      }}
    </Formik>
  );
};

export default Form;
