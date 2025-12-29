import React from 'react';
import { motion } from 'framer-motion';
import { Tag, Clock, ArrowRight } from 'lucide-react';

const offers = [
    {
        id: 1,
        title: "New Year Special Rate",
        description: "Get Home Loans starting at just 8.35% p.a.* Limited period offer.",
        color: "bg-red-50 border-red-100",
        iconColor: "text-red-500",
        validTill: "31st Jan"
    },
    {
        id: 2,
        title: "Zero Processing Fee",
        description: "Apply for a Balance Transfer this month and enjoy 100% waiver.",
        color: "bg-orange-50 border-orange-100",
        iconColor: "text-orange-500",
        validTill: "15th Jan"
    },
    {
        id: 3,
        title: "Pradhan Mantri Awas Yojana",
        description: "Avail subsidy up to ₹2.67 Lakhs* under PMAY scheme.",
        color: "bg-rose-50 border-rose-100",
        iconColor: "text-rose-500",
        validTill: "Ongoing"
    }
];

const CampaignBanner = () => {
    return (
        <div className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-10">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center"
                    >
                        <Tag className="w-7 h-7 text-nivara-red mr-3" />
                        Exclusive Offers
                    </motion.h2>
                    <a href="#" className="hidden md:flex text-nivara-red font-semibold items-center hover:underline bg-red-50 px-4 py-2 rounded-full transition-colors">
                        View All Offers <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {offers.map((offer, index) => (
                        <motion.div
                            key={offer.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -5 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`relative overflow-hidden rounded-3xl p-8 border ${offer.color} group hover:shadow-lg transition-all duration-300`}
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="bg-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm text-gray-600 flex items-center uppercase tracking-wide">
                                    <Clock className="w-3 h-3 mr-1.5" /> {offer.validTill}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-nivara-red transition-colors">{offer.title}</h3>
                            <p className="text-gray-600 text-sm mb-8 leading-relaxed font-medium">
                                {offer.description}
                            </p>

                            <button className="w-full bg-white text-gray-900 border border-gray-200 font-bold py-3.5 rounded-xl hover:bg-nivara-red hover:text-white hover:border-transparent transition-all duration-300 text-sm shadow-sm flex items-center justify-center">
                                Claim Offer <ArrowRight className="w-4 h-4 ml-2" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CampaignBanner;
