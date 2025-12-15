import React, { useState, useRef } from 'react';
import { User, MapPin, Car, Wrench, Send, Loader2, Phone, CheckCircle } from 'lucide-react';

// Sample Philippine Data (In a real app, this would be a full JSON or API fetch)
const PHILIPPINES_DATA: Record<string, { cities: Record<string, string[]> }> = {
    "Metro Manila": {
        cities: {
            "Manila": ["Binondo", "Ermita", "Intramuros", "Malate", "Paco", "Pandacan", "Port Area", "Quiapo", "Sampaloc", "San Andres", "San Miguel", "San Nicolas", "Santa Ana", "Santa Cruz", "Santa Mesa", "Tondo"],
            "Quezon City": ["Bagumbayan", "Bahay Toro", "Batasan Hills", "Commonwealth", "Diliman", "Fairview", "Holy Spirit", "Loyola Heights", "New Manila", "Novaliches", "Pasong Tamo", "Tandang Sora"],
            "Makati": ["Bel-Air", "Dasmarinas", "Forbes Park", "Magallanes", "Poblacion", "San Lorenzo", "Urdaneta"],
            "Taguig": ["Bagong Tanyag", "Bambang", "Fort Bonifacio", "Hagonoy", "Lower Bicutan", "Upper Bicutan", "Ususan"],
        }
    },
    "Cebu": {
        cities: {
            "Cebu City": ["Adlaon", "Apas", "Banilad", "Busay", "Camputhaw", "Capitol Site", "Guadalupe", "Lahug", "Mabolo", "Talamban"],
            "Mandaue City": ["Alang-alang", "Bakilid", "Banilad", "Cabancalan", "Canduman", "Casuntingan", "Centro"],
            "Lapu-Lapu City": ["Agus", "Babag", "Bankal", "Basak", "Buaya", "Calawisan", "Canjulao"]
        }
    },
    "Davao del Sur": {
        cities: {
            "Davao City": ["Bago Aplaya", "Bago Gallera", "Buhangin", "Bunawan", "Cabantian", "Calinan", "Catalunan Grande", "Matina", "Mintal", "Talomo", "Toril"]
        }
    },
    "Cavite": {
        cities: {
            "Bacoor": ["Alima", "Banalo", "Bayanan", "Daang Bukid", "Habay", "Ligas", "Mambog", "Molino", "Panapaan", "Salinas"],
            "Dasmarinas": ["Burol", "Langkaan", "Paliparan", "Salawag", "Salitran", "Sampaloc"],
            "Imus": ["Anabu", "Bayan Luma", "Bucandala", "Carsadang Bago", "Malagasang", "Toclong"]
        }
    },
    "Laguna": {
        cities: {
            "Calamba": ["Bagong Kalsada", "Banlic", "Barandal", "Batino", "Bubuyan", "Bucal", "Bunggo", "Burol"],
            "Santa Rosa": ["Aplaya", "Balibago", "Caingin", "Dila", "Dita", "Don Jose", "Ibaba", "Labas"]
        }
    }
};

const PROVINCES = Object.keys(PHILIPPINES_DATA).sort();

export const Features: React.FC = () => {
    // Location State
    const [selectedProvince, setSelectedProvince] = useState("");
    const [selectedCity, setSelectedCity] = useState("");
    const [barangays, setBarangays] = useState<string[]>([]);
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    
    // Form Reference for EmailJS
    const form = useRef<HTMLFormElement>(null);

    // Derived Data
    const cities = selectedProvince ? Object.keys(PHILIPPINES_DATA[selectedProvince].cities).sort() : [];
    
    const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const prov = e.target.value;
        setSelectedProvince(prov);
        setSelectedCity("");
        setBarangays([]);
    };

    const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const city = e.target.value;
        setSelectedCity(city);
        if (selectedProvince && city) {
            setBarangays(PHILIPPINES_DATA[selectedProvince].cities[city].sort());
        } else {
            setBarangays([]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!form.current) return;
        
        // Ensure no whitespace in IDs
        const SERVICE_ID = "service_u2igihr".trim(); 
        const TEMPLATE_ID = "template_qce1x7i".trim();

        setStatus('sending');

        // Access global emailjs variable
        const emailjs = (window as any).emailjs;

        if (emailjs) {
            console.log("Sending with:", { SERVICE_ID, TEMPLATE_ID }); // Debug log
            
            emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current)
                .then(() => {
                    setStatus('success');
                    form.current?.reset();
                    setSelectedProvince("");
                    setSelectedCity("");
                    setBarangays([]);
                    // Reset success message after 10 seconds if user wants to send another
                    setTimeout(() => setStatus('idle'), 10000);
                }, (error: any) => {
                    console.error("EmailJS Error:", error);
                    setStatus('error');
                    
                    if (error.status === 400 && error.text.includes("template ID not found")) {
                        setErrorMessage("Configuration Error: The Template ID was not found.");
                    } else {
                        setErrorMessage(error.text || "Failed to send request.");
                    }
                });
        } else {
            setStatus('error');
            setErrorMessage("Email service not initialized. Please refresh the page.");
        }
    };

    return (
        <section id="contact" className="py-24 px-6 md:px-12 relative overflow-hidden bg-aw2-dark">
             {/* Background Elements */}
            <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-aw2-neonBlue/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[300px] bg-aw2-red/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
                        <span className="text-white">REQUEST</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-aw2-neonRed to-aw2-red">QUOTE</span>
                    </h2>
                    
                    {/* Contact Info Section */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-6 mb-8 text-gray-400">
                        <div className="flex items-center gap-2 bg-black/40 border border-gray-800 px-4 py-2 rounded-full hover:border-aw2-neonBlue/50 transition-colors">
                            <MapPin className="w-4 h-4 text-aw2-neonBlue" />
                            <span className="text-sm">129 Regalado Hwy, Novaliches, Quezon City, Metro Manila</span>
                        </div>
                        <div className="flex items-center gap-2 bg-black/40 border border-gray-800 px-4 py-2 rounded-full hover:border-aw2-neonRed/50 transition-colors">
                            <Phone className="w-4 h-4 text-aw2-neonRed" />
                            <span className="text-sm">09989745456</span>
                        </div>
                    </div>

                    <p className="text-gray-500">
                        Fill in the details below for a comprehensive service estimate.
                    </p>
                </div>

                <div className="bg-aw2-panel border border-gray-800 p-8 rounded-2xl shadow-2xl relative">
                     <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-aw2-neonRed via-purple-600 to-aw2-neonBlue" />

                    {status === 'success' ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in-up">
                            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6 border border-green-500/50 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                                <CheckCircle className="w-10 h-10 text-green-500" />
                            </div>
                            <h3 className="text-2xl font-display font-bold text-white mb-2">QUOTE REQUEST SUBMITTED</h3>
                            <p className="text-gray-400 max-w-md">
                                Thank you for choosing AW2Shop. We have received your request successfully. 
                                Please check your email inbox shortly for our reply and detailed estimate.
                            </p>
                            <button 
                                onClick={() => setStatus('idle')}
                                className="mt-8 text-sm text-gray-500 underline hover:text-white"
                            >
                                Submit another request
                            </button>
                        </div>
                    ) : (
                        <form ref={form} onSubmit={handleSubmit}>
                            {/* 1. Personal Information */}
                            <div className="mb-10">
                                <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-2">
                                    <User className="text-aw2-neonBlue w-5 h-5" />
                                    <h3 className="text-xl font-display font-bold text-white">Personal Information</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InputField name="first_name" label="First Name" required placeholder="Enter first name" />
                                    <InputField name="last_name" label="Last Name" required placeholder="Enter last name" />
                                    <InputField name="contact_number" label="Contact Number" placeholder="e.g. 09123456789" />
                                    <InputField name="email" label="Email" required type="email" placeholder="email@example.com" />
                                </div>
                            </div>

                            {/* 2. Location Information */}
                            <div className="mb-10">
                                <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-2">
                                    <MapPin className="text-aw2-neonBlue w-5 h-5" />
                                    <h3 className="text-xl font-display font-bold text-white">Location Information</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-gray-400">Province <span className="text-aw2-neonRed">*</span></label>
                                        <select 
                                            name="province"
                                            className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-aw2-neonBlue focus:ring-1 focus:ring-aw2-neonBlue outline-none transition-all"
                                            value={selectedProvince}
                                            onChange={handleProvinceChange}
                                            required
                                        >
                                            <option value="">Select province</option>
                                            {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                                        </select>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-gray-400">City <span className="text-aw2-neonRed">*</span></label>
                                        <select 
                                            name="city"
                                            className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-aw2-neonBlue focus:ring-1 focus:ring-aw2-neonBlue outline-none transition-all disabled:opacity-50"
                                            value={selectedCity}
                                            onChange={handleCityChange}
                                            disabled={!selectedProvince}
                                            required
                                        >
                                            <option value="">Select city</option>
                                            {cities.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-gray-400">Barangay <span className="text-aw2-neonRed">*</span></label>
                                        <select 
                                            name="barangay"
                                            className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-aw2-neonBlue focus:ring-1 focus:ring-aw2-neonBlue outline-none transition-all disabled:opacity-50"
                                            disabled={!selectedCity}
                                            required
                                        >
                                            <option value="">Select barangay</option>
                                            {barangays.map(b => <option key={b} value={b}>{b}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* 3. Vehicle Information */}
                            <div className="mb-10">
                                <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-2">
                                    <Car className="text-aw2-neonBlue w-5 h-5" />
                                    <h3 className="text-xl font-display font-bold text-white">Vehicle Information</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-gray-400">Car Make/Model <span className="text-aw2-neonRed">*</span></label>
                                        <select name="car_make" className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-aw2-neonBlue outline-none">
                                            <option value="">Select make/model</option>
                                            <option value="Toyota">Toyota</option>
                                            <option value="Mitsubishi">Mitsubishi</option>
                                            <option value="Honda">Honda</option>
                                            <option value="Nissan">Nissan</option>
                                            <option value="Ford">Ford</option>
                                            <option value="Hyundai">Hyundai</option>
                                            <option value="Suzuki">Suzuki</option>
                                            <option value="Isuzu">Isuzu</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <InputField name="car_year" label="Year" required placeholder="e.g. 2023" type="number" />
                                    
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-gray-400">Transmission <span className="text-aw2-neonRed">*</span></label>
                                        <select name="transmission" className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-aw2-neonBlue outline-none">
                                            <option value="Automatic">Automatic</option>
                                            <option value="Manual">Manual</option>
                                            <option value="CVT">CVT</option>
                                        </select>
                                    </div>
                                    
                                    <InputField name="mileage" label="Mileage" required placeholder="e.g. 50,000 km" />
                                    <InputField name="plate_number" label="Plate Number" required placeholder="ABC 1234" />
                                    <InputField name="engine_size" label="Engine Size" required placeholder="e.g. 2.0L" />
                                    <InputField name="oil_liters" label="Liters of Oil" required placeholder="e.g. 4 Liters" />
                                </div>
                            </div>

                            {/* 4. Service Details */}
                            <div className="mb-10">
                                <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-2">
                                    <Wrench className="text-aw2-neonBlue w-5 h-5" />
                                    <h3 className="text-xl font-display font-bold text-white">Service Details</h3>
                                </div>
                                <div className="grid grid-cols-1 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-gray-400">Service Needed <span className="text-aw2-neonRed">*</span></label>
                                        <select name="service_needed" className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-aw2-neonBlue outline-none">
                                            <option value="">Select service</option>
                                            <option value="PMS">Preventive Maintenance (PMS)</option>
                                            <option value="Change Oil">Change Oil</option>
                                            <option value="Tire Service">Tire Service</option>
                                            <option value="Engine Repair">Engine Repair</option>
                                            <option value="Electrical">Electrical</option>
                                            <option value="Body Repair">Body Repair</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-semibold text-gray-400">Let us know your car concern <span className="text-aw2-neonRed">*</span></label>
                                        <textarea 
                                            name="message"
                                            rows={4} 
                                            className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-aw2-neonBlue outline-none resize-none"
                                            placeholder="Describe the issue..."
                                        ></textarea>
                                    </div>
                                </div>
                            </div>

                            {status === 'error' && (
                                <div className="mb-6 p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-200 text-center">
                                    {errorMessage}
                                </div>
                            )}

                            {/* Submit Button */}
                            <div className="flex justify-end">
                                <button 
                                    type="submit" 
                                    disabled={status === 'sending'}
                                    className="group relative px-8 py-4 bg-aw2-neonRed overflow-hidden rounded-lg text-white font-bold tracking-widest uppercase transition-all hover:bg-red-600 hover:shadow-[0_0_20px_#FF003C] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                     <span className="relative z-10 flex items-center gap-2">
                                        {status === 'sending' ? (
                                            <>
                                                Sending...
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                            </>
                                        ) : (
                                            <>
                                                Submit Quote
                                                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </span>
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

// Helper Input Component with Name Prop for EmailJS
const InputField = ({ label, required, placeholder, type = "text", name }: { label: string, required?: boolean, placeholder?: string, type?: string, name: string }) => (
    <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-gray-400">
            {label} {required && <span className="text-aw2-neonRed">*</span>}
        </label>
        <input 
            name={name}
            type={type}
            required={required}
            placeholder={placeholder}
            className="bg-black/50 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-600 focus:border-aw2-neonBlue focus:ring-1 focus:ring-aw2-neonBlue outline-none transition-all"
        />
    </div>
);