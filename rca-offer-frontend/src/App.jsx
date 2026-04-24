import React, { useState } from 'react';
import RcaWizard from './components/RcaWizard/RcaWizard';
import RequestHistory from './components/RequestHistory';
import AdminLogs from './components/AdminLogs';
import { Calculator, History, ShieldCheck } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import {motion} from "framer-motion";

function App() {
    const [view, setView] = useState('form');
    const [hoveredId, setHoveredId] = useState(null);

    const handleAdminAccess = () => {
        const pin = prompt("Introdu codul de administrator:");
        if (pin === "1234") {
            setView('logs');
        } else {
            alert("Acces respins!");
        }
    };

    const navItems = [
        { id: 'form', label: 'Calculator Wizard', icon: <Calculator size={18} />, action: () => setView('form') },
        { id: 'history', label: 'Istoric Cereri', icon: <History size={18} />, action: () => setView('history') },
        { id: 'logs', label: 'Loguri Audit', icon: <ShieldCheck size={18} />, action: handleAdminAccess }
    ];

    return (
        <div className="bg-[#020617] min-h-screen font-sans selection:bg-blue-500/30 text-slate-200">
            <nav className="sticky top-0 z-[100] bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 p-4 mb-6">
                <div className="max-w-4xl mx-auto flex justify-center items-center gap-3 md:gap-8">
                    {navItems.map((item) => (
                        <motion.button
                            key={item.id}
                            onClick={item.action}
                            onMouseEnter={() => setHoveredId(item.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            animate={{
                                scale: hoveredId === item.id ? 1.05 : hoveredId ? 0.95 : 1,
                                opacity: hoveredId === item.id ? 1 : hoveredId ? 0.6 : 1,
                                filter: hoveredId && hoveredId !== item.id ? "blur(1px)" : "blur(0px)"
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl font-bold text-sm transition-colors ${
                                view === item.id
                                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_20px_rgba(37,99,235,0.1)]'
                                    : 'text-slate-500 border border-transparent'
                            }`}
                        >
                            {item.icon}
                            <span className="hidden md:inline tracking-tight">{item.label}</span>
                        </motion.button>
                    ))}
                </div>
            </nav>

            <main className="container mx-auto">
                {view === 'form' && <RcaWizard />}
                {view === 'history' && <div className="max-w-5xl mx-auto p-4"><RequestHistory onBack={() => setView('form')} /></div>}
                {view === 'logs' && <div className="max-w-6xl mx-auto p-4"><AdminLogs /></div>}
            </main>
        </div>
    );
}

export default App;