import React from 'react';
import { Linkedin, Twitter, Instagram } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="pt-24 pb-12 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between gap-16 mb-20">
                    {/* Brand */}
                    <div className="flex flex-col gap-6 md:w-1/3">
                        <div className="flex items-center gap-2">
                            {/* <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                                <div className="w-4 h-4 rounded-full border-2 border-white"></div>
                            </div> */}
                            <img src={logo} alt="Prismo Logo" className="w-8 h-8 object-contain" />
                            <span className="font-bold text-xl tracking-tight">Prismo</span>
                        </div>
                        <p className="text-secondary font-medium leading-relaxed max-w-xs">
                            Simplifying Projects and Achieving Goals with modern task management.
                        </p>
                        <a href="mailto:hello@prismo.com" className="text-primary font-bold hover:underline">
                            hello@prismo.com
                        </a>
                    </div>

                    {/* Links Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-12 flex-1">
                        <div className="flex flex-col gap-5">
                            <span className="text-xs font-black uppercase tracking-widest text-primary">Platform</span>
                            <a href="#" className="text-secondary font-bold hover:text-primary transition-colors">Home</a>
                            <a href="#features" className="text-secondary font-bold hover:text-primary transition-colors">Features</a>
                            <a href="#pricing" className="text-secondary font-bold hover:text-primary transition-colors">Pricing</a>
                            <a href="#about" className="text-secondary font-bold hover:text-primary transition-colors">About</a>
                        </div>
                        <div className="flex flex-col gap-5">
                            <span className="text-xs font-black uppercase tracking-widest text-primary">Support</span>
                            <a href="#comparison" className="text-secondary font-bold hover:text-primary transition-colors">Comparison</a>
                            <a href="#testimonials" className="text-secondary font-bold hover:text-primary transition-colors">Testimonials</a>
                            <a href="#faq" className="text-secondary font-bold hover:text-primary transition-colors">FAQ’s</a>
                            <a href="#" className="text-secondary font-bold hover:text-primary transition-colors">Waitlist</a>
                        </div>
                        <div className="flex flex-col gap-5">
                            <span className="text-xs font-black uppercase tracking-widest text-primary">Social</span>
                            <a href="#" className="flex items-center gap-2 text-secondary font-bold hover:text-primary transition-colors">
                                <Linkedin size={18} /> Linkedin
                            </a>
                            <a href="#" className="flex items-center gap-2 text-secondary font-bold hover:text-primary transition-colors">
                                <Twitter size={18} /> Twitter / X
                            </a>
                            <a href="#" className="flex items-center gap-2 text-secondary font-bold hover:text-primary transition-colors">
                                <Instagram size={18} /> Instagram
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6 uppercase tracking-widest text-[10px] font-black text-secondary">
                    <p>© 2024 Prismo. All rights reserved.</p>
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                            <span>All Systems Operational</span>
                        </div>
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
