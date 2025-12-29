import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Building2, TrendingUp, Users, ShieldCheck, History } from 'lucide-react';

const AboutUs = () => {
    return (
        <section className="py-24 bg-white font-poppins relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-red-50/50 -skew-x-12 transform translate-x-20 z-0 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gray-50 rounded-full blur-3xl opacity-50 z-0"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-sm font-bold text-nivara-red uppercase tracking-widest mb-2">Our Story</h2>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-poppins leading-tight">
                            The Genesis of <br className="hidden md:block" /> <span className="text-nivara-red">Nivara Home Finance</span>
                        </h1>
                        <div className="w-24 h-1 bg-nivara-red mx-auto rounded-full"></div>
                    </motion.div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">

                    {/* Left Column: Text Content */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border-l-4 border-nivara-red shadow-sm hover:shadow-md transition-shadow"
                        >
                            <p className="text-gray-700 leading-relaxed text-lg italic font-medium">
                                "It all started over a telephonic conversation between two veterans during the Spring of 2014..."
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <p className="text-gray-600 leading-relaxed text-base mb-6">
                                The genesis of Nivara Home Finance Limited is traced to <span className="font-bold text-gray-900">C V Rao</span> and <span className="font-bold text-gray-900">Sunil Rohokale</span>, professional colleagues for two decades. Driven by a shared passion to create a well-respected organization in affordable housing finance, Nivara Home Finance Limited was born.
                            </p>
                            <p className="text-gray-600 leading-relaxed text-base">
                                <span className="text-nivara-red font-bold">“Nivara”</span> – rooted in the Sanskrit verb (Ni + Vru), means to shelter or haven. We believe a home not only protects but nurtures the sound overall development of mankind.
                            </p>
                        </motion.div>
                    </div>

                    {/* Right Column: Key Stats / Founders Concept */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="relative"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="bg-red-50 p-6 rounded-2xl md:translate-y-12">
                                <Users className="w-10 h-10 text-nivara-red mb-4" />
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Leadership</h3>
                                <p className="text-sm text-gray-600">Founded by veterans with decades of rich experience in housing finance.</p>
                            </div>
                            <div className="bg-white border border-red-50 shadow-xl p-6 rounded-2xl">
                                <History className="w-10 h-10 text-nivara-red mb-4" />
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Est. 2014</h3>
                                <p className="text-sm text-gray-600">Incorporated with the goal to serve the informal sector of urban India.</p>
                            </div>
                            <div className="bg-white border border-red-50 shadow-xl p-6 rounded-2xl md:translate-y-12">
                                <ShieldCheck className="w-10 h-10 text-nivara-red mb-4" />
                                <h3 className="text-xl font-bold text-gray-900 mb-2">NHB Registered</h3>
                                <p className="text-sm text-gray-600">Commenced operations in Oct 2015 after obtaining NHB registration.</p>
                            </div>
                            <div className="bg-red-50 p-6 rounded-2xl">
                                <Building2 className="w-10 h-10 text-nivara-red mb-4" />
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Strong Presence</h3>
                                <p className="text-sm text-gray-600">Headquartered in Bengaluru with 78 branches across 5 states.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Section: Vision/Corporate Governance */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-nivara-red opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                    <Quote className="w-12 h-12 text-nivara-red mx-auto mb-6 opacity-80" />
                    <h3 className="text-2xl md:text-3xl font-bold mb-6">Empowering Mankind Through Shelter</h3>
                    <p className="max-w-3xl mx-auto text-gray-300 leading-relaxed text-lg mb-8">
                        "Nivara Home Finance Ltd. has been created with an intention to provide home loans and participate in the overall development of mankind. Driven by strong values and compliance to the highest standards of Corporate Governance."
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium backdrop-blur-sm border border-white/20">5 States</span>
                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium backdrop-blur-sm border border-white/20">78 Branches</span>
                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium backdrop-blur-sm border border-white/20">Affordable Housing</span>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default AboutUs;
