import React from 'react';
import { motion } from 'framer-motion';

const IdentityStep = ({ setIsJuridical, onNext }) => {
    return (
        <div className="text-center">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
            >
                <h2 className="text-4xl font-black text-white mb-3 tracking-tight">Bine ai venit!</h2>
                <p className="text-slate-400 text-lg">Alege tipul asiguratului pentru a începe calculul RCA</p>
                <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full mt-6 shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                <button
                    onClick={() => { setIsJuridical(false); onNext(); }}
                    className="group relative p-10 bg-slate-950/40 border border-white/5 rounded-[2.5rem] hover:bg-blue-600/5 hover:border-blue-500/50 transition-all duration-500 overflow-hidden"
                >

                    <div className="relative z-10 w-20 h-20 mx-auto mb-6 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-500">
                        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>

                    <h3 className="relative z-10 font-black text-2xl text-white tracking-tight">Persoană Fizică</h3>
                    <p className="relative z-10 text-slate-500 mt-3 group-hover:text-slate-300 transition-colors">Proprietar individual / Familie</p>

                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>

                <button
                    onClick={() => { setIsJuridical(true); onNext(); }}
                    className="group relative p-10 bg-slate-950/40 border border-white/5 rounded-[2.5rem] hover:bg-indigo-600/5 hover:border-indigo-500/50 transition-all duration-500 overflow-hidden"
                >

                    <div className="relative z-10 w-20 h-20 mx-auto mb-6 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/20 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all duration-500">
                        <svg className="w-10 h-10 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                    </div>

                    <h3 className="relative z-10 font-black text-2xl text-white tracking-tight">Persoană Juridică</h3>
                    <p className="relative z-10 text-slate-500 mt-3 group-hover:text-slate-300 transition-colors">Mașini de firmă / Flote comerciale</p>

                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
            </div>
        </div>
    );
};

export default IdentityStep;