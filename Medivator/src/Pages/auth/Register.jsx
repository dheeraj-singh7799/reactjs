export default function Register() {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="bg-white p-8 shadow rounded w-96">
        <h2 className="text-xl font-bold mb-4">Register</h2>

        <input className="input" placeholder="Name" />
        <input className="input mt-2" placeholder="Email" />
        <input className="input mt-2" placeholder="Password" />

        <button className="bg-green-500 text-white w-full mt-4 p-2 rounded">
          Register
        </button>
      </div>
    </div>
  );
}
