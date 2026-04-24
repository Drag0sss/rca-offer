import React from 'react';

const VehicleStep = ({ formData, handleChange, onNext, onPrev }) => {

    const inputClass = "w-full bg-slate-950/50 border border-white/10 p-3.5 rounded-2xl focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all text-white placeholder:text-slate-700 font-medium";
    const labelClass = "text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-1 block";
    const selectClass = "w-full bg-slate-950/50 border border-white/10 p-3.5 rounded-2xl focus:border-blue-500/50 outline-none transition-all text-white cursor-pointer appearance-none";

    const [isOpen, setIsOpen] = React.useState(false);

    const insurers = [
        { id: 'all', name: 'TOȚI ASIGURĂTORII (Comparator Complet)' },
        { id: 'asirom', name: 'Asirom VIG' },
        { id: 'grawe', name: 'Grawe Romania' },
        { id: 'allianz', name: 'Allianz Tiriac' },
        { id: 'omniasig', name: 'Omniasig VIG' },
        { id: 'groupama', name: 'Groupama' },
        { id: 'axeria', name: 'Axeria' },
        { id: 'generali', name: 'Generali' }
    ];
    insurers.find(i => i.id === formData.selectedInsurer)?.name;
    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h2 className="text-3xl font-black text-white mb-2">Date Vehicul</h2>
                <p className="text-slate-400 text-sm">
                    Introdu detaliile tehnice conform Cărții de Identitate (CIV).
                </p>
                <div className="h-1 w-12 bg-blue-600 rounded-full mt-4 shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
            </div>

            <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className={labelClass}>Serie Șasiu (VIN)</label>
                        <input name="vin" value={formData.vin} onChange={handleChange} placeholder="TMBBE..." className={`${inputClass} border-blue-500/20 bg-blue-500/5 font-mono text-blue-400`} />
                    </div>
                    <div className="space-y-1">
                        <label className={labelClass}>Nr. Înmatriculare</label>
                        <input name="licensePlate" value={formData.licensePlate} onChange={handleChange} placeholder="B 123 ABC" className={`${inputClass} uppercase font-bold tracking-widest`} />
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                        <label className={labelClass}>Marcă</label>
                        <input name="brand" value={formData.brand} onChange={handleChange} placeholder="Skoda" className={inputClass} />
                    </div>
                    <div className="space-y-1">
                        <label className={labelClass}>Model</label>
                        <input name="model" value={formData.model} onChange={handleChange} placeholder="Octavia" className={inputClass} />
                    </div>
                    <div className="space-y-1">
                        <label className={labelClass}>An Fabr.</label>
                        <input name="yearOfConstruction" value={formData.yearOfConstruction} onChange={handleChange} placeholder="2020" className={inputClass} />
                    </div>
                    <div className="space-y-1">
                        <label className={labelClass}>Cap. Cil. (cm3)</label>
                        <input name="engineDisplacement" value={formData.engineDisplacement} onChange={handleChange} placeholder="1968" className={inputClass} />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className={labelClass}>Serie CIV (Carte Identitate)</label>
                        <input name="civNumber" value={formData.civNumber} onChange={handleChange} placeholder="ex: V888888" className={`${inputClass} font-mono`} />
                    </div>
                    <div className="space-y-1">
                        <label className={labelClass}>Kilometraj Actual</label>
                        <input name="mileage" value={formData.mileage} onChange={handleChange} placeholder="55000" className={inputClass} />
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                        <label className={labelClass}>Combustibil</label>
                        <div className="relative">
                            <select name="fuelType" value={formData.fuelType} onChange={handleChange} className={selectClass}>
                                <option value="diesel">Diesel</option>
                                <option value="benzin">Benzină</option>
                                <option value="electric">Electric</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-xs">▼</div>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className={labelClass}>Masă Maximă (kg)</label>
                        <input name="totalWeight" value={formData.totalWeight} onChange={handleChange} className={inputClass} />
                    </div>
                    <div className="space-y-1">
                        <label className={labelClass}>Nr. Locuri</label>
                        <input name="seats" value={formData.seats} onChange={handleChange} className={inputClass} />
                    </div>
                </div>

                <div className="pt-6 border-t border-white/5 relative">
                    <label className={labelClass}>Configurație Calcul</label>

                    <div
                        onClick={() => setIsOpen(!isOpen)}
                        className={`w-full bg-slate-950/50 border ${isOpen ? 'border-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.1)]' : 'border-white/10'} p-4 rounded-2xl flex justify-between items-center cursor-pointer transition-all duration-300`}
                    >
        <span className={`font-bold text-sm ${formData.selectedInsurer === 'all' ? 'text-blue-400' : 'text-white'}`}>
            {insurers.find(i => i.id === formData.selectedInsurer)?.name}
        </span>

                        <svg
                            className={`w-4 h-4 text-blue-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>

                    {isOpen && (
                        <>
                            <div className="fixed inset-0 z-[60]" onClick={() => setIsOpen(false)}></div>

                            <div className="absolute left-0 right-0 mt-3 bg-[#0a0f1d] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[70] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                <div className="max-h-64 overflow-y-auto custom-scrollbar">
                                    {insurers.map((ins) => (
                                        <div
                                            key={ins.id}
                                            onClick={() => {
                                                handleChange({ target: { name: 'selectedInsurer', value: ins.id } });
                                                setIsOpen(false);
                                            }}
                                            className={`px-6 py-4 text-sm font-bold cursor-pointer transition-all ${
                                                formData.selectedInsurer === ins.id
                                                    ? 'bg-blue-600 text-white'
                                                    : 'text-slate-400 hover:bg-blue-500/10 hover:text-white'
                                            }`}
                                        >
                                            {ins.name}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="flex justify-between items-center mt-12 pt-6 border-t border-white/5">
                <button onClick={onPrev} className="text-slate-500 font-bold hover:text-white transition-colors flex items-center gap-2">
                    <span>←</span> Înapoi
                </button>
                <button
                    onClick={onNext}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-12 py-4 rounded-2xl font-black shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all hover:scale-[1.03] active:scale-95 flex items-center gap-2"
                >
                    CALCULEAZĂ OFERTE
                </button>
            </div>
        </div>
    );
};

export default VehicleStep;