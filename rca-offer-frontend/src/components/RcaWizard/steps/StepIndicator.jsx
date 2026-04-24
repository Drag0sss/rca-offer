import React from 'react';

const StepIndicator = ({ currentStep }) => {
    const steps = ['Identitate', 'Proprietar', 'Vehicul', 'Oferte'];

    return (
        <div className="px-12 pt-10 pb-4">
            <div className="flex justify-between mb-4">
                {steps.map((label, index) => (
                    <div key={index} className="flex flex-col items-center relative z-10">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 border-2 ${
                            index <= currentStep
                                ? 'bg-blue-600 border-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.6)]'
                                : 'bg-slate-900 border-slate-700'
                        }`}>
                            {index < currentStep ? (
                                <span className="text-white text-xs">✓</span>
                            ) : (
                                <span className={`text-[10px] font-bold ${index === currentStep ? 'text-white' : 'text-slate-600'}`}>
                                    {index + 1}
                                </span>
                            )}
                        </div>

                        <span className={`text-[10px] uppercase tracking-widest font-black mt-3 transition-colors duration-500 ${
                            index <= currentStep ? 'text-blue-400' : 'text-slate-600'
                        }`}>
                            {label}
                        </span>
                    </div>
                ))}
            </div>

            <div className="relative h-[2px] w-full bg-slate-800 -mt-[3.25rem] z-0">
                <div
                    className="absolute h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-700 ease-in-out"
                    style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                />
            </div>
        </div>
    );
};

export default StepIndicator;