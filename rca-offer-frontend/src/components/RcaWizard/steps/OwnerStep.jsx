import React from 'react';

const OwnerStep = ({ formData, handleChange, isJuridical, onNext, onPrev }) => {
    const inputClass = "w-full bg-slate-950/50 border border-white/10 p-3.5 rounded-2xl focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all text-white placeholder:text-slate-700 font-medium";
    const labelClass = "text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-1 block";

    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h2 className="text-3xl font-black text-white mb-2">
                    Date {isJuridical ? 'Firmă' : 'Proprietar'}
                </h2>
                <p className="text-slate-400 text-sm">
                    {isJuridical
                        ? 'Introdu datele companiei conform certificatului CUI.'
                        : 'Introdu datele persoanei conform cărții de identitate.'}
                </p>
                <div className="h-1 w-12 bg-blue-600 rounded-full mt-4 shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
            </div>

            <div className="space-y-5">
                {isJuridical ? (
                    <>
                        <div className="space-y-1">
                            <label className={labelClass}>Denumire Firmă</label>
                            <input name="businessName" value={formData.businessName} onChange={handleChange} placeholder="ex: LIFE IS HARD SA" className={inputClass} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className={labelClass}>CUI / CIF</label>
                                <input name="cui" value={formData.cui} onChange={handleChange} placeholder="ex: 16336490" className={inputClass} />
                            </div>
                            <div className="space-y-1">
                                <label className={labelClass}>Nr. Reg. Comerț</label>
                                <input name="registryNumber" value={formData.registryNumber} onChange={handleChange} placeholder="ex: J12/1403/2004" className={inputClass} />
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className={labelClass}>Nume</label>
                                <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="IONESCU" className={inputClass} />
                            </div>
                            <div className="space-y-1">
                                <label className={labelClass}>Prenume</label>
                                <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="VASILE" className={inputClass} />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className={labelClass}>CNP Proprietar</label>
                            <input name="taxId" value={formData.taxId} onChange={handleChange} placeholder="1900101010011" className={`${inputClass} font-mono tracking-wider`} />
                        </div>
                    </>
                )}

                <div className="pt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className={labelClass}>Email Contact</label>
                        <input name="email" value={formData.email} onChange={handleChange} placeholder="contact@email.ro" className={inputClass} />
                    </div>
                    <div className="space-y-1">
                        <label className={labelClass}>Telefon Mobil</label>
                        <input name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} placeholder="0722..." className={inputClass} />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                        <label className={labelClass}>Județ</label>
                        <input name="county" value={formData.county} onChange={handleChange} placeholder="ex: CJ" className={inputClass} />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                        <label className={labelClass}>Oraș / Localitate</label>
                        <input name="city" value={formData.city} onChange={handleChange} placeholder="ex: Cluj-Napoca" className={inputClass} />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className={labelClass}>Adresă (Stradă, Nr, Bloc)</label>
                    <input name="street" value={formData.street} onChange={handleChange} placeholder="Calea Turzii nr. 10" className={inputClass} />
                </div>
            </div>

            <div className="flex justify-between items-center mt-12 pt-6 border-t border-white/5">
                <button onClick={onPrev} className="text-slate-500 font-bold hover:text-white transition-colors flex items-center gap-2">
                    <span>←</span> Înapoi
                </button>
                <button
                    onClick={onNext}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-blue-900/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-2"
                >
                    Vehicul <span>→</span>
                </button>
            </div>
        </div>
    );
};

export default OwnerStep;