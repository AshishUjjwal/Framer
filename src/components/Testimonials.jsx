import React from 'react';

const Testimonials = () => {
    const testimonials = [
        {
            metric: '10X',
            label: 'Revenue Boost',
            quote: "Prismo has completely transformed how our team manages tasks. The platform has made our workflow seamless and boosted overall productivity.",
            author: 'John Matthews',
            role: 'Project Manager',
        },
        {
            metric: '2X',
            label: 'Increase Efficiency',
            quote: "With Prismo, we’ve streamlined our project management, reducing time spent on administrative tasks. It’s user-friendly, and our team is now more efficient than ever.",
            author: 'Sarah Collins',
            role: 'Operations Lead',
        },
        {
            metric: '5X',
            label: 'Team Growth',
            quote: "We saw a massive improvement in our team's collaboration and communication. Prismo helped us organize tasks efficiently, leading to better outcomes.",
            author: 'David Chen',
            role: 'Team Lead',
        },
        {
            metric: '3X',
            label: 'Increased Productivity',
            quote: "We’ve increased our efficiency by at least 40% since implementing Prismo. It’s helped our team stay aligned and deliver exceptional results.",
            author: 'Olivia Turner',
            role: 'Operations Director',
        },
    ];

    return (
        <section id="testimonials" className="py-24 bg-surface-muted">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">Testimonials</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                        What Our Users Are Saying About Us
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {testimonials.map((t, index) => (
                        <div key={index} className="p-10 rounded-3xl bg-white border border-border flex flex-col gap-6 card-hover">
                            <div className="flex flex-col">
                                <span className="text-5xl font-black tracking-tighter text-primary">{t.metric}</span>
                                <span className="text-sm font-bold text-secondary uppercase tracking-wider">{t.label}</span>
                            </div>
                            <p className="text-lg text-primary italic leading-relaxed font-medium">
                                "{t.quote}"
                            </p>
                            <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border-light">
                                <div className="w-12 h-12 rounded-full bg-accent-peach/20 flex items-center justify-center font-bold text-accent-orange">
                                    {t.author.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-primary">{t.author}</p>
                                    <p className="text-sm text-secondary">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
