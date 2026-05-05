import { useState } from "react";
import Navbar from "./navbar";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-100">

      <Navbar />

      <div className="flex items-center justify-center p-6">

        <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl p-10 border border-gray-200">

          {/* Heading */}
          <h1 className="text-5xl font-bold text-gray-800 text-center mb-4">
            Contact Us
          </h1>

          <p className="text-gray-500 text-center mb-10">
            Have questions or feedback? Send us a message and we’ll respond soon.
          </p>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto">

            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full p-4 border border-gray-300 rounded-xl
              focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full p-4 border border-gray-300 rounded-xl
              focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
              required
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full p-4 border border-gray-300 rounded-xl
              focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none resize-none"
              required
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r
              from-red-600 to-red-500 hover:from-red-500 hover:to-red-400
              text-white font-semibold shadow-md transition"
            >
              {isSubmitted ? "Message Sent ✓" : "Send Message"}
            </button>

          </form>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-6 mt-10 text-center">

            <div className="p-5 bg-gray-50 rounded-xl shadow-sm">
              <div className="text-2xl mb-2">📧</div>
              <p className="text-gray-700 text-sm">hello@company.com</p>
            </div>

            <div className="p-5 bg-gray-50 rounded-xl shadow-sm">
              <div className="text-2xl mb-2">📱</div>
              <p className="text-gray-700 text-sm">+1 (555) 123-4567</p>
            </div>

            <div className="p-5 bg-gray-50 rounded-xl shadow-sm">
              <div className="text-2xl mb-2">📍</div>
              <p className="text-gray-700 text-sm">San Francisco, CA</p>
            </div>

          </div>

          {/* Footer */}
          <p className="text-center text-gray-400 text-sm mt-10">
            We usually reply within 24 hours
          </p>

        </div>
      </div>
    </div>
  );
}