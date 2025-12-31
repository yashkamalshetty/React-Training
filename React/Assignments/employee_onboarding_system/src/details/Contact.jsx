import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FormContext } from "../context/FormContext";

const relationOptions = ["Father", "Mother", "Other"];

const EmergencyContacts = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useContext(FormContext);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      contacts: formData.emergencyContacts.length
        ? formData.emergencyContacts
        : [{ name: "", relation: "", phone: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  const onSubmit = (data) => {
    updateFormData("emergencyContacts", data.contacts);
    navigate("/documents");
  };

  return (
    <div className="emergency-form-container">
    <style>
      {`
        .emergency-form-container {
          max-width: 600px;
          margin: 24px auto;
          padding: 16px;
          font-family: Arial, sans-serif;
          border: 1px solid #bbb;
          border-radius: 6px;
          background: #fafbfc;
        }
        label {
          display: block;
          font-weight: 600;
          margin-bottom: 4px;
        }
        input[type="text"], select {
          width: 100%;
          padding: 7px;
          margin-bottom: 8px;
          border: 1px solid #ccc;
          border-radius: 3px;
          box-sizing: border-box;
        }
        p {
          color: red;
          font-size: 0.9em;
          margin: 2px 0 8px 0;
        }
        button {
          cursor: pointer;
          border-radius: 3px;
          border: none;
          padding: 7px 14px;
          font-size: 1em;
        }
        button.remove {
          background: tomato;
          color: white;
          margin-top: 5px;
        }
        button.remove:hover {
          background: #d84315;
        }
        button:not(.remove) {
          background: #787b7fff;
          color: white;
          margin-bottom: 20px;
        }
        button:not(.remove):hover {
          background: #232528ff;
        }
        form > div {
          border: 1px solid #ccc;
          padding: 10px;
          margin-bottom: 20px;
          border-radius: 4px;
        }
        form > div:last-child {
          border: none;
          padding: 0;
          margin-bottom: 0;
        }
        form > div:last-child button {
          margin-left: 10px;
        }
      `}
    </style>
      <h2>Form 4: Emergency Contacts:</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map((field, index) => (
          <div key={field.id} style={{ marginBottom: "20px", padding: "10px", border: "1px solid #ccc" }}>
            <div>
              <label>Name: </label>
              <input
              type="text"
              placeholder = "Enter Name"
                {...register(`contacts.${index}.name`, {
                  required: "Name is required",
                  minLength: { value: 3, message: "Minimum 3 characters needed" },
                })}
              />
              <p style={{ color: "red" }}>{errors?.contacts?.[index]?.name?.message}</p>
            </div>

            <div>
              <label>Relation: </label>
              <select
                {...register(`contacts.${index}.relation`, {
                  required: "Relation is required",
                })}
              >
                <option value="">Select</option>
                {relationOptions.map((rel) => (
                  <option key={rel} value={rel}>
                    {rel}
                  </option>
                ))}
              </select>
              <p style={{ color: "red" }}>{errors?.contacts?.[index]?.relation?.message}</p>
            </div>

            <div>
              <label>Phone: </label>
              <input
                type="text"
                placeholder = "Enter Phone"
                {...register(`contacts.${index}.phone`, {
                  required: "Phone number is required",
                  pattern: {
                    value: /^\d{10}$/,
                    message: "Must be 10 digits",
                  },
                })}
              />
              <p style={{ color: "red" }}>{errors?.contacts?.[index]?.phone?.message}</p>
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                style={{ marginTop: "5px", background: "tomato", color: "white" }}
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ name: "", relation: "", phone: "" })}
          style={{ marginBottom: "20px" }}
        >
          + Add Contact
        </button>

        <div>
          <button type="button" onClick={() => navigate("/bank")}>
            Back
          </button>
          <button type="submit" style={{ marginLeft: "10px" }}>
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmergencyContacts;
