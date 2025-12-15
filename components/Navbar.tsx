import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
    onNavigate: (view: 'home' | 'employee') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navClasses = `fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'bg-aw2-dark/90 backdrop-blur-md border-b border-gray-800' : 'bg-transparent'
    }`;

    const linkClasses = "font-display text-sm tracking-widest text-gray-300 hover:text-aw2-neonRed transition-colors uppercase cursor-pointer";

    const handleHomeNav = (anchor: string) => {
        onNavigate('home');
        setMobileMenuOpen(false);
        // Small delay to allow view to render before scrolling
        setTimeout(() => {
            const el = document.getElementById(anchor);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    return (
        <nav className={navClasses}>
            <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
                <div className="flex items-center gap-4 cursor-pointer" onClick={() => onNavigate('home')}>
                    {/* Icon 1.5x bigger (h-12 instead of h-8) */}
                    <Logo className="h-12 md:h-14" />
                    <span className="hidden md:block font-display font-bold text-2xl tracking-tighter text-white">
                        AW2SHOP
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <button onClick={() => handleHomeNav('contact')} className={linkClasses}>Contact</button>
                    <button 
                        onClick={() => onNavigate('employee')} 
                        className={`px-6 py-2 border border-aw2-neonBlue text-aw2-neonBlue rounded hover:bg-aw2-neonBlue hover:text-black transition-all shadow-[0_0_10px_rgba(0,240,255,0.2)] hover:shadow-[0_0_20px_rgba(0,240,255,0.6)] font-bold text-sm uppercase tracking-wide`}
                    >
                        Employee
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button 
                    className="md:hidden text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-24 left-0 w-full bg-aw2-dark border-b border-gray-800 p-6 flex flex-col gap-6">
                    <button onClick={() => handleHomeNav('contact')} className={`text-left ${linkClasses}`}>Contact</button>
                    <button 
                        onClick={() => { onNavigate('employee'); setMobileMenuOpen(false); }} 
                        className="text-left text-aw2-neonBlue font-bold uppercase tracking-widest"
                    >
                        Employee Login
                    </button>
                </div>
            )}
        </nav>
    );
};