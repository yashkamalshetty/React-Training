import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FormContext } from "../context/FormContext";

const Bank = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useContext(FormContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: formData.bankDetails || {},
  });

  const onSubmit = (data) => {
    updateFormData("bankDetails", data);
    navigate("/contact");
  };

  return (
    <div className="bank-form-container">
    <style>
      {`
        .bank-form-container {
          max-width: 500px;
          margin: 24px auto;
          background: #fafbfc;
          padding: 16px;
          border-radius: 6px;
          font-family: Arial, sans-serif;
          border: 1px solid #bbb;
        }
        .bank-form-container label {
          display: block;
          font-weight: 600;
          margin-bottom: 3px;
        }
        .bank-form-container input[type="text"] {
          width: 100%;
          margin-bottom: 7px;
          padding: 7px;
          border: 1px solid #ccc;
          border-radius: 3px;
          box-sizing: border-box;
        }
        .bank-form-container button {
          background: #3b4d66ff;
          color: #fff;
          padding: 7px 14px;
          border: none;
          border-radius: 3px;
          cursor: pointer;
          font-size: 1em;
        }
        .bank-form-container button[type="button"] {
          background: #777;
          margin-right: 8px;
        }
        .bank-form-container button:hover {
          background: #232528ff;
        }
        .bank-form-container button[type="button"]:hover {
          background: #555;
        }
      `}
    </style>
      <h2>Form 3: Bank Details:</h2>
      <form onSubmit={handleSubmit(onSubmit)}>

        <div style={{ marginBottom: "10px" }}>
          <label>Bank Account Number: </label>
          <input
            type="text"
            placeholder = "Must be 9 to 18 digits"
            {...register("accountNumber", {
              required: "Account number is required",
              pattern: {
                value: /^\d{9,18}$/,
                message: "Must be 9 to 18 digits",
              },
            })}
          />
          {errors.accountNumber && <p style={{color: 'red'}}>
                    {errors.accountNumber.message}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>IFSC Code: </label>
          <input
            type="text"
            placeholder= "(eg: ABCD0123456)"
            {...register("ifsc", {
              required: "IFSC code is required",
              pattern: {
                value: /^[A-Z]{4}0[A-Z0-9]{6}$/,
                message: "Invalid IFSC format. Must be Alphanumeric...",
              },
            })}
          />
          {errors.ifsc && <p style={{color: 'red'}}>
                    {errors.ifsc.message}</p>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>PAN Number: </label>
          <input
            type="text"
            placeholder= "(e.g., ABCDE1234F)"
            {...register("pan", {
              required: "PAN number is required",
              pattern: {
                value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
                message: "Invalid PAN format (e.g., ABCDE1234F)",
              },
            })}
          />
          {errors.pan && <p style={{color: 'red'}}>
                    {errors.pan.message}</p>}
        </div>

        <button type="button" onClick={() => navigate("/job")}>
          Back
        </button>
        <button type="submit" style={{ marginLeft: "10px" }}>
          Next
        </button>
      </form>
    </div>
  );
};

export default Bank;
