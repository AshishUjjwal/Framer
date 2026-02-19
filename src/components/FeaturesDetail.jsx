import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const FeaturesDetail = () => {
    const featureList = [
        {
            title: 'Interactive Timeline',
            description: 'Track and organize tasks visually with a dynamic timeline view that helps you stay ahead of deadlines.',
        },
        {
            title: 'Custom Fields',
            description: 'Tailor tasks to your specific workflow by adding custom data points that matter to your team.',
        },
        {
            title: 'Real-Time Sync',
            description: 'Stay updated instantly across all devices. Changes made by teammates reflect in real-time.',
        },
        {
            title: 'Team Comments',
            description: 'Collaborate directly on tasks with nested comments and file attachments to keep context in one place.',
        },
    ];

    return (
        <section className="py-24 bg-surface-muted">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Left Side: Text Content */}
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                            Work Smarter with <br /> Powerful Features
                        </h2>
                        <p className="text-lg text-secondary mb-12">
                            Effortlessly manage tasks, collaborate with teams, and meet deadlines with precision and clarity.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {featureList.map((item, index) => (
                                <div key={index} className="flex flex-col gap-3">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="text-primary shrink-0" size={24} />
                                        <h3 className="font-bold text-lg">{item.title}</h3>
                                    </div>
                                    <p className="text-secondary text-sm leading-relaxed pl-9">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Image/Visual */}
                    <div className="lg:w-1/2 relative">
                        <div className="rounded-3xl border-4 border-white bg-white shadow-2xl overflow-hidden dashboard-glow">
                            <img
                                src="https://images.unsplash.com/photo-1531403001884-48a6906b3a2a?q=80&w=2070&auto=format&fit=crop"
                                alt="Cloud Management"
                                className="w-full h-auto object-cover"
                            />
                        </div>

                        {/* Decorator */}
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent-orange/20 rounded-full blur-2xl -z-10"></div>
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent-pink/20 rounded-full blur-3xl -z-10"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesDetail;
