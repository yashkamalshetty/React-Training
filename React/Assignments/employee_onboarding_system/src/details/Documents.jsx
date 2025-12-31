import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { FormContext } from "../context/FormContext";

const Document = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useContext(FormContext);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  const [files, setFiles] = useState(formData.documents || []);

  const onSubmit = () => {
    if (files.length === 0) {
      alert("Please upload at least one document.");
      return;
    }
    updateFormData("documents", files);
    navigate("/review");
  };

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);

    const pdfFiles = newFiles.filter((file) => file.type === "application/pdf");

    if (files.length + pdfFiles.length > 5) {
      alert("You can only upload up to 5 PDF files.");
      return;
    }

    setFiles((prev) => [...prev, ...pdfFiles]);
    setValue("documents", [...files, ...pdfFiles]);
  };

  const handleRemove = (index) => {
    const updated = [...files];
    updated.splice(index, 1);
    setFiles(updated);
    setValue("documents", updated);
  };

  useEffect(() => {
    register("documents");
  }, [register]);

  return (
    <div className="document-form-container">
    <style>
      {`
        .document-form-container {
          max-width: 600px;
          margin: 24px auto;
          padding: 16px;
          font-family: Arial, sans-serif;
          border: 1px solid #bbb;
          border-radius: 6px;
          background: #fafbfc;
        }
        label {
          font-weight: 600;
          display: block;
          margin-bottom: 8px;
        }
        input[type="file"] {
          width: 100%;
          padding: 6px 4px;
          border: 1px solid #ccc;
          border-radius: 3px;
          box-sizing: border-box;
        }
        ul {
          padding-left: 16px;
          margin-top: 6px;
        }
        li {
          margin-bottom: 6px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        button {
          cursor: pointer;
          border: none;
          border-radius: 3px;
          padding: 6px 12px;
          font-size: 1em;
        }
        button[type="button"]:not(.remove) {
          background: #3b4d66ff;
          color: white;
          margin-right: 8px;
        }
        button[type="button"]:not(.remove):hover {
          background: black;
        }
        button.remove {
          background: tomato;
          color: white;
        }
        button.remove:hover {
          background: #d84315;
        }
        p {
          margin-top: 6px;
          font-style: italic;
          color: #666;
        }
        div:last-child {
          margin-top: 20px;
          display: flex;
          justify-content: flex-start;
        }
      `}
    </style>
      <h2>Form 5: Document Upload:</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Upload PDFs (Max 5 files): </label>
          <input type="file" accept="application/pdf" multiple onChange={handleFileChange} />
        </div>

        <div style={{ marginTop: "10px" }}>
          <strong>Files Uploaded:</strong>
          {files.length === 0 && <p>No files uploaded yet.</p>}
          <ul>
            {files.map((file, idx) => (
              <li key={idx} style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{file.name}</span>
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  style={{ marginLeft: "10px", background: "tomato", color: "white" }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: "20px" }}>
          <button type="button" onClick={() => navigate("/contact")}>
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

export default Document;
