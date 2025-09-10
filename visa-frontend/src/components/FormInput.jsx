// src/components/FormInput.jsx
export default function FormInput({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <div className="mb-5 w-full">
      {label && (
        <label className="block mb-2 text-sm font-semibold text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 rounded-lg border border-gray-300 shadow-sm 
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                   transition duration-300 placeholder-gray-400 text-gray-800"
      />
    </div>
  );
}
