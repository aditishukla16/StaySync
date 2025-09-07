import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ApplicationForm from './pages/ApplicationForm.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from "./components/Footer.jsx";

const App = () => (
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
      </main>

      {/* Fixed Footer */}
      <footer className="fixed bottom-0 left-0 w-full z-50">
        <Footer />
      </footer>
    </Router>
  </div>
);

export default App;
