import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        { q: 'What is Prismo?', a: 'Prismo is a modern task management platform built to help teams organize, collaborate, and deliver projects with maximum efficiency.' },
        { q: 'How does Prismo improve productivity?', a: 'By automating tasks, streamlining workflows, and enhancing collaboration, Prismo increases team productivity and efficiency.' },
        { q: 'Is Prismo easy to use?', a: 'Absolutely. We designed Prismo with an intuitive user experience as a top priority, making it easy for teams to adopt without a steep learning curve.' },
        { q: 'Can I integrate Prismo with other tools?', a: 'Yes, Prismo offers seamless integrations with popular tools like Slack, Google Drive, and more across your entire tech stack.' },
        { q: 'Is Prismo suitable for small teams?', a: 'Yes, Prismo is perfect for teams of all sizes, from small startups to large enterprise organizations.' },
        { q: 'How can I track team progress?', a: 'Prismo provides real-time dashboards and timeline views that give you a comprehensive look at project status and team workload.' },
    ];

    return (
        <section id="faq" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-20">
                    {/* Header */}
                    <div className="lg:w-1/3">
                        <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">FAQs</p>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                            Frequently Asked Questions
                        </h2>
                        <div className="p-8 rounded-3xl bg-surface-muted border border-border">
                            <h4 className="font-bold text-primary text-lg mb-3">Have Questions?</h4>
                            <p className="text-secondary text-sm mb-6">Reach out to our support team for any queries or assistance.</p>
                            <button className="w-full py-4 rounded-xl btn-primary font-bold text-sm">
                                Contact Us
                            </button>
                        </div>
                    </div>

                    {/* Accordion */}
                    <div className="lg:w-2/3 space-y-4">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className={`border rounded-3xl transition-all duration-300 ${openIndex === i ? 'border-primary bg-surface-muted' : 'border-border bg-white hover:border-primary/50'
                                    }`}
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                                    className="w-full flex items-center justify-between p-8 text-left"
                                >
                                    <span className={`text-xl font-bold ${openIndex === i ? 'text-primary' : 'text-primary'}`}>
                                        {faq.q}
                                    </span>
                                    <div className={`p-1 rounded-full ${openIndex === i ? 'bg-primary text-white' : 'bg-black/5 text-primary'}`}>
                                        {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                                    </div>
                                </button>
                                {openIndex === i && (
                                    <div className="px-8 pb-8 animate-in fade-in slide-in-from-top-4 duration-300">
                                        <p className="text-secondary text-lg leading-relaxed">
                                            {faq.a}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
