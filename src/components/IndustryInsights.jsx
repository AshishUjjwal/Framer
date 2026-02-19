import React, { useState } from 'react';

const IndustryInsights = () => {
    const [activeSector, setActiveSector] = useState(0);

    const sectors = [
        { name: 'Marketing', title: 'Marketing Insights for Better Results', engagement: '70% Increase in Engagement', engagementDesc: 'Marketing strategies utilizing data-driven insights lead to 70% boost in audience engagement.', roi: '50% Higher ROI', roiDesc: 'Businesses leveraging advanced marketing tools report a 50% higher return on investment.' },
        { name: 'Management', title: 'Streamlined Management for Efficiency', engagement: '40% Less Admin Time', engagementDesc: 'Automated workflows reduce administrative tasks by 40%, letting managers focus on strategy.', roi: '30% Faster Delivery', roiDesc: 'Teams using Prismo deliver projects 30% faster than those using traditional spreadsheets.' },
        { name: 'Sales', title: 'Accelerate Sales Pipeline Growth', engagement: '25% Higher Close Rate', engagementDesc: 'Strategic task management ensures no lead falls through the cracks, boosting close rates.', roi: '15% Revenue Growth', roiDesc: 'Organized sales teams report an average of 15% revenue growth within the first quarter.' },
        { name: 'Design', title: 'Creative Freedom with Organized Flow', engagement: '60% More Creative Time', engagementDesc: 'By removing task overhead, designers can spend 60% more of their day on actual creative work.', roi: '100% Client Satisfaction', roiDesc: 'Transparent feedback loops lead to perfect client satisfaction scores on project delivery.' },
        { name: 'Development', title: 'Agile Development with Zero Friction', engagement: '50% Fewer Bottlenecks', engagementDesc: 'Identify and resolve project blockers instantly with real-time progress tracking.', roi: '80% Improved Sprint Velocity', roiDesc: 'Developer teams experience a massive boost in sprint velocity with clear task priorities.' },
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">Industry Insights</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                        How Prismo will help you in different sectors
                    </h2>
                </div>

                {/* Sector Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {sectors.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveSector(i)}
                            className={`px-8 py-3 rounded-full font-bold transition-all ${activeSector === i ? 'bg-primary text-white' : 'bg-surface-muted border border-border text-secondary hover:border-primary/50'
                                }`}
                        >
                            {s.name}
                        </button>
                    ))}
                </div>

                {/* Dynamic Content */}
                <div className="bg-surface-muted rounded-[3rem] p-12 lg:p-20 border border-border flex flex-col lg:flex-row items-center gap-16 animate-in fade-in duration-500">
                    <div className="lg:w-1/2">
                        <h3 className="text-3xl md:text-4xl font-bold text-primary mb-10">
                            {sectors[activeSector].title}
                        </h3>
                        <button className="px-8 py-4 rounded-full font-bold btn-primary mb-12">
                            Start 7-day free trial
                        </button>
                    </div>

                    <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-3xl bg-white border border-border shadow-sm">
                            <h4 className="text-2xl font-black text-primary mb-3">{sectors[activeSector].engagement}</h4>
                            <p className="text-secondary text-sm leading-relaxed">{sectors[activeSector].engagementDesc}</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-white border border-border shadow-sm">
                            <h4 className="text-2xl font-black text-primary mb-3">{sectors[activeSector].roi}</h4>
                            <p className="text-secondary text-sm leading-relaxed">{sectors[activeSector].roiDesc}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IndustryInsights;
