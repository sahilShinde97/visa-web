export default function PaymentPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-4">Payment</h1>
      <p className="mb-6 text-center max-w-lg">
        Your visa application is ready for payment. Click below to pay securely.
      </p>
      <button className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
        Pay Now
      </button>
    </div>
  );
}
