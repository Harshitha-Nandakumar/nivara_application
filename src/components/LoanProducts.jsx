import React from 'react';
import { motion } from 'framer-motion';
import { Home, Percent, TrendingUp, Anchor, Landmark, Briefcase } from 'lucide-react';

const products = [
    {
        icon: Home,
        title: "Home Loan",
        rate: "8.35%",
        desc: "For ready-to-move, under construction, or plot purchase."
    },
    {
        icon: Landmark,
        title: "Loan Against Property",
        rate: "9.50%",
        desc: "Unlock the value of your property for personal or business needs."
    },
    {
        icon: TrendingUp,
        title: "Balance Transfer",
        rate: "8.50%",
        desc: "Transfer your existing loan to Nivara for lower EMI & interest."
    },
    {
        icon: Briefcase,
        title: "Self-Construction Loan",
        rate: "8.75%",
        desc: "Build your home on your own land with flexible tranches."
    }
];

const LoanProducts = () => {
    return (
        <section className="py-20 bg-soft-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Loan Products</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Tailored financial solutions to meet every Indian family's housing needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
                        >
                            <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center text-nivara-red mb-6 group-hover:scale-110 transition-transform duration-300">
                                <product.icon className="w-7 h-7" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h3>
                            <p className="text-gray-500 text-sm mb-4">{product.desc}</p>

                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                <div>
                                    <span className="text-xs text-gray-400 uppercase font-semibold">Starts @</span>
                                    <p className="text-lg font-bold text-gray-800">{product.rate} <span className="text-xs font-normal text-gray-400">p.a.</span></p>
                                </div>
                                <button className="text-nivara-red font-semibold text-sm hover:underline">Apply</button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LoanProducts;
