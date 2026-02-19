import React, { useState } from 'react';
import { Users, Layout, Calendar } from 'lucide-react';

const UniqueFeatures = () => {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        {
            title: 'Meetings and Collaboration',
            heading: 'Seamless Collaboration for Effective Meetings',
            description: 'Easily schedule and manage meetings, collaborate in real-time, and keep everyone aligned for successful team interactions and faster decision-making.',
            icon: <Users size={20} />,
            img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
        },
        {
            title: 'Planning and Tracking',
            heading: 'Efficient Planning and Real-Time Tracking',
            description: 'Plan tasks, set priorities, and track progress with ease to ensure projects stay on track and deadlines are met with minimal effort.',
            icon: <Layout size={20} />,
            img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
        },
        {
            title: 'Events and Document Sharing',
            heading: 'Organize Events and Share Documents',
            description: 'Effortlessly manage events, share important documents, and collaborate with your team to ensure everything is in one place and easily accessible.',
            icon: <Calendar size={20} />,
            img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop',
        },
    ];

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">Unique Features</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                        Unleash Prismo’s Unique Potential for you
                    </h2>
                    <p className="text-lg text-secondary">
                        Discover Prismo’s powerful and unique tools that set it apart, offering unmatched efficiency, customization, and collaboration.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Tabs Control */}
                    <div className="lg:col-span-5 space-y-4">
                        {tabs.map((tab, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveTab(i)}
                                className={`w-full text-left p-8 rounded-3xl border transition-all duration-300 flex flex-col gap-4 ${activeTab === i
                                        ? 'border-primary bg-primary text-white shadow-xl shadow-black/10'
                                        : 'border-border bg-white text-primary hover:border-secondary/50'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${activeTab === i ? 'bg-white/10' : 'bg-black/5'}`}>
                                        {tab.icon}
                                    </div>
                                    <span className="font-bold text-sm tracking-wide uppercase">{tab.title}</span>
                                </div>
                                <h4 className={`text-xl font-bold leading-tight ${activeTab === i ? 'text-white' : 'text-primary'}`}>
                                    {tab.heading}
                                </h4>
                            </button>
                        ))}
                    </div>

                    {/* Active Content Preview */}
                    <div className="lg:col-span-7 relative">
                        <div className="rounded-[3rem] overflow-hidden border-8 border-surface-muted bg-white shadow-2xl h-[500px] dashboard-glow">
                            <img
                                src={tabs[activeTab].img}
                                alt={tabs[activeTab].title}
                                className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-500"
                            />

                            {/* Floating Quote */}
                            <div className="absolute bottom-10 right-10 left-10 p-8 rounded-[2rem] bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl">
                                <p className="text-primary font-bold italic text-lg leading-relaxed">
                                    "Prismo has transformed how our team collaborates, tracks progress, and shares documents. It made our works more efficient"
                                </p>
                                <p className="mt-4 text-sm font-bold text-secondary tracking-widest uppercase">
                                    Rachel Lewis — Operations Manager
                                </p>
                            </div>
                        </div>

                        {/* Background blobs */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent-pink/10 rounded-full blur-3xl -z-10"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UniqueFeatures;
