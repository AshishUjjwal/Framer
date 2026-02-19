import React from 'react';

const Marquee = () => {
    const items = [
        'missed deadlines',
        'disorganized workflows',
        'unnecessary complexity',
        'slow progress',
        'wasted time',
        'lack of collaboration',
        'task overload',
    ];

    // Repeat items to ensure smooth loop
    const displayItems = [...items, ...items, ...items];

    return (
        <section className="py-20 bg-primary overflow-hidden">
            <div className="container mx-auto px-6 mb-12">
                <h2 className="text-white text-3xl md:text-4xl font-bold text-center">
                    Wave goodbye to
                </h2>
            </div>

            <div className="relative flex">
                <div className="flex animate-marquee whitespace-nowrap gap-12">
                    {displayItems.map((item, index) => (
                        <div key={index} className="flex items-center gap-6">
                            <span className="text-white/30 text-5xl md:text-7xl font-black uppercase tracking-tighter">
                                {item}
                            </span>
                            <div className="w-3 h-3 rounded-full bg-accent-pink"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Marquee;
