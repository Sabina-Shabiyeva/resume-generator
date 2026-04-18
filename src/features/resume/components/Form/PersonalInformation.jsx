import React, { useRef } from "react";
import { useFormikContext } from "formik";
import Card from "@/shared/components/Card";
import Input from "@/shared/components/Input";
import Button from "@/shared/components/Button";
import Avatar from "@/shared/components/Avatar";

const PersonalInformation = () => {
  const { setFieldValue, values } = useFormikContext();
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.currentTarget.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFieldValue("photo", reader.result);
      };
      reader.readAsDataURL(file);
    }
    event.target.value = null;
  };

  const handleRemovePhoto = () => {
    setFieldValue("photo", ""); 
  };

  return (
    <Card title="Personal Information" icon="👤">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-6 p-6 border border-dashed border-slate-700 rounded-2xl bg-[#161d2a]/50">
          <Avatar size="md" src={values.photo} />
          <div>
            <Input
              type="file"
              name="photo"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
            />

            <div className="flex flex-col gap-2">
              <Button
                type="button"
                variant="secondary"
                size="md"
                leftIcon={<span>📷</span>}
                onClick={() => fileInputRef.current.click()}
                className="bg-[#2d3748] hover:bg-[#3a4659] border-none shadow-lg text-sm w-fit"
              >
                {values.photo ? "Change Photo" : "Upload Photo"}
              </Button>

              <div className="flex flex-col">
                <p className="text-[11px] text-slate-600 mt-1 italic">
                  JPG, PNG — CV və PDF-də görünür
                </p>

                {values.photo && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="cursor-pointer text-[11px] text-red-500 hover:text-red-400 font-medium w-fit mt-1 underline underline-offset-2 transition-colors"
                  >
                    Şəkli sil
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <Input
            name="firstName"
            label="First Name"
            placeholder="John"
            required
          />
          <Input name="lastName" label="Last Name" placeholder="Doe" required />
          <Input
            name="jobTitle"
            label="Job Title"
            placeholder="Senior Software Engineer"
            required
          />
          <Input
            name="email"
            label="Email"
            placeholder="john@example.com"
            required
          />
          <Input
            name="phone"
            label="Phone"
            placeholder="+1 (555) 000-0000"
            required
          />
          <Input
            name="location"
            label="Location"
            placeholder="San Francisco, CA"
            required
          />
          <Input name="website" label="Website" placeholder="yourwebsite.dev" />
          <Input
            name="linkedin"
            label="Linkedin"
            placeholder="linkedin.com/in/yourname"
          />
        </div>
      </div>
    </Card>
  );
};

export default PersonalInformation;
