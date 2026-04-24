import React from 'react';
import {motion} from "framer-motion";

const ResultsStep = ({ result, loading, onPrev, onBuy }) => {
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="relative w-20 h-20">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-500/20 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-t-blue-500 rounded-full animate-spin"></div>
                </div>
                <h2 className="text-xl font-bold text-white mt-6">Căutăm cele mai bune oferte</h2>
                <p className="text-slate-400 text-sm">Interogăm asigurătorii în timp real...</p>
            </div>
        );
    }

    const validOffers = result?.offers?.filter(offer => offer.success) || [];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-black text-white">Oferte Disponibile</h2>
                    <p className="text-slate-400 text-sm">Am găsit {validOffers.length} variante pentru tine</p>
                </div>
                <button onClick={onPrev} className="text-blue-400 hover:text-blue-300 text-xs font-bold transition-colors">
                    MODIFICĂ DATELE
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {validOffers.map((item, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        key={index}
                        className="group relative bg-slate-900/50 border border-white/10 hover:border-blue-500/50 p-6 rounded-3xl transition-all backdrop-blur-xl"
                    >
                        <div className="flex flex-wrap justify-between items-center gap-6">
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-blue-400 font-black border border-white/5 group-hover:bg-blue-500/10 transition-colors">
                                    {item.insurer.substring(0, 3).toUpperCase()}
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg uppercase tracking-tight">
                                        {item.insurer.replace('_', ' ')}
                                    </h4>
                                    <div className="flex gap-2 mt-1">
                                        <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded-md font-bold uppercase">
                                            {item.details?.bonusMalusClass || 'B0'}
                                        </span>
                                        <span className="text-slate-500 text-[10px] font-medium uppercase tracking-tighter self-center">
                                            Poliță 12 Luni
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-8">
                                <div className="text-right">
                                    <p className="text-[10px] text-slate-500 uppercase font-black">Preț Total</p>
                                    <p className="text-3xl font-black text-white">{item.price} <span className="text-sm text-blue-500">RON</span></p>
                                </div>
                                <button
                                    onClick={() => onBuy(item)}
                                    className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black shadow-lg shadow-blue-900/20 transition-all hover:scale-105 active:scale-95"
                                >
                                    ALEGE
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ResultsStep;