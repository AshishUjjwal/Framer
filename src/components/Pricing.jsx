import React, { useState } from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(false);

    const plans = [
        {
            name: 'Basic',
            description: 'Perfect for small teams and startups.',
            monthlyPrice: 10,
            yearlyPrice: 8,
            features: ['Task Management', 'AI Summary', 'Progress Tracking', 'Smart Labels'],
            buttonText: 'Get Started',
            accent: 'border-border',
        },
        {
            name: 'Pro',
            description: 'Ideal for growing teams and projects.',
            monthlyPrice: 25,
            yearlyPrice: 20,
            features: [
                'Everything in Basic +',
                'Team Collaboration',
                'Bulk Actions',
                '2-way Translation',
                'Advanced Reporting',
                'Customizable Dashboards',
                'Priority Support',
            ],
            buttonText: 'Start 7-day free trial',
            accent: 'border-primary border-2',
            popular: true,
        },
        {
            name: 'Enterprise',
            description: 'Built for large organizations needs.',
            monthlyPrice: 39,
            yearlyPrice: 32,
            features: [
                'Everything in Basic +',
                'SAML SSO',
                'Dedicated Account Manager',
                'Enterprise Integrations',
                'Data Analytics',
                'Security Enhancements',
                'Custom Workflows',
            ],
            buttonText: 'Start 7-day free trial',
            accent: 'border-border',
        },
    ];

    return (
        <section id="pricing" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">Pricing & Plans</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                        Affordable Pricing Plans
                    </h2>
                    <p className="text-lg text-secondary mb-10">
                        Flexible, transparent pricing to support your team’s productivity and growth at every stage.
                    </p>

                    {/* Pricing Toggle */}
                    <div className="flex items-center justify-center gap-4 mb-16">
                        <span className={`text-sm font-bold ${!isYearly ? 'text-primary' : 'text-secondary'}`}>Billed Monthly</span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className="w-14 h-7 bg-primary rounded-full relative p-1 transition-colors"
                        >
                            <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${isYearly ? 'translate-x-7' : 'translate-x-0'}`}></div>
                        </button>
                        <span className={`text-sm font-bold ${isYearly ? 'text-primary' : 'text-secondary'}`}>Billed Yearly</span>
                        <span className="ml-2 bg-accent-pink/20 text-accent-pink text-[10px] font-black uppercase px-2 py-0.5 rounded-md">Save 20%</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`p-10 rounded-3xl bg-white border ${plan.accent} flex flex-col h-full card-hover relative`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full">
                                    Recommended
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
                                <p className="text-secondary text-sm font-medium">{plan.description}</p>
                            </div>

                            <div className="mb-8">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-5xl font-black leading-none">${isYearly ? plan.yearlyPrice : plan.monthlyPrice}</span>
                                    <span className="text-secondary font-bold text-sm">per member / month</span>
                                </div>
                            </div>

                            <button className={`w-full py-4 rounded-xl font-bold mb-8 transition-all ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}>
                                {plan.buttonText}
                            </button>

                            <div className="space-y-4">
                                {plan.features.map((feature, fIndex) => (
                                    <div key={fIndex} className="flex items-center gap-3">
                                        <div className="w-5 h-5 rounded-full bg-black/5 flex items-center justify-center shrink-0">
                                            <Check size={12} className="text-primary font-bold" />
                                        </div>
                                        <span className="text-sm font-semibold text-primary/80">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Startup Program Alert */}
                <div className="mt-16 p-6 rounded-3xl bg-surface-muted border border-border-light flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
                        <span className="bg-accent-orange/10 text-accent-orange text-[10px] font-black uppercase px-3 py-1 rounded-full border border-accent-orange/20">Startup Deal</span>
                        <p className="font-bold text-primary">We just launched our startup program - <span className="text-accent-orange">Get 50% off</span></p>
                    </div>
                    <button className="px-8 py-3 rounded-full text-sm font-bold bg-white border border-border shadow-sm hover:shadow-md transition-all">
                        Apply Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
