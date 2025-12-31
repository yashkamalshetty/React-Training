import { createContext, useState, useEffect } from "react";

export const FormContext = createContext();

export const FormProvider = ({ children }) => {

  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("formData");
    return saved
      ? JSON.parse(saved)
      : {
          personalDetails: {},
          jobDetails: {},
          bankDetails: {},
          emergencyContacts: [],
          documents: [],
        };
  });

  const updateFormData = (section, data) => {
    setFormData((prev) => ({
      ...prev,
      [section]: data,
    }));
  };

  useEffect(() => {
    const { documents, personalDetails, ...rest } = formData;

    const safeData = {
      ...rest,
      personalDetails: {
        ...personalDetails,
        photo: undefined,
      },
      documents: [], 
    };

    localStorage.setItem("formData", JSON.stringify(safeData));
    }, [formData]);

    const resetFormData = () => {
    const empty = {
      personalDetails: {},
      jobDetails: {},
      bankDetails: {},
      emergencyContacts: [],
      documents: [],
    };

    setFormData(empty);
    localStorage.removeItem("formData");
  };

  return (
    <FormContext.Provider value={{ formData, updateFormData, resetFormData }}>
      {children}
    </FormContext.Provider>
  );
};
