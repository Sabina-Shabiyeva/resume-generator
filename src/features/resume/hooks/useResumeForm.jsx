import { useCallback } from "react";
import * as Yup from "yup";

export const useResumeForm = (formik) => {
  const { setFieldValue, resetForm } = formik;

  const addItem = useCallback(
    (key, initialObject) => {
      setFieldValue(key, (prevValues) => [
        ...(prevValues || []),
        initialObject,
      ]);
    },
    [setFieldValue],
  );

  const removeItem = useCallback(
    (key, index) => {
      setFieldValue(key, (prevValues) =>
        prevValues.filter((_, i) => i !== index),
      );
    },
    [setFieldValue],
  );

  const handleReset = useCallback(() => {
    resetForm();
  }, [resetForm]);

  return { addItem, removeItem, handleReset };
};

export const resumeValidationSchema = Yup.object().shape({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  jobTitle: Yup.string().required("Job title is required"),
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  phone: Yup.string()
    .matches(
      /^(?:\+994|0)?(?:12|50|51|55|70|77|99|10)[2-9]\d{6}$/,
      "Please enter a valid Azerbaijan phone number",
    )
    .required("Phone number is required"),
  location: Yup.string()
    .min(3, "Location is too short")
    .required("Location is required"),
  website: Yup.string()
    .url("Please enter a valid URL (e.g., https://example.com)")
    .nullable()
    .notRequired(),
  linkedin: Yup.string()
    .url("Please enter a valid LinkedIn URL")
    .matches(/linkedin\.com/, "Must be a valid LinkedIn link")
    .nullable()
    .notRequired(),
  experiences: Yup.array().of(
    Yup.object().shape({
      company: Yup.string().required("Company name is required"),
      role: Yup.string().required("Job role is required"),
    }),
  ),
  educations: Yup.array().of(
    Yup.object().shape({
      school: Yup.string().required("School is required"),
      degree: Yup.string().required("Degree is required"),
    }),
  ),
});
