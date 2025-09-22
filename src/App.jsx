import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ApplicationForm from "./pages/ApplicationForm.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import axios from "axios";

const App = () => {
  // state for testing API fetch
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("/api/data") // replace with your API
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, []);

  return (
    <div className="flex flex-col min-h-screen w-full">
      <Router>
        {/* Fixed Navbar */}
        <header className="fixed top-0 left-0 w-full z-50">
          <Navbar />
        </header>

        {/* Page Content with padding so it doesn’t overlap Navbar/Footer */}
        <main className="flex-grow pt-16 pb-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/apply" element={<ApplicationForm />} />
          </Routes>

          {/* Example showing API data */}
          <section className="mt-8 p-4 bg-gray-100 rounded">
            <h2 className="text-xl font-bold mb-2">Fetched Data</h2>
            <p>Total items: {data.length}</p>
            {data.map((item, i) => (
              <div key={i} className="p-2 border-b">
                <h3 className="font-semibold">{item.title}</h3>
                <p>{item.content}</p>
              </div>
            ))}
          </section>
        </main>

        {/* Fixed Footer */}
        <footer className="fixed bottom-0 left-0 w-full z-50">
          <Footer />
        </footer>
      </Router>
    </div>
  );
};

export default App;
