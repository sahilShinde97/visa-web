export default function Stepper({ step }) {
  const steps = ["Personal Info", "Passport", "Travel", "Documents", "Review"];

  return (
    <div className="flex justify-between items-center relative mb-12">
      {/* Progress Line */}
      <div className="absolute top-5 left-0 w-full h-1 bg-gray-300 rounded">
        <div
          className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded transition-all duration-700 ease-in-out"
          style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
        ></div>
      </div>

      {steps.map((label, index) => {
        const isCompleted = step > index + 1;
        const isActive = step === index + 1;

        return (
          <div key={index} className="flex-1 text-center relative z-10 group">
            {/* Diamond-shaped Step */}
            <div
              className={`w-12 h-12 mx-auto transform rotate-45 flex items-center justify-center 
                font-bold transition-all duration-500 
                ${isCompleted ? "bg-green-500 text-white" : isActive ? "bg-blue-600 text-white shadow-lg shadow-blue-400 animate-bounce" : "bg-gray-300 text-gray-700"}
              `}
            >
              <span className="transform -rotate-45">
                {isCompleted ? "✓" : index + 1}
              </span>
            </div>

            {/* Label under step */}
            <p
              className={`mt-3 text-sm font-medium transition-colors duration-300 
                ${isActive ? "text-blue-600" : "text-gray-600"}
              `}
            >
              {label}
            </p>

            {/* Tooltip on hover */}
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs py-1 px-2 rounded shadow">
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
