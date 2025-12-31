import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FormContext } from "../context/FormContext";

const dept = ["Engineering", "HR", "Sales", "Finance", "Marketing"];
const locations = ["Mangalore", "Bangalore", "Mumbai", "Delhi", "Chennai"];

const Job = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useContext(FormContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: formData.jobDetails || {},
  });

  const onSubmit = (data) => {
    const joiningDate = new Date(data.joiningDate);
    const today = new Date();
    if (joiningDate < today.setHours(0, 0, 0, 0)) {
      alert("Joining date cannot be in the past.");
      return;
    }
    updateFormData("jobDetails", data);
    navigate("/bank");
  };

  return (
    <div className="job-form-container">
    <style>
      {`
        .job-form-container {
          max-width: 500px;
          margin: 24px auto;
          background: #fafbfc;
          padding: 16px;
          border-radius: 6px;
          font-family: Arial, sans-serif;
          border: 1px solid #bbb;
        }
        .job-form-container label {
          display: block;
          font-weight: 600;
          margin-bottom: 3px;
        }
        .job-form-container input[type="text"],
        .job-form-container input[type="date"],
        .job-form-container select {
          width: 100%;
          margin-bottom: 7px;
          padding: 7px;
          border: 1px solid #ccc;
          border-radius: 3px;
          box-sizing: border-box;
        }
        .job-form-container button {
          background: #3b4d66ff;
          color: #fff;
          padding: 7px 14px;
          border: none;
          border-radius: 3px;
          cursor: pointer;
          font-size: 1em;
        }
        .job-form-container button[type="button"] {
          background: #777;
          margin-right: 8px;
        }
        .job-form-container button:hover {
          background: #232528ff;
        }
        .job-form-container button[type="button"]:hover {
          background: #555;
        }
      `}
    </style>

      <h2>Form 2: Job Details:</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: "10px" }}>
          <label>Employee ID: </label>
          <input
            type="text"
            placeholder = "Enter EmpID"
            {...register("empId", {
              required: "Employee ID is required",
              pattern: {
                value: /^[a-zA-Z0-9]+$/,
                message: "Only alphanumeric characters allowed",
              },
            })}
          />
          {errors.empId && <p style={{color: 'red'}}>
                {errors.empId.message}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Department: </label>
          <select {...register("dept", { required: "Department is required" })}>
            <option value="">Select Department</option>
            {dept.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.dept && <p style={{color: 'red'}}>
                    {errors.dept.message}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Role/Designation: </label>
          <input
            type="text"
            placeholder = "Enter Role"
            {...register("designation", {
              required: "Designation is required",
            })}
          />
          {errors.designation && <p style={{color: 'red'}}>
                    {errors.designation.message}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Joining Date: </label>
          <input
            type="date"
            {...register("joiningDate", {
              required: "Joining date is required",
            })}
          />
          {errors.joiningDate && <p style={{color: 'red'}}>
                    {errors.joiningDate.message}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Work Location: </label>
          <select
            {...register("location", { required: "Location is required" })}
          >
            <option value="">Select Location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          {errors.location && <p style={{color: 'red'}}>
                    {errors.location.message}</p>}
        </div>

        <button type="button" onClick={() => navigate("/")}>
          Back
        </button>
        <button type="submit" style={{ marginLeft: "10px" }}>
          Next
        </button>
      </form>
    </div>
  );
};

export default Job;