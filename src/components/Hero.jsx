import React from 'react';
import { Star } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden hero-gradient">
            {/* Background Orbs */}
            <div className="absolute top-20 left-10 w-96 h-96 gradient-blob -z-10 opacity-30"></div>
            <div className="absolute top-40 right-10 w-80 h-80 gradient-blob -z-10 opacity-20" style={{ animationDelay: '1s' }}></div>

            <div className="container mx-auto px-6 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 border border-border-light shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-accent-pink/20 text-accent-pink">200K+</span>
                    <span className="text-xs font-medium text-secondary">Projects Managed Daily with Prismo</span>
                </div>

                {/* Heading */}
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-primary mb-6 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100">
                    Task Management Made <br className="hidden md:block" />
                    Simple and Powerful
                </h1>

                {/* Subtext */}
                <p className="max-w-xl mx-auto text-lg md:text-xl text-secondary mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                    Boost productivity with seamless task and team management. Effortlessly manage tasks, collaborate with teams, and meet deadlines with precision.
                </p>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
                    <button className="px-8 py-4 rounded-full text-lg font-bold btn-primary min-w-[180px]">
                        Join Waitlist
                    </button>

                    {/* Social Proof / Rating */}
                    <div className="flex flex-col items-center sm:items-start gap-1 ml-0 sm:ml-4">
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                            ))}
                            <span className="ml-2 font-bold text-sm">4.9 rating</span>
                        </div>
                        <p className="text-xs text-secondary font-medium">Based on 300k Users</p>
                    </div>
                </div>

                {/* Dashboard Mockup */}
                <div className="relative mt-8 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
                    <div className="mx-auto max-w-5xl rounded-2xl border-4 border-white/50 bg-white shadow-2xl overflow-hidden dashboard-glow">
                        <img
                            src="https://framerusercontent.com/images/Prismo-Dashboard-Screenshot.png"
                            alt="Prismo Dashboard"
                            className="w-full h-auto object-cover"
                            onError={(e) => {
                                e.target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop";
                            }}
                        />

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none"></div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-peach/20 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-pink/20 rounded-full blur-3xl -z-10"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
