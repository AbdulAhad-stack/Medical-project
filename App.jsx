import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/loginpage.jsx";

import About from "./components/about.jsx"
import Contact from "./components/contact.jsx";
import PatientSignup from "../src/pages/patientSignup.jsx"
import DoctorSignup from "../src/pages/doctorsignup.jsx"
import Successpagedoctor from "../src/success pages/successpagedoctor.jsx"
import Successpagepatient from "../src/success pages/successpagepatient.jsx"
import MedicalChatbot from "./components/MedicalChatbot";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* First page */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/patient-signup" element={<PatientSignup />} />
        <Route path="/doctor-signup" element={<DoctorSignup />} />
        {/* Chatbot page */}
        <Route path="/chat" element={<MedicalChatbot />} />
        <Route path="/LoginPage" element={<LoginPage />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Successpagedoctor" element={<Successpagedoctor />} />
        <Route path="/Successpagepatient" element={<Successpagepatient />} />
        <Route path="/chatbot" element={<MedicalChatbot />} />
      </Routes>
    </BrowserRouter>
    
  );
};

export default App;