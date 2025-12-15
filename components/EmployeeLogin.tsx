import React, { useState } from 'react';
import { ArrowLeft, Lock, User, Loader2, ShieldCheck, UserPlus, Users, Package } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface EmployeeLoginProps {
    onBack: () => void;
}

type LoginStep = 'login' | 'granted' | 'menu';

export const EmployeeLogin: React.FC<EmployeeLoginProps> = ({ onBack }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [user, setUser] = useState<any>(null);
    const [step, setStep] = useState<LoginStep>('login');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const email = `${username}@lumina.internal`;
            
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });

            if (error) throw error;

            setUser(data.user);
            setStep('granted');
        } catch (err: any) {
            console.error("Login error:", err);
            setError(err.message || "Authentication failed. Check credentials.");
        } finally {
            setIsLoading(false);
        }
    };

    // Shared Back Button for non-login views to return to home
    const ReturnHomeButton = () => (
        <button 
            onClick={onBack}
            className="mt-8 text-gray-500 hover:text-white text-sm transition-colors flex items-center gap-2 mx-auto z-50 cursor-pointer"
        >
            <ArrowLeft className="w-4 h-4" />
            Return to Main Site
        </button>
    );

    if (step === 'granted' && user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-aw2-dark relative overflow-hidden px-4">
                 <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-aw2-neonRed/10 rounded-full blur-[120px] pointer-events-none" />
                 
                 <div className="relative z-10 max-w-md w-full bg-aw2-panel border border-aw2-neonRed/30 p-8 rounded-2xl shadow-[0_0_50px_rgba(255,0,60,0.15)] text-center animate-fade-in-up">
                    <ShieldCheck className="w-16 h-16 text-aw2-neonRed mx-auto mb-6" />
                    <h2 className="text-2xl font-display font-bold text-white mb-2">ACCESS GRANTED</h2>
                    <p className="text-gray-400 mb-8">Welcome back, Agent {username}. System unlocked.</p>
                    
                    <div className="bg-black/50 border border-gray-800 p-4 rounded-lg mb-6 text-left">
                        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">User ID</p>
                        <p className="font-mono text-aw2-neonRed text-sm break-all">{user.id}</p>
                        <p className="text-xs text-gray-500 uppercase tracking-widest mt-3 mb-1">User</p>
                        <p className="font-mono text-white text-lg">{username}</p>
                    </div>

                    <button 
                        onClick={() => setStep('menu')}
                        className="w-full py-3 bg-aw2-neonRed hover:bg-red-600 text-white rounded-lg transition-colors font-bold tracking-wide shadow-[0_0_15px_rgba(255,0,60,0.3)] z-20 relative cursor-pointer"
                    >
                        CONTINUE
                    </button>
                    
                    <ReturnHomeButton />
                 </div>
            </div>
        );
    }

    if (step === 'menu') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-aw2-dark relative overflow-hidden px-4">
                 <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-aw2-neonRed/5 rounded-full blur-[120px] pointer-events-none" />
                 
                 <div className="relative z-10 max-w-lg w-full">
                    <h2 className="text-3xl font-display font-bold text-white text-center mb-8 tracking-widest animate-fade-in-up">
                        COMMAND CENTER
                    </h2>
                    
                    <div className="grid grid-cols-1 gap-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <MenuButton icon={<UserPlus />} label="New Customer" />
                        <MenuButton icon={<Users />} label="Old Customer" />
                        <MenuButton icon={<Package />} label="Stock" />
                    </div>

                    <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                         <ReturnHomeButton />
                    </div>
                 </div>
            </div>
        );
    }

    // Login View
    return (
        <section className="min-h-screen flex items-center justify-center bg-aw2-dark relative overflow-hidden px-4">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-aw2-neonRed/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 w-full max-w-md">
                <button 
                    onClick={onBack} 
                    className="flex items-center gap-2 text-gray-400 hover:text-aw2-neonRed mb-8 transition-colors group z-50 relative cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-display tracking-widest">BACK TO HOME</span>
                </button>

                <div className="bg-aw2-panel border border-gray-800 p-8 md:p-10 rounded-2xl shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-aw2-neonRed via-transparent to-aw2-neonRed" />
                    
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-display font-bold text-white mb-2">EMPLOYEE PORTAL</h2>
                        <p className="text-gray-500 text-sm">Authorized Personnel Only</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-3 bg-red-900/20 border border-red-500/50 rounded text-red-200 text-sm text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Username</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                <input 
                                    type="text" 
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter username"
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:border-aw2-neonRed focus:ring-1 focus:ring-aw2-neonRed outline-none transition-all placeholder-gray-700"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                <input 
                                    type="password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:border-aw2-neonRed focus:ring-1 focus:ring-aw2-neonRed outline-none transition-all placeholder-gray-700"
                                    required
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full py-4 bg-aw2-neonRed/10 border border-aw2-neonRed/50 text-aw2-neonRed rounded-lg font-bold tracking-widest uppercase hover:bg-aw2-neonRed hover:text-white transition-all hover:shadow-[0_0_20px_rgba(255,0,60,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 mt-4 cursor-pointer"
                        >
                            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Authenticate'}
                        </button>
                    </form>
                </div>
                
                <div className="text-center mt-6 text-xs text-gray-600 font-mono">
                    SECURE CONNECTION ESTABLISHED // V.2.0.4
                </div>
            </div>
        </section>
    );
};

const MenuButton = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
    <button className="flex items-center gap-4 w-full p-6 bg-aw2-panel border border-gray-800 rounded-xl hover:border-aw2-neonRed hover:bg-aw2-neonRed/5 transition-all group cursor-pointer shadow-lg hover:shadow-aw2-neonRed/20">
        <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-gray-400 group-hover:text-aw2-neonRed transition-colors border border-gray-800 group-hover:border-aw2-neonRed/30">
            {icon}
        </div>
        <span className="font-display font-bold text-lg text-gray-300 group-hover:text-white tracking-wide">{label}</span>
    </button>
);