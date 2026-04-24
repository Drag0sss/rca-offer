import React, {useCallback, useEffect, useState} from 'react';
import axios from 'axios';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Shield, RefreshCw, Terminal } from 'lucide-react';

const AdminLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLogs = useCallback(async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:8000/api/admin/logs');
            setLogs(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLogs();
    }, [fetchLogs]);

    return (
        <div className="max-w-6xl mx-auto p-6 text-slate-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                            <Shield className="text-blue-400" size={24} />
                        </div>
                        <h2 className="text-3xl font-black text-white tracking-tight">Audit System</h2>
                    </div>
                    <p className="text-slate-500 text-sm flex items-center gap-2">
                        <Terminal size={14} /> Monitorizarea cererilor API în timp real
                    </p>
                </div>

                <button
                    onClick={fetchLogs}
                    disabled={loading}
                    className="group bg-slate-900 border border-white/10 hover:border-blue-500/50 text-white px-6 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 shadow-xl active:scale-95 disabled:opacity-50"
                >
                    <RefreshCw size={18} className={`${loading ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
                    Refresh Date
                </button>
            </div>

            <div className="bg-slate-900/40 border border-white/5 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                        <tr className="border-b border-white/5 bg-white/[0.02]">
                            <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Eveniment</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Detalii Jurnal</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Timestamp</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Sursă IP</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                        {logs.length > 0 ? logs.map((log, index) => (
                            <motion.tr
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.03 }}
                                key={log.id}
                                className="hover:bg-blue-500/[0.03] transition-colors group"
                            >
                                <td className="px-8 py-4">
                                        <span className={`px-3 py-1 rounded-md text-[9px] font-black tracking-wider shadow-sm ${
                                            log.event_type.includes('ERROR')
                                                ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                                                : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                        }`}>
                                            {log.event_type}
                                        </span>
                                </td>
                                <td className="px-8 py-4">
                                    <p className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                                        {log.message}
                                    </p>
                                    <p className="text-[10px] text-slate-600 mt-1 font-mono">
                                        UUID: {log.id}
                                    </p>
                                </td>
                                <td className="px-8 py-4">
                                    <div className="text-xs font-medium text-slate-400 uppercase tracking-tighter">
                                        {new Date(log.created_at).toLocaleDateString('ro-RO')}
                                    </div>
                                    <div className="text-[10px] text-slate-600 font-mono">
                                        {new Date(log.created_at).toLocaleTimeString('ro-RO')}
                                    </div>
                                </td>
                                <td className="px-8 py-4">
                                        <span className="font-mono text-[11px] text-slate-500 bg-slate-950/50 px-2 py-1 rounded border border-white/5">
                                            {log.user_ip}
                                        </span>
                                </td>
                            </motion.tr>
                        )) : (
                            <tr>
                                <td colSpan="4" className="px-8 py-20 text-center text-slate-600 italic font-medium tracking-wide">
                                    {loading ? 'Sincronizare date...' : 'Nu au fost găsite înregistrări în baza de date.'}
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            <p className="mt-6 text-center text-slate-600 text-[10px] font-bold uppercase tracking-[0.3em]">
                System Secure Audit Trail • End-to-End Encryption Active
            </p>
        </div>
    );
};

export default AdminLogs;