import { useLocation, useNavigate } from "react-router-dom";
import steps from "./steps";

const ProgressBar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname;
  const currentStepIndex = steps.findIndex((step) => step.path === currentPath);

  return (
    <div style={{ width: "75%", margin: "20px auto" }}>

      <div style={{ display: "flex", justifyContent: "space-between", cursor: "pointer" }}>
        {steps.map((step, idx) => (
          <div
            key={step.path}
            onClick={() => navigate(step.path)}
            title={step.label}
            style={{
              flex: 1,
              height: "8px",
              margin: "0 5px",
              backgroundColor: idx <= currentStepIndex ? "#4caf50" : "#ddd",
              borderRadius: "4px",
              transition: "background-color 0.3s ease",
              cursor: "pointer",
            }}
          />
        ))}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "8px",
          fontSize: "0.85rem",
          color: "#333",
        }}
      >
        {steps.map((step, idx) => (
          <div
            key={step.path + "-label"}
            onClick={() => navigate(step.path)}
            style={{
              flex: 1,
              textAlign: "center",
              margin: "0 5px",
              fontWeight: idx === currentStepIndex ? "bold" : "normal",
              cursor: "pointer",
              color: "grey",
              fontWeight: "bold"
            }}
          >
            {step.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
