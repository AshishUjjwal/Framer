import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-20">
                    {/* Left Side: Contact Info */}
                    <div className="lg:w-1/3">
                        <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">Contact</p>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                            We’d Love to <br /> Hear From You
                        </h2>
                        <p className="text-lg text-secondary mb-12">
                            Contact us for inquiries, support, or feedback. We're here to assist you every step of the way.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-surface-muted border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-1">Email Us</p>
                                    <p className="text-lg font-bold text-primary">hello@prismo.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-surface-muted border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-1">Call Us</p>
                                    <p className="text-lg font-bold text-primary">+00 0000 000 00</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-surface-muted border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-1">Office</p>
                                    <p className="text-lg font-bold text-primary">New York, NY 10001</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="lg:w-2/3">
                        <div className="p-10 md:p-16 rounded-[3rem] bg-surface-muted border border-border">
                            <h3 className="text-2xl font-bold text-primary mb-10">Send us your query</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-secondary ml-1">Name</label>
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            className="w-full px-6 py-4 rounded-2xl bg-white border border-border focus:border-primary outline-none font-medium text-primary transition-all"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-secondary ml-1">Subject</label>
                                        <input
                                            type="text"
                                            placeholder="Subject"
                                            className="w-full px-6 py-4 rounded-2xl bg-white border border-border focus:border-primary outline-none font-medium text-primary transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-secondary ml-1">E-Mail</label>
                                    <input
                                        type="email"
                                        placeholder="Your E-Mail"
                                        className="w-full px-6 py-4 rounded-2xl bg-white border border-border focus:border-primary outline-none font-medium text-primary transition-all"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-secondary ml-1">Message</label>
                                    <textarea
                                        rows="4"
                                        placeholder="Your Message"
                                        className="w-full px-6 py-4 rounded-2xl bg-white border border-border focus:border-primary outline-none font-medium text-primary transition-all resize-none"
                                    ></textarea>
                                </div>
                                <button type="submit" className="w-full py-5 rounded-2xl bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-black/10">
                                    Send Your Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
