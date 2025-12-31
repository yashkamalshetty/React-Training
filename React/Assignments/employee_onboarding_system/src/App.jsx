import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FormProvider } from "./context/FormContext.jsx";
import Personal from "./details/Personal.jsx";
import Job from "./details/Job.jsx";
import Bank from "./details/Bank.jsx";
import EmergencyContacts from "./details/Contact.jsx";
import Document from "./details/Documents.jsx";
import Review from "./details/review.jsx";
import ProgressBar from "./component/progressBar.jsx";


function App() {

  return (
    <FormProvider>
      <Router>
        <h1 style={{ textAlign: "center", marginTop: "20px", fontWeight: "bold", fontStyle: "italic" }}>Enterprise Employee Onboarding System</h1>
        <ProgressBar />
        <Routes>
          <Route path="/" element={<Personal />} />
          <Route path="/job" element={<Job />} />
          <Route path="/bank" element={<Bank />} />
          <Route path="/contact" element={<EmergencyContacts />} />
          <Route path="/documents" element={<Document />} />
          <Route path="/review" element={<Review />} />
        </Routes>
      </Router>
    </FormProvider>
  )
}

export default App
