import React from 'react';
import { Check, X } from 'lucide-react';

const Comparison = () => {
    const points = [
        'Task Customization',
        'Progress Tracking',
        'User Interface',
        'Data Entry',
        'Integrations',
        'Bulk Actions',
        'Document Management',
        'Reporting Features',
    ];

    const others = [
        'Limited', 'Slow', 'Complex', 'Manual', 'Lack of Seamless', 'No Support', 'Inconsistent', 'Limited',
    ];

    const prismo = [
        'Everything in Basic +', 'Real-Time Updates', 'Intuitive UX', 'Automated', 'Seamless Across Tools', 'Powerful Support', 'Efficient Organization', 'Comprehensive Insights',
    ];

    return (
        <section id="comparison" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6 text-center max-w-5xl">
                <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">Comparison</p>
                <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                    What Sets Prismo Apart
                </h2>
                <p className="text-lg text-secondary mb-16 max-w-2xl mx-auto">
                    Discover how Prismo outperforms other platforms with superior features, better performance, and unmatched ease of use.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border rounded-3xl overflow-hidden shadow-xl shadow-black/5 bg-white">
                    {/* Points Column */}
                    <div className="md:border-r border-border bg-surface-muted/50">
                        <div className="h-20 flex items-center justify-center border-b border-border">
                            <span className="font-bold text-secondary uppercase tracking-widest text-xs">Features</span>
                        </div>
                        {points.map((p, i) => (
                            <div key={i} className="h-16 flex items-center px-8 border-b border-border last:border-0">
                                <span className="font-bold text-primary text-sm">{p}</span>
                            </div>
                        ))}
                    </div>

                    {/* Others Column */}
                    <div className="md:border-r border-border">
                        <div className="h-20 flex items-center justify-center border-b border-border bg-red-50/20">
                            <span className="font-bold text-red-500 uppercase tracking-widest text-xs">Other Platforms</span>
                        </div>
                        {others.map((o, i) => (
                            <div key={i} className="h-16 flex items-center justify-center px-8 border-b border-border last:border-0 gap-3">
                                <X size={16} className="text-red-400" />
                                <span className="text-secondary text-sm font-medium">{o}</span>
                            </div>
                        ))}
                    </div>

                    {/* Prismo Column */}
                    <div className="bg-primary overflow-hidden relative">
                        {/* Glow effect */}
                        <div className="absolute top-0 left-0 w-full h-2 rounded-t-full bg-accent-pink shadow-[0_0_20px_rgba(249,168,212,0.5)]"></div>

                        <div className="h-20 flex flex-col items-center justify-center border-b border-white/10 bg-white/5">
                            <span className="font-bold text-white uppercase tracking-widest text-xs">Prismo</span>
                        </div>
                        {prismo.map((p, i) => (
                            <div key={i} className="h-16 flex items-center justify-center px-8 border-b border-white/10 last:border-0 gap-3">
                                <Check size={16} className="text-accent-pink font-bold" />
                                <span className="text-white text-sm font-bold">{p}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center gap-6">
                    <button className="px-8 py-4 rounded-full font-bold btn-primary">
                        Start 7-day free trial
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((i) => <Check key={i} size={12} className="text-primary" />)}
                        </div>
                        <span className="text-xs font-bold text-secondary uppercase tracking-widest">No credit card required</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Comparison;
