import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, UserCheck, Clock } from 'lucide-react';

const features = [
    {
        icon: ShieldCheck,
        title: "100% Transparent",
        desc: "No hidden charges. Complete clarity on interest rates and processing fees."
    },
    {
        icon: Clock,
        title: "Quick Approval",
        desc: "Get your loan sanctioned in as little as 48 hours with minimal documentation."
    },
    {
        icon: UserCheck,
        title: "Expert Guidance",
        desc: "Dedicated relationship managers to guide you through every step."
    },
    {
        icon: Heart,
        title: "Customer First",
        desc: "Tailored solutions for informal income and self-employed individuals."
    }
];

const WhyNivara = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose Nivara?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            We go beyond just lending. We partner with you to make your dream home a reality.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                        >
                            <div className="w-14 h-14 bg-red-100/50 rounded-2xl flex items-center justify-center text-nivara-red mb-6 group-hover:scale-110 transition-transform duration-300">
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed font-medium text-sm">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyNivara;
