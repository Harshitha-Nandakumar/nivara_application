import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, CheckCircle } from 'lucide-react';

const Hero = () => {
    const [mobileNumber, setMobileNumber] = useState('');

    return (
        <div className="relative h-screen min-h-[800px] overflow-hidden flex items-center justify-end px-4 lg:px-8 bg-gray-900">
            {/* Background Image with Zoom Effect */}
            <motion.div
                className="absolute inset-0 z-0 bg-cover bg-center lg:bg-left-top"
                style={{ backgroundImage: 'url(/hero_img.jpg)' }}
                animate={{
                    scale: [1, 1.15, 1],
                    x: [0, -30, 0]
                }}
                transition={{
                    duration: 15,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "reverse"
                }}
            >
                {/* Gradient Overlay to make text readable on the right */}
                <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-nivara-red/5 mix-blend-multiply"></div>
            </motion.div>

            {/* Content Card */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10 w-full max-w-[380px]"
            >
                <div className="bg-white/20 backdrop-blur-2xl rounded-[2rem] p-5 md:p-6 text-center shadow-2xl border border-white/30">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-tight font-poppins">
                        Your Dream Home, <br />
                        <span className="text-nivara-red">Made Possible.</span>
                    </h1>
                    <p className="text-sm text-gray-800 mb-6 font-medium">
                        Empowering Indian families with trusted home loan solutions.
                    </p>

                    <form className="mb-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex flex-col gap-3">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <span className="text-gray-600 font-bold text-sm">+91</span>
                                </div>
                                <input
                                    type="tel"
                                    placeholder="Enter Mobile Number"
                                    className="w-full pl-12 pr-4 py-2.5 bg-white/70 border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-nivara-red/30 focus:border-nivara-red transition-all font-semibold text-gray-800 placeholder-gray-500 text-sm"
                                    value={mobileNumber}
                                    onChange={(e) => setMobileNumber(e.target.value)}
                                    maxLength={10}
                                />
                            </div>
                            <button className="w-full bg-nivara-red text-white text-base font-bold py-2.5 px-6 rounded-xl hover:bg-red-800 transition-colors shadow-xl shadow-red-900/20 transform hover:-translate-y-0.5">
                                Apply for Home Loan
                            </button>
                        </div>
                    </form>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-3 gap-2 text-xs text-gray-800 font-semibold border-t border-gray-200/30 pt-4">
                        <div className="flex flex-col items-center gap-1.5 p-2 bg-white/30 rounded-xl">
                            <ShieldCheck className="w-4 h-4 text-green-700" />
                            <span>ISO Certified</span>
                        </div>
                        <div className="flex flex-col items-center gap-1.5 p-2 bg-white/30 rounded-xl">
                            <Users className="w-4 h-4 text-blue-700" />
                            <span>10k+ Families</span>
                        </div>
                        <div className="flex flex-col items-center gap-1.5 p-2 bg-white/30 rounded-xl">
                            <CheckCircle className="w-4 h-4 text-nivara-red" />
                            <span>NHB Reg.</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
export default Hero;
