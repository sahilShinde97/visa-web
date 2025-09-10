import { useState } from 'react';
import Stepper from '../components/Stepper';

export default function VisaForm() {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="max-w-3xl mx-auto p-4 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Visa Application</h1>
      <Stepper step={step} />
      
      {step === 1 && <div>Personal Info Form</div>}
      {step === 2 && <div>Passport Info Form</div>}
      {step === 3 && <div>Travel Info Form</div>}
      {step === 4 && <div>Document Upload Form</div>}
      {step === 5 && <div>Review & Submit</div>}

      <div className="flex justify-between mt-6">
        {step > 1 && (
          <button onClick={prevStep} className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 transition">
            Back
          </button>
        )}
        {step < 5 && (
          <button onClick={nextStep} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            Next
          </button>
        )}
      </div>
    </div>
  );
}
