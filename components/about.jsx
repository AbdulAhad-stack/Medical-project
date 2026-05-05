import React from "react";
import Navbar from "../components/navbar";
import { HeartPulse, Stethoscope, Users } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-100">

      <Navbar />

      {/* HERO SECTION */}
      <section className="text-center py-16 px-6">
        <h1 className="text-4xl font-bold text-gray-800">
          About Medical Portal
        </h1>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Medical Portal is a digital healthcare platform designed to make
          healthcare services more accessible and efficient. Our system
          allows patients to consult doctors, manage appointments, and
          access medical support through a secure online environment.
        </p>
      </section>


      {/* FEATURES SECTION */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6 pb-16">

        {/* CARD 1 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition">
          <HeartPulse size={40} className="text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold">Smart Healthcare</h3>
          <p className="text-gray-600 mt-2">
            Our platform integrates modern technology to provide fast and
            reliable healthcare services for patients and doctors.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition">
          <Stethoscope size={40} className="text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold">Online Consultation</h3>
          <p className="text-gray-600 mt-2">
            Patients can easily consult doctors, receive guidance, and
            manage appointments without visiting the hospital physically.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition">
          <Users size={40} className="text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold">Patient Management</h3>
          <p className="text-gray-600 mt-2">
            Doctors can efficiently manage patient records, prescriptions,
            and communication through a centralized system.
          </p>
        </div>

      </section>


      {/* MISSION SECTION */}
      <section className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10 mb-16 text-center">

        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>

        <p className="text-gray-600">
          Our mission is to bridge the gap between patients and healthcare
          professionals by providing a secure, reliable, and user-friendly
          digital platform. We aim to improve healthcare accessibility,
          reduce waiting times, and support better patient care through
          technology.
        </p>

      </section>

    </div>
  );
};

export default About;