export default function Button({ children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={`relative px-6 py-2.5 font-semibold text-white 
        bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 
        rounded-full shadow-lg transition-all duration-300
        hover:scale-105 hover:shadow-xl 
        hover:from-purple-500 hover:via-indigo-500 hover:to-blue-500
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400
        overflow-hidden group ${className}`}
    >
      {/* ✨ Shimmer effect */}
      <span
        className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent 
        translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700 ease-in-out"
      />
      <span className="relative z-10">{children}</span>
    </button>
  );
}
