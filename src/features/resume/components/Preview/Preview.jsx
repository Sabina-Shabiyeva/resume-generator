import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import Contact from "./Contact";
import Skill from "./Skill";
import Education from "./Education";
import Avatar from "@/shared/components/Avatar";
import DynamicSection from "./DynamicSection";
import Button from "@/shared/components/Button";

const Preview = ({ data }) => {
  const resumeRef = useRef();

  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: `${data?.firstName}_${data?.lastName}_CV`,
  });

  if (!data) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#1a1f3c] text-slate-300">
        Məlumat daxil edilməyib...
      </div>
    );
  }

  const profileItems = data.summary ? [{ description: data.summary }] : [];

  const experienceItems = (data.experiences || []).map((exp) => ({
    title: exp.role,
    subtitle: exp.company,
    date:
      exp.startDate || exp.endDate ? `${exp.startDate} – ${exp.endDate}` : "",
    description: exp.description,
  }));

  const skillItems = (data.skills || []).map((s) => ({
    title: s.name,
    subtitle: s.level,
  }));

  const educationItems = (data.educations || []).map((edu) => ({
    title:
      edu.degree !== "Select degree"
        ? `${edu.degree} in ${edu.fieldOfStudy}`
        : edu.fieldOfStudy,
    subtitle: edu.school,
    date:
      edu.startDate || edu.endDate ? `${edu.startDate} – ${edu.endDate}` : "",
    description: edu.gpa ? `GPA: ${edu.gpa}` : "",
  }));

  const projectItems = (data.projects || []).map((proj) => ({
    title: proj.name,
    subtitle: proj.technologies,
    description: proj.description,
    date: proj.link,
  }));

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f8fafc]">
      <div className="absolute top-2 right-2 z-50">
        <Button
          onClick={handlePrint}
          variant="primary"
          size="sm"
          leftIcon={<span>📥</span>}
          className="shadow-2xl"
        >
          Download PDF
        </Button>
      </div>

      <div
        ref={resumeRef}
        className="flex min-h-screen w-full bg-white print:m-0 print:p-0"
      >
        <div className="w-[30%] bg-[#1a1f3c] text-slate-300 p-8 flex flex-col gap-10">
          <div className="flex justify-center mt-6">
            <div className="relative p-1 rounded-full bg-gradient-to-b from-blue-400 to-purple-500">
              <Avatar size="lg" isPreview={true} src={data.photo} />
            </div>
          </div>

          <Contact data={data} />
          {data.skills?.length > 0 && <Skill data={data} />}
          {data.educations?.length > 0 && <Education data={data} />}
        </div>

        <div className="flex-1 bg-white p-14">
          <div className="mb-8">
            <h1 className="text-4xl font-black text-[#1a1f3c] tracking-tight uppercase leading-none">
              {data.firstName} {data.lastName}
            </h1>
            {data.jobTitle && (
              <div className="mt-3 inline-block bg-[#5b6ef1] text-white px-6 py-2 rounded-full text-[13px] font-bold">
                {data.jobTitle}
              </div>
            )}
          </div>

          {data.summary && (
            <DynamicSection title="Profile" items={profileItems} />
          )}
          {experienceItems.length > 0 && (
            <DynamicSection title="Work Experience" items={experienceItems} />
          )}
          {skillItems.length > 0 && (
            <DynamicSection title="Key Skills" items={skillItems} />
          )}
          {projectItems.length > 0 && (
            <DynamicSection title="Projects" items={projectItems} />
          )}
          {educationItems.length > 0 && (
            <DynamicSection title="Education Details" items={educationItems} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Preview;
