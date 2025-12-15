import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { Logo } from './Logo';

const BIO_OPTIONS = [
    "Precision maintenance and dependable repairs, expertly handled.",
    "We don't just fix it; we restore optimal performance to every device.",
    "Experience the difference of quality maintenance that lasts.",
    "Where skilled technicians meet unmatched attention to detail for all your repair needs.",
    "Your trusted partner in automotive reliability. From routine service to complex repairs, quality is our guarantee.",
    "We specialize in maximizing longevity through superior maintenance and genuine parts.",
    "AW2SHOP offers comprehensive service ensuring peak performance, every time.",
    "The benchmark of quality service and repair. We keep your essential gear running flawlessly.",
    "Certified expertise for dependable results. Choose AW2SHOP for maintenance you can truly rely on.",
    "Committed to excellence. Trust our precision service to protect your investment and maintain top-tier performance."
];

export const Hero: React.FC = () => {
    const [bio, setBio] = useState("");
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Randomize bio on mount
        const randomIndex = Math.floor(Math.random() * BIO_OPTIONS.length);
        setBio(BIO_OPTIONS[randomIndex]);
        
        // Trigger animations
        setTimeout(() => setIsLoaded(true), 100);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-aw2-dark pt-20">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
            
            {/* Glowing Orbs with Pulse Animation */}
            <div className="absolute top-20 left-20 w-96 h-96 bg-aw2-red/20 rounded-full blur-[128px] animate-pulse-slow" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-aw2-blue/20 rounded-full blur-[128px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

            <div className={`relative z-10 max-w-5xl mx-auto px-6 text-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                
                {/* Logo 2x bigger (h-48/64 instead of h-24/32) */}
                <div className="mb-8 flex justify-center animate-float">
                    <Logo className="h-48 md:h-64 drop-shadow-[0_0_25px_rgba(255,0,60,0.3)]" />
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black tracking-tighter text-white mb-6">
                    <span className="block neon-text-red mb-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>AW2SHOP</span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 animate-fade-in-up text-3xl md:text-5xl lg:text-6xl mt-4" style={{ animationDelay: '0.4s' }}>REPAIR & MAINTENANCE</span>
                </h1>

                <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 font-light border-l-2 border-aw2-neonBlue pl-4 text-left md:text-center md:border-none md:pl-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    {bio}
                </p>
                
                {/* All Buttons Removed */}
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                <ChevronDown className="w-8 h-8 text-gray-600" />
            </div>
        </section>
    );
};