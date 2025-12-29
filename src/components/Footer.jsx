import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-6">Nivara</h2>
                        <p className="text-gray-400 mb-6">
                            Empowering Indian families with affordable housing finance solutions since 2014.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-nivara-red transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-nivara-red transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-nivara-red transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-nivara-red transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#" className="hover:text-nivara-red transition-colors">Home</a></li>
                            <li><a href="#" className="hover:text-nivara-red transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-nivara-red transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-nivara-red transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-nivara-red transition-colors">Branch Locator</a></li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Our Products</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#" className="hover:text-nivara-red transition-colors">Home Loan</a></li>
                            <li><a href="#" className="hover:text-nivara-red transition-colors">Loan Against Property</a></li>
                            <li><a href="#" className="hover:text-nivara-red transition-colors">Self Construction Loan</a></li>
                            <li><a href="#" className="hover:text-nivara-red transition-colors">Balance Transfer</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Contact Us</h3>
                        <div className="space-y-4 text-gray-400">
                            <div className="flex items-start">
                                <MapPin className="w-5 h-5 mr-3 mt-1 text-nivara-red" />
                                <p>2nd Floor, Nivara House, Koramangala, Bangalore - 560034</p>
                            </div>
                            <div className="flex items-center">
                                <Phone className="w-5 h-5 mr-3 text-nivara-red" />
                                <p>1800-420-5555</p>
                            </div>
                            <div className="flex items-center">
                                <Mail className="w-5 h-5 mr-3 text-nivara-red" />
                                <p>support@nivarahousing.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Nivara Home Finance Ltd. All rights reserved.</p>
                </div>
            </motion.div>
        </footer>
    );
};

export default Footer;
