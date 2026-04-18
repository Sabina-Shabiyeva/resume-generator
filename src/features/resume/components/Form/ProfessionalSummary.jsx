import React from "react";
import Card from "@/shared/components/Card";
import Textarea from "@/shared/components/Textarea";

const ProfessionalSummary = () => {
  return (
    <Card title="Professional Summary" icon="📝">
      <Textarea
        name="summary"
        label=" Write a compelling summary about yourself"
        rows="4"
        placeholder="Passionate software engineer with 5+ years of experience..."
        className="bg-[#161d2a] border border-slate-700/50 p-4 rounded-xl text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all resize-none"
      />
    </Card>
  );
};

export default ProfessionalSummary;
