import React from 'react';
import { Calendar, Layout, Users, Bell } from 'lucide-react';

const FeaturesGrid = () => {
    const features = [
        {
            title: 'Timeline View',
            description: 'Visualize tasks and deadlines at a glance with our intuitive timeline.',
            icon: <Calendar className="text-accent-pink" size={24} />,
            bg: 'bg-accent-pink/5',
        },
        {
            title: 'Project Management',
            description: 'Manage projects with priorities, due dates, and custom workflows.',
            icon: <Layout className="text-accent-peach" size={24} />,
            bg: 'bg-accent-peach/5',
        },
        {
            title: 'Collaboration',
            description: 'Connect through task comments, updates, and shared files easily.',
            icon: <Users className="text-accent-orange" size={24} />,
            bg: 'bg-accent-orange/5',
        },
        {
            title: 'Notifications',
            description: 'Stay updated with smart alerts for key changes and deadlines.',
            icon: <Bell className="text-primary" size={24} />,
            bg: 'bg-primary/5',
        },
    ];

    return (
        <section id="features" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                        All Your Tasks, Organized Effortlessly
                    </h2>
                    <p className="text-lg text-secondary">
                        Discover features designed to simplify workflows, boost productivity, and improve team collaboration seamlessly.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`p-8 rounded-3xl border border-border-light card-hover bg-white flex flex-col items-start gap-4 h-full`}
                        >
                            <div className={`w-12 h-12 rounded-2xl ${feature.bg} flex items-center justify-center`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                            <p className="text-secondary leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;
