import { useState } from "react";

export default function ApplicationForm() {
  const [form, setForm] = useState({
    hostel: "",
    documents: null,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, documents: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Application submitted:", form);
    // TODO: Handle API submission
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-gray-50 px-4">
      <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h2 className="text-3xl font-bold text-center text-purple-800 mb-6">
          Apply for Hostel
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Hostel Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Select Hostel
            </label>
            <select
              name="hostel"
              value={form.hostel}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none transition shadow-sm"
            >
              <option value="">-- Select --</option>
              <option value="Hostel A">KP Hostel</option>
              <option value="Hostel B">DDU Hostel</option>
              <option value="Hostel C">DBGH Hostel</option>
              <option value="Hostel D">RLBH Hostel</option>
              <option value="Hostel E">APJ Hostel</option>
            </select>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Upload Documents
            </label>
            <input
              type="file"
              name="documents"
              onChange={handleFileChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg cursor-pointer focus:ring-2 focus:ring-purple-500 transition"
            />
            {form.documents && (
              <p className="text-sm text-gray-500 mt-1">
                Selected file: <span className="font-medium">{form.documents.name}</span>
              </p>
            )}
            <p className="text-xs text-gray-400 mt-1">
              Accepted formats: PDF, JPG, PNG
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-900 transition shadow-md"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

