import { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { login } from "../services/api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", form);
    // TODO: Add API call
  };

  const fields = [
    {
      name: "email",
      type: "email",
      label: "Email Address",
      placeholder: "you@example.com",
      icon: <Mail className="absolute left-3 top-3 text-gray-400" size={18} />,
    },
    {
      name: "password",
      type: showPassword ? "text" : "password",
      label: "Password",
      placeholder: "••••••••",
      icon: <Lock className="absolute left-3 top-3 text-gray-400" size={18} />,
      toggle: true,
    },
  ];

  return (
    <main className="flex items-center justify-center min-h-[85vh] bg-gradient-to-br from-purple-100 via-white to-purple-50 px-4">
      <section className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-purple-800 mb-2">
          Login
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Welcome back! Please login to your <span className="font-semibold text-purple-700">StaySync</span> account.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                {field.label}
              </label>
              <div className="relative">
                {field.icon}
                <input
                  type={field.type}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  required
                  placeholder={field.placeholder}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none transition shadow-sm"
                />
                {field.toggle && (
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-900 transition shadow-md"
          >
            Login
          </button>
        </form>

        {/* Footer text */}
        <p className="text-sm text-center text-gray-500 mt-6">
          Don’t have an account?{" "}
          <a href="/signup" className="text-purple-700 font-medium hover:underline">
            Sign Up
          </a>
        </p>
      </section>
    </main>
  );
}
