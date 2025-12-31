import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FormContext } from "../context/FormContext";

const Review = () => {


    const Section = ({ title, children, onEdit }) => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div style={{ marginBottom: "20px", borderBottom: "1px solid #ddd" }}>
        <h3
            style={{ cursor: "pointer" }}
            onClick={() => setCollapsed(!collapsed)}
        >
            {title} {collapsed ? "▼" : "▲"}
        </h3>
        {!collapsed && (
            <div>
            {children}
            <button onClick={onEdit} style={{ marginTop: "5px" }}>
                Edit
            </button>
            </div>
        )}
        </div>
    );
    };


  const { formData, resetFormData } = useContext(FormContext);
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const handleEdit = (path) => navigate(path);

  const handleFinalSubmit = () => {
    console.log("Submitted data:", formData);
    resetFormData();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center" }}>
        <h2>✅ Submission Successful!</h2>
        <p>All your details have been saved.</p>
      </div>
    );
  }

  return (
    <div className="review-container">
    <style>
      {`
        .review-container {
          max-width: 700px;
          margin: 24px auto;
          padding: 16px;
          font-family: Arial, sans-serif;
          border: 3px solid #bbb;
          border-radius: 10px;
          background: #d3d7dbff;
        }
        h2 {
          margin-bottom: 20px;
          margin-left: 35%;
        }
        h3 {
          cursor: pointer;
          margin-bottom: 8px;
          user-select: none;
        }
        h3:hover {
          color: red;
        }
        div.section {
          margin-bottom: 20px;
          border-bottom: 1px solid #ddd;
          padding-bottom: 12px;
        }
        div.section img {
          margin-top: 8px;
          border-radius: 4px;
          object-fit: cover;
          display: block;
        }
        p {
          margin: 5px 0;
        }
        p > b {
          font-weight: 600;
        }
        button {
          cursor: pointer;
          border: none;
          border-radius: 4px;
          padding: 7px 14px;
          font-size: 1em;
        }
        button + button {
          margin-left: 10px;
        }
        button:hover {
          background: #3b4d66ff;
          color: white;
        }
        button:active {
          background: #0d3e80;
        }
        button:focus {
          outline: none;
        }
        div.section > div > button {
          margin-top: 8px;
          background: #1976d2;
          color: white;
        }
      `}
    </style>
      <h2>Review & Submit</h2>

      <Section title="Personal Details" onEdit={() => handleEdit("/")}>
        <p><b>Name:</b> {formData.personalDetails?.name}</p>
        <p><b>Email:</b> {formData.personalDetails?.email}</p>
        <p><b>Phone:</b> {formData.personalDetails?.phone}</p>
        <p><b>DOB:</b> {formData.personalDetails?.dob}</p>
        {formData.personalDetails?.photo?.[0] && (
        <img
          src={URL.createObjectURL(formData.personalDetails.photo[0])}
          alt="Profile"
          width={100}
          height={100}
        />
      )}
      </Section>

      <Section title="Job Details" onEdit={() => handleEdit("/job")}>
        <p><b>Employee ID:</b> {formData.jobDetails?.employeeId}</p>
        <p><b>Department:</b> {formData.jobDetails?.department}</p>
        <p><b>Designation:</b> {formData.jobDetails?.designation}</p>
        <p><b>Joining Date:</b> {formData.jobDetails?.joiningDate}</p>
        <p><b>Location:</b> {formData.jobDetails?.location}</p>
      </Section>

      <Section title="Bank Details" onEdit={() => handleEdit("/bank")}>
        <p><b>Account No:</b> {formData.bankDetails?.accountNumber}</p>
        <p><b>IFSC:</b> {formData.bankDetails?.ifsc}</p>
        <p><b>PAN:</b> {formData.bankDetails?.pan}</p>
      </Section>

      <Section title="Emergency Contacts" onEdit={() => handleEdit("/contact")}>
        {formData.emergencyContacts?.map((c, idx) => (
          <div key={idx}>
            <p><b>Contact #{idx + 1}</b></p>
            <p>Name: {c.name}</p>
            <p>Relation: {c.relation}</p>
            <p>Phone: {c.phone}</p>
          </div>
        ))}
      </Section>

      <Section title="Uploaded Documents" onEdit={() => handleEdit("/documents")}>
        {formData.documents?.map((file, idx) => (
          <p key={idx}>{file.name}</p>
        ))}
      </Section>

      <div style={{ marginTop: "20px" }}>
        <button type="button" onClick={() => navigate("/documents")}>
          Back
        </button>
        <button
          style={{ marginLeft: "10px" }}
          onClick={handleFinalSubmit}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Review;


