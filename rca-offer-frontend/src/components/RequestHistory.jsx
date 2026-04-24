import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Car, User, Receipt, ArrowLeft, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const RequestHistory = ({ onBack }) => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/requests');
                setRequests(response.data);
            } catch (error) {
                console.error("Eroare la preluarea datelor:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRequests();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-[#020617] min-h-screen">
                <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                <p className="text-slate-400 mt-4 font-bold tracking-widest text-xs uppercase">Se încarcă istoricul...</p>
            </div>
        );
    }

    return (
        <div className="p-4 sm:p-8 bg-[#020617] min-h-screen text-slate-200">
            <div className="max-w-6xl mx-auto">
                <button
                    onClick={onBack}
                    className="group mb-8 flex items-center text-slate-400 hover:text-white transition-colors font-bold text-sm"
                >
                    <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                    Înapoi la Calculator
                </button>

                <div className="mb-10">
                    <h1 className="text-4xl font-black text-white tracking-tight">Istoric Cereri</h1>
                    <p className="text-slate-500 mt-2">Arhiva completă a cotațiilor generate în sistem</p>
                    <div className="h-1 w-12 bg-blue-600 rounded-full mt-4 shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
                </div>

                <div className="grid gap-5">
                    {requests.length > 0 ? (
                        requests.map((req, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                key={req.id}
                                className="bg-slate-900/40 border border-white/5 backdrop-blur-xl rounded-[2rem] p-6 flex flex-col md:flex-row justify-between gap-6 hover:border-white/10 transition-all group"
                            >
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center text-blue-400 mb-3 bg-blue-400/10 w-fit px-3 py-1 rounded-lg">
                                        <User size={14} className="mr-2" />
                                        <span className="font-black uppercase text-[10px] tracking-widest">Client</span>
                                    </div>
                                    <p className="text-lg font-bold text-white leading-tight">
                                        {req.policyholder?.personable?.first_name} {req.policyholder?.personable?.last_name}
                                        {req.policyholder?.personable?.business_name}
                                    </p>
                                    <p className="text-slate-500 text-xs font-mono tracking-tighter">
                                        ID: {req.policyholder?.personable?.tax_id}
                                    </p>
                                </div>

                                <div className="flex-1 md:border-l md:border-r border-white/5 px-0 md:px-8 space-y-1">
                                    <div className="flex items-center text-emerald-400 mb-3 bg-emerald-400/10 w-fit px-3 py-1 rounded-lg">
                                        <Car size={14} className="mr-2" />
                                        <span className="font-black uppercase text-[10px] tracking-widest">Vehicul</span>
                                    </div>
                                    <p className="font-black text-white text-lg tracking-wider">{req.vehicle?.license_plate}</p>
                                    <p className="text-sm text-slate-400">{req.vehicle?.brand} {req.vehicle?.model}</p>
                                    <p className="text-[10px] text-slate-600 font-mono mt-1 truncate">VIN: {req.vehicle?.vin}</p>
                                </div>

                                <div className="flex-1 text-left md:text-right flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center md:justify-end text-purple-400 mb-3 bg-purple-400/10 w-fit md:ml-auto px-3 py-1 rounded-lg">
                                            <Receipt size={14} className="mr-2" />
                                            <span className="font-black uppercase text-[10px] tracking-widest">Ofertă</span>
                                        </div>
                                        {req.offers && req.offers.length > 0 ? (
                                            <div className="space-y-1">
                                                <p className="text-2xl font-black text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]">
                                                    {req.offers[0].price} <span className="text-xs">RON</span>
                                                </p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                                    {req.offers[0].insurer_name?.replace('_', ' ')}
                                                </p>
                                            </div>
                                        ) : (
                                            <p className="text-rose-500 font-black text-sm uppercase tracking-tighter">Fără ofertă activă</p>
                                        )}
                                    </div>

                                    <div className="flex items-center md:justify-end text-slate-600 mt-4">
                                        <Calendar size={12} className="mr-1" />
                                        <p className="text-[10px] font-medium italic">
                                            {new Date(req.created_at).toLocaleString('ro-RO', { dateStyle: 'medium', timeStyle: 'short' })}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-[2.5rem]">
                            <p className="text-slate-600 font-bold uppercase tracking-widest text-sm">Nu există cereri înregistrate</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );}

export default RequestHistory;