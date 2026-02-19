import React from 'react';

const Stats = () => {
    const stats = [
        { label: 'Team Collaborations', value: '300K+' },
        { label: 'Tasks Completed', value: '500K+' },
        { label: 'Projects Managed', value: '15M+' },
        { label: 'Successful Integrations', value: '150K+' },
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <span className="text-4xl md:text-6xl font-black tracking-tighter text-primary mb-3">
                                {stat.value}
                            </span>
                            <span className="text-secondary font-medium tracking-wide">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
