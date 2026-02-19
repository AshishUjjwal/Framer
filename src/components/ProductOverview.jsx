import React from 'react';
import { Share2, RefreshCw, Clock, Tag } from 'lucide-react';

const ProductOverview = () => {
    const features = [
        {
            title: 'File Sharing',
            description: 'Easily upload and share project files securely with your entire team.',
            icon: <Share2 className="text-accent-pink" size={24} />,
            img: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?q=80&w=2080&auto=format&fit=crop',
        },
        {
            title: 'Team Sync',
            description: 'Keep your team aligned with real-time updates and seamless communication.',
            icon: <RefreshCw className="text-accent-peach" size={24} />,
            img: 'https://images.unsplash.com/photo-1522071823916-11f24d787943?q=80&w=2070&auto=format&fit=crop',
        },
        {
            title: 'Time Tracker',
            description: 'Log work hours directly within the platform to manage projects effectively.',
            icon: <Clock className="text-accent-orange" size={24} />,
            img: 'https://images.unsplash.com/photo-1495364141860-b0d03eccd065?q=80&w=2076&auto=format&fit=crop',
        },
        {
            title: 'Task Tags',
            description: 'Organize tasks with editable tags for quick filtering and better organization.',
            icon: <Tag className="text-primary" size={24} />,
            img: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2072&auto=format&fit=crop',
        },
    ];

    return (
        <section className="py-24 bg-surface-muted">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">Product Overview</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                        Simplify Task Management with Powerful Features
                    </h2>
                    <p className="text-lg text-secondary">
                        Discover features designed to simplify workflows, boost productivity, and improve team collaboration seamlessly.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((f, i) => (
                        <div key={i} className="group p-2 rounded-[2.5rem] bg-white border border-border flex flex-col items-stretch overflow-hidden card-hover">
                            <div className="p-10 pb-6 flex flex-col gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-surface-muted border border-border-light flex items-center justify-center">
                                        {f.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary">{f.title}</h3>
                                </div>
                                <p className="text-secondary leading-relaxed font-medium">
                                    {f.description}
                                </p>
                            </div>
                            <div className="flex-1 px-4 pb-4">
                                <div className="w-full h-64 rounded-3xl overflow-hidden bg-surface-muted">
                                    <img src={f.img} alt={f.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductOverview;
