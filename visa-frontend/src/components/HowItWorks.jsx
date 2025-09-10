// src/components/HowItWorks.jsx
import { FaGlobeAmericas, FaWpforms, FaCreditCard } from "react-icons/fa";

const steps = [
  {
    title: "Choose Country",
    description: "Select the country you want to visit and start your application.",
    icon: <FaGlobeAmericas size={40} />,
  },
  {
    title: "Fill Application",
    description: "Complete the multi-step visa application form online.",
    icon: <FaWpforms size={40} />,
  },
  {
    title: "Submit & Pay",
    description: "Submit your application and pay securely through our platform.",
    icon: <FaCreditCard size={40} />,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100 py-20 relative">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-12 text-gray-800">
          How It <span className="text-blue-600">Works</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-white rounded-2xl shadow-md p-8 flex flex-col items-center text-center transition transform hover:scale-105 hover:shadow-2xl"
            >
              {/* Step Number Badge */}
              <div className="absolute -top-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white w-12 h-12 flex items-center justify-center rounded-full font-bold shadow-lg">
                {idx + 1}
              </div>

              {/* Icon */}
              <div className="text-blue-600 mb-4">{step.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>

              {/* Description */}
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Blob */}
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}
