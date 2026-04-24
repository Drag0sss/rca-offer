import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import IdentityStep from './steps/IdentityStep';
import OwnerStep from './steps/OwnerStep';
import VehicleStep from './steps/VehicleStep';
import ResultsStep from './steps/ResultsStep';
import StepIndicator from './steps/StepIndicator';
import { FileCheck } from 'lucide-react';
import { ShieldCheck } from 'lucide-react';
const RcaWizard = () => {
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [isJuridical, setIsJuridical] = useState(false);
    const [result, setResult] = useState(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [tempItem, setTempItem] = useState(null);

    const openConfirmModal = (item) => {
        setTempItem(item);
        setShowConfirmModal(true);
    };

    const handleFinalize = async () => {
        setShowConfirmModal(false);
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8000/api/checkout', {
                offer_id: tempItem.id,
                pdf_url: tempItem.details?.pid
            });

            if (response.data.success) {
                setSelectedOffer(tempItem);
                setIsSuccess(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        } catch (error) {
            console.error("Eroare:", error);
        } finally {
            setLoading(false);
        }
    };

    const [formData, setFormData] = useState({
        email: 'test@email.ro',
        mobileNumber: '0722123456',
        selectedInsurer: 'all',
        county: 'CJ', city: 'Cluj-Napoca', street: 'Calea Turzii', houseNumber: '10',
        firstName: 'VASILE', lastName: 'IONESCU', taxId: '1900101010011',
        idNumber: 'RR123456', birthdate: '1990-01-01', gender: 'm',
        businessName: '', cui: '', registryNumber: '',
        vin: 'TMBBE71Z092000001', licensePlate: 'CJ10ABC', brand: 'SKODA', model: 'OCTAVIA',
        yearOfConstruction: '2020', mileage: '55000', civNumber: 'V888888',
        engineDisplacement: '1968', fuelType: 'diesel', enginePower: '110',
        totalWeight: '1950', seats: '5', usageType: 'personal',
        registrationType: 'registered', occupation: 'SALARIAT', drivingLicenseYear: '2010'
    });

    const slideVariants = {
        initial: { opacity: 0, x: 50 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -50 }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => setStep((s) => s + 1);
    const prevStep = () => setStep((s) => s - 1);

    const handleGetOffers = async () => {
        setLoading(true);
        setStep(3);

        const cleanTaxId = isJuridical ? formData.cui.replace(/\D/g, '') : formData.taxId.replace(/\D/g, '');
        const address = {
            country: "RO",
            county: formData.county.toUpperCase() === 'CJ' ? 'CJ' : 'B',
            city: formData.county.toUpperCase() === 'CJ' ? 'Cluj-Napoca' : 'Bucuresti',
            street: formData.street || "Soseaua Test",
            houseNumber: formData.houseNumber || "1",
            cityCode: formData.county.toUpperCase() === 'CJ' ? 54984 : 179132,
            postcode: formData.county.toUpperCase() === 'CJ' ? "400356" : "010001"
        };
        const identity = isJuridical ? {
            businessName: formData.businessName.toUpperCase(),
            taxId: cleanTaxId,
            companyRegistryNumber: formData.registryNumber,
            caenCode: "6201",
            isForeignPerson: false
        } : {
            firstName: formData.firstName.toUpperCase(),
            lastName: formData.lastName.toUpperCase(),
            taxId: cleanTaxId,
            birthdate: formData.birthdate || "1990-01-01",
            gender: formData.gender || "m",
            isForeignPerson: false,
            identification: { idType: "CI", idNumber: formData.idNumber }
        };
        const payload = {
            is_juridical: isJuridical,
            provider: { organization: { businessName: formData.selectedInsurer } },
            product: {
                motor: {
                    startDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
                    termTime: 12, installmentCount: 1, generatePaymentLink: false
                },
                policyholder: { ...identity, email: formData.email, mobileNumber: formData.mobileNumber, address: address, nationality: "RO", citizenship: "RO" },
                vehicle: {
                    owner: { ...identity, address: address },
                    vin: formData.vin, licensePlate: formData.licensePlate.toUpperCase(),
                    brand: isJuridical ? "SKODA" : (formData.brand || "SKODA"),
                    model: isJuridical ? "OCTAVIA" : (formData.model || "OCTAVIA"),
                    yearOfConstruction: parseInt(formData.yearOfConstruction) || 2020,
                    currentMileage: parseInt(formData.mileage) || 50000,
                    firstRegistration: (parseInt(formData.yearOfConstruction) || 2020) + "-01-01",
                    engineDisplacement: parseInt(formData.engineDisplacement) || 1968,
                    vehicleType: "M1", fuelType: formData.fuelType, enginePower: parseInt(formData.enginePower),
                    totalWeight: parseInt(formData.totalWeight), seats: parseInt(formData.seats),
                    usageType: formData.usageType, registrationType: formData.registrationType,
                    identification: { idNumber: formData.civNumber || "V123456" }
                }
            },
            additionalData: {
                product: {
                    motor: {
                        hasCasco: false, isAcquiredFromRomanianDealer: true,
                        coordinatorId: 76241, protocolId: 222, extraCoverage: false,
                        usageType: "personal", isLeased: false
                    }
                }
            }
        };

        try {
            const response = await axios.post('http://localhost:8000/api/offer', payload);
            setResult(response.data);
        } catch (error) {
            console.error("Eroare API:", error);
            setResult({ success: false, offers: [] });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 py-12 px-4 selection:bg-blue-500/30">
            <div className="max-w-4xl mx-auto">
                {isSuccess ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-slate-900/40 border border-blue-500/20 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-500/10"
                    >
                        <div className="p-12 text-center">
                            <motion.div
                                initial={{ rotate: -10, scale: 0.5 }}
                                animate={{ rotate: 0, scale: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                className="w-24 h-24 bg-blue-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-blue-500/20 shadow-[0_0_30px_rgba(37,99,235,0.1)]"
                            >
                                <FileCheck size={48} className="text-blue-500" strokeWidth={1.5} />
                            </motion.div>
                            <h1 className="text-4xl font-black text-white tracking-tight">Ofertă Finalizată!</h1>
                            <p className="mt-4 text-slate-400 max-w-md mx-auto">
                                Documentele pentru polița <span className="text-white font-bold">{selectedOffer?.insurer?.replace('_', ' ')}</span> au fost emise cu succes și pot fi descărcate.
                            </p>
                            <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">
                                <a
                                    href={selectedOffer?.details?.pid}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2"
                                >
                                    DESCARCĂ PDF
                                </a>
                                <button
                                    onClick={() => {setIsSuccess(false); setStep(0); setResult(null);}}
                                    className="bg-slate-800 text-slate-300 px-8 py-4 rounded-2xl font-black hover:bg-slate-700 transition-colors"
                                >
                                    CALCUL NOU
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <div className="bg-slate-900/40 border border-white/5 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl transition-all duration-500">
                        <StepIndicator currentStep={step} />

                        <div className="p-8 md:p-12">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    variants={slideVariants}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    transition={{ duration: 0.4, ease: "easeInOut" }}
                                >
                                    {step === 0 && <IdentityStep setIsJuridical={setIsJuridical} onNext={nextStep} />}
                                    {step === 1 && <OwnerStep formData={formData} handleChange={handleChange} isJuridical={isJuridical} onNext={nextStep} onPrev={prevStep} />}
                                    {step === 2 && <VehicleStep formData={formData} handleChange={handleChange} onNext={handleGetOffers} onPrev={prevStep} />}
                                    {step === 3 && (
                                        <ResultsStep
                                            result={result}
                                            loading={loading}
                                            onPrev={prevStep}
                                            onBuy={openConfirmModal}
                                        />
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {showConfirmModal && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowConfirmModal(false)}
                            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
                        />

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative bg-slate-900 border border-white/10 p-10 rounded-[2.5rem] max-w-sm w-full shadow-2xl text-center"
                        >
                            <motion.div
                                initial={{ scale: 0.5, rotate: -15, opacity: 0 }}
                                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                                className="w-24 h-24 bg-blue-500/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border-2 border-blue-500/20 shadow-[0_0_30px_rgba(37,99,235,0.15)]"
                            >
                                <ShieldCheck size={56} className="text-blue-500" strokeWidth={1.5} />
                            </motion.div>

                            <h3 className="text-2xl font-black text-white mb-3">Finalizare Cerere</h3>
                            <p className="text-slate-400 text-sm mb-10 leading-relaxed">
                                Ești pe cale să generezi documentele pentru oferta <span className="text-blue-400 font-bold">{tempItem?.insurer?.replace('_', ' ')}</span>. Confirmă acțiunea pentru a continua.
                            </p>

                            <div className="space-y-3">
                                <button
                                    onClick={handleFinalize}
                                    className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl font-black transition-all shadow-lg shadow-blue-900/40 active:scale-95"
                                >
                                    CONFIRMĂ ȘI GENEREAZĂ
                                </button>
                                <button
                                    onClick={() => setShowConfirmModal(false)}
                                    className="w-full bg-transparent text-slate-500 py-2 text-sm font-bold hover:text-slate-300 transition-colors"
                                >
                                    ÎNAPOI LA LISTĂ
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );};

export default RcaWizard;