import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [role, setRole] = useState("patient");
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate(`/${role}`);
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        <input className="input" placeholder="Email" />
        <input className="input mt-2" placeholder="Password" type="password" />

        <select
          className="input mt-2"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
          <option value="pharmacy">Pharmacy</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full mt-4 p-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}
