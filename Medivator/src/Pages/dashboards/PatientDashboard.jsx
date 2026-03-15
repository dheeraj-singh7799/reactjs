import { Link } from "react-router-dom";

export default function PatientDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Patient Dashboard</h1>

      <div className="mt-4 space-x-4">
        <Link to="/symptom" className="btn">Symptom Checker</Link>
        <Link to="/video" className="btn">Video Consultation</Link>
      </div>
    </div>
  );
}
