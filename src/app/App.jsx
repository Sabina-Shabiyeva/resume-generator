import React, { useState } from "react";
import Container from "@/features/resume/components/Container";
import Form from "@/features/resume/components/Form";
import Preview from "@/features/resume/components/Preview";
import Table from "@/features/resume/components/Table";

const App = () => {
  const [resumeData, setResumeData] = useState(null);

  const handleSave = (values) => {
    setResumeData(values);
  };

  return (
    <Container
      form={<Form onSave={handleSave} />}
      preview={<Preview data={resumeData} />}
      table={<Table />}
    />
  );
};

export default App;
