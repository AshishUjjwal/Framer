import React from 'react';

const LogoCloud = () => {
    const logos = [
        { name: 'IPSUM', icon: '✦' },
        { name: 'logoipsum', icon: '◈' },
        { name: 'LOGO', icon: '◼' },
        { name: 'LOGOIPSUM', icon: '▲' },
        { name: 'LOGO', icon: '●' },
    ];

    return (
        <section className="py-12 border-b border-border-light">
            <div className="container mx-auto px-6">
                <p className="text-center text-xs font-bold uppercase tracking-widest text-secondary mb-8">
                    Backed by the best
                </p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale">
                    {logos.map((logo, index) => (
                        <div key={index} className="flex items-center gap-2 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer">
                            <span className="text-2xl font-bold">{logo.icon}</span>
                            <span className="text-xl font-black tracking-tighter uppercase">{logo.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LogoCloud;
