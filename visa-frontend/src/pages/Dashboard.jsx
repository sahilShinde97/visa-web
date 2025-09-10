import { FaGlobeAmericas } from "react-icons/fa";
import { MdPendingActions, MdDone, MdOutlineDrafts } from "react-icons/md";

export default function Dashboard() {
  const applications = [
    { id: 1, country: "USA", status: "Submitted" },
    { id: 2, country: "UK", status: "Approved" },
    { id: 3, country: "Canada", status: "Draft" },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700 border-green-300";
      case "Submitted":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "Draft":
        return "bg-gray-200 text-gray-600 border-gray-300";
      default:
        return "bg-gray-100 text-gray-600 border-gray-300";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved":
        return <MdDone className="text-green-600" size={20} />;
      case "Submitted":
        return <MdPendingActions className="text-blue-600" size={20} />;
      case "Draft":
        return <MdOutlineDrafts className="text-gray-600" size={20} />;
      default:
        return <FaGlobeAmericas size={20} />;
    }
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 text-center">
        ✈️ My Visa Applications
      </h1>

      <div className="space-y-6 max-w-3xl mx-auto">
        {applications.map((app) => (
          <div
            key={app.id}
            className="bg-white/70 backdrop-blur-md border border-white/30 p-6 rounded-2xl shadow-lg flex justify-between items-center hover:shadow-2xl hover:-translate-y-1 transform transition"
          >
            {/* Left side: Country */}
            <div className="flex items-center gap-3">
              <FaGlobeAmericas className="text-indigo-500" size={24} />
              <span className="text-lg font-semibold text-gray-800">
                {app.country}
              </span>
            </div>

            {/* Right side: Status */}
            <div
              className={`flex items-center gap-2 px-4 py-1 rounded-full border font-medium ${getStatusStyle(
                app.status
              )}`}
            >
              {getStatusIcon(app.status)}
              {app.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
