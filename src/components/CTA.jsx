import React from 'react';

const CTA = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="relative rounded-[4rem] bg-primary overflow-hidden p-12 lg:p-24 text-center">
                    {/* Background effects */}
                    <div className="absolute top-0 left-0 w-full h-full gradient-blob opacity-20 pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col items-center">
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter max-w-2xl px-4">
                            Start your 7-day free trial
                        </h2>
                        <p className="text-white/70 text-lg md:text-xl font-medium mb-12 max-w-xl">
                            Start your free trial now to experience seamless project management without any commitment!
                        </p>
                        <button className="px-10 py-5 rounded-full bg-white text-primary font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-black/20">
                            Get Started
                        </button>
                        <p className="mt-8 text-white/50 text-sm font-bold uppercase tracking-[0.2em] flex items-center gap-3">
                            <span>4.9 rating</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-pink"></span>
                            <span>Based on 300k Users</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
