import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-black border-t border-gray-900 py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col items-center md:items-start gap-4">
                    <Logo className="h-10" />
                    <p className="text-gray-500 text-sm">© 2024 AW2 Systems Inc. All rights reserved.</p>
                </div>
                
                <div className="flex gap-6">
                    <a href="#" className="text-gray-500 hover:text-aw2-neonRed transition-colors">Privacy</a>
                    <a href="#" className="text-gray-500 hover:text-aw2-neonRed transition-colors">Terms</a>
                    <a href="#" className="text-gray-500 hover:text-aw2-neonRed transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
};