export default function SymptomChecker() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Symptom Checker</h1>

      <textarea
        placeholder="Enter symptoms..."
        className="border p-2 w-full mt-4"
      />

      <button className="bg-blue-500 text-white p-2 mt-4 rounded">
        Check
      </button>
    </div>
  );
}
