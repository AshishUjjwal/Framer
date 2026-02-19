import React from 'react';

const About = () => {
    const stats = [
        { label: 'Downloads', value: '65k+' },
        { label: 'Active Users', value: '24k+' },
        { label: 'Client Satisfaction', value: '98%' },
    ];

    return (
        <section id="about" className="py-24 bg-surface-muted overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-20">
                    {/* Left Side: Visual/Stats */}
                    <div className="lg:w-1/2 grid grid-cols-2 gap-6 relative">
                        {/* Stats Cards */}
                        <div className="col-span-1 p-8 rounded-3xl bg-accent-pink/10 border border-accent-pink/20 flex flex-col gap-2 mt-8 animate-in fade-in slide-in-from-left duration-700">
                            <span className="text-4xl font-black text-primary">{stats[0].value}</span>
                            <span className="text-xs font-bold uppercase tracking-widest text-secondary">{stats[0].label}</span>
                        </div>

                        <div className="col-span-1 p-8 rounded-3xl bg-accent-peach/10 border border-accent-peach/20 flex flex-col gap-2 animate-in fade-in slide-in-from-right duration-700">
                            <span className="text-4xl font-black text-primary">{stats[1].value}</span>
                            <span className="text-xs font-bold uppercase tracking-widest text-secondary">{stats[1].label}</span>
                        </div>

                        <div className="col-span-2 p-10 rounded-3xl bg-white border border-border shadow-2xl shadow-black/5 flex items-center justify-between hover:scale-[1.02] transition-transform">
                            <div className="flex flex-col gap-2">
                                <span className="text-5xl font-black text-primary">{stats[2].value}</span>
                                <span className="text-sm font-bold uppercase tracking-widest text-secondary">{stats[2].label}</span>
                            </div>
                            <div className="w-16 h-16 rounded-full bg-accent-orange flex items-center justify-center text-white">
                                <span className="text-3xl font-black italic">!</span>
                            </div>
                        </div>

                        {/* Background Effects */}
                        <div className="absolute -top-10 -left-10 w-64 h-64 bg-accent-pink/20 rounded-full blur-3xl -z-10"></div>
                    </div>

                    {/* Right Side: Content */}
                    <div className="lg:w-1/2">
                        <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">About Us</p>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                            The Journey <br /> Behind Prismo
                        </h2>
                        <p className="text-lg text-secondary mb-8 leading-relaxed">
                            At Prismo, we believe in empowering teams with intuitive task management solutions. Our platform is designed to optimize workflows, enhance collaboration, and drive success.
                        </p>
                        <p className="text-lg text-secondary mb-10 leading-relaxed">
                            Helping businesses stay organized and efficient, no matter their size or industry. We're on a mission to simplify the way you work.
                        </p>

                        <div className="flex flex-wrap items-center gap-6">
                            <button className="px-8 py-4 rounded-full font-bold btn-primary">
                                Contact Us
                            </button>
                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                            <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                        </div>
                                    ))}
                                </div>
                                <span className="text-sm font-bold text-primary">4.9 Average user rating</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
