import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Pages/auth/Login";
import Register from "./Pages/auth/Register";

import PatientDashboard from "./Pages/dashboards/PatientDashboard";
import DoctorDashboard from "./Pages/dashboards/DoctorDashboard";
import PharmacyDashboard from "./Pages/dashboards/PharmacyDashboard";
import AdminDashboard from "./Pages/dashboards/AdminDashboard";

import SymptomChecker from "./Pages/patient/SymptomChecker";
import VideoConsultation from "./Pages/patient/VideoConsultation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/pharmacy" element={<PharmacyDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/symptom" element={<SymptomChecker />} />
        <Route path="/video" element={<VideoConsultation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
