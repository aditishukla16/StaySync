import React from "react";
import { Link } from "react-router-dom";
import { HomeIcon, MessageSquare, ClipboardCheck, ArrowRight, Users } from "lucide-react";

const Home = () => {
  return (
    <div className="flex flex-col items-center text-center w-full">
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-r from-purple-200 to-purple-800 text-white py-24 px-6 overflow-hidden">
        {/* Decorative background blob */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,white,transparent_70%)]"></div>

        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-md">
            Welcome to <span className="text-yellow-300">StaySync</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 opacity-90">
            The smarter way to manage hostel seats — apply, track, and connect with ease.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-6 justify-center">
            <Link to="/signup">
              <button className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-yellow-500 text-purple-900 font-semibold rounded-full text-lg hover:bg-yellow-300 shadow-lg transition flex items-center gap-2">
                🚀 Get Started <ArrowRight size={18} />
              </button>
            </Link>
            <Link to="/login">
              <button className="px-8 py-3 bg-white text-purple-800 font-semibold rounded-full text-lg hover:bg-gray-100 shadow-lg transition">
                🔑 Login
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-6">
        <div className="p-8 bg-white rounded-2xl shadow-md border hover:shadow-xl transition transform hover:-translate-y-1">
          <HomeIcon size={40} className="text-purple-700 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-3 text-purple-700">Smart Allocation</h3>
          <p className="text-gray-600">
            Hostel seats allocated fairly based on distance and priority, reducing hassle.
          </p>
        </div>

        <div className="p-8 bg-white rounded-2xl shadow-md border hover:shadow-xl transition transform hover:-translate-y-1">
          <MessageSquare size={40} className="text-purple-700 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-3 text-purple-700">Live Chat Support</h3>
          <p className="text-gray-600">
            Get instant assistance from the hostel admin team via real-time chat.
          </p>
        </div>

        <div className="p-8 bg-white rounded-2xl shadow-md border hover:shadow-xl transition transform hover:-translate-y-1">
          <ClipboardCheck size={40} className="text-purple-700 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-3 text-purple-700">Easy Application</h3>
          <p className="text-gray-600">
            Apply for hostels in a few clicks — no paperwork, no long queues.
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="mt-24 w-full max-w-5xl px-6">
        <h2 className="text-3xl font-bold mb-12 text-purple-800">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-6 bg-purple-50 rounded-xl shadow hover:shadow-lg transition">
            <span className="text-3xl font-bold text-purple-700">1</span>
            <h3 className="text-lg font-semibold mt-2 mb-2">Apply Online</h3>
            <p className="text-gray-600">Fill out a simple application form in minutes.</p>
          </div>
          <div className="p-6 bg-purple-50 rounded-xl shadow hover:shadow-lg transition">
            <span className="text-3xl font-bold text-purple-700">2</span>
            <h3 className="text-lg font-semibold mt-2 mb-2">Review & Approval</h3>
            <p className="text-gray-600">Admins review based on eligibility and priority rules.</p>
          </div>
          <div className="p-6 bg-purple-50 rounded-xl shadow hover:shadow-lg transition">
            <span className="text-3xl font-bold text-purple-700">3</span>
            <h3 className="text-lg font-semibold mt-2 mb-2">Get Your Seat</h3>
            <p className="text-gray-600">Receive confirmation and secure your hostel spot hassle-free.</p>
          </div>
        </div>
      </section>

      {/* Call to Action Footer */}
      <section className="mt-24 mb-16 w-full bg-purple-700 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to simplify your hostel life?</h2>
          <p className="mb-6 text-lg opacity-90">Join StaySync today and experience stress-free hostel seat management.</p>
          <Link to="/signup">
            <button className="px-10 py-4 bg-yellow-400 text-purple-900 font-semibold rounded-full text-lg hover:bg-yellow-300 shadow-lg transition">
              Join Now
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
