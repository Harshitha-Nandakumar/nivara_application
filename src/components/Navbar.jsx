import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, ChevronDown, MapPin,
  Info, Target, Flag, Users, UserCheck, Shield, FileText,
  Home, Construction, Layers, Hammer, RefreshCw, Key,
  TrendingUp, FileSpreadsheet, Calculator, MessageSquare, Download,
  Building2, File, Newspaper, BookOpen, Image, Building
} from "lucide-react";

const Navbar = ({ onAboutClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navLinks = [
    { name: "Home", icon: Home },
    {
      name: "About Us",
      subItems: [
        { title: "About Us", action: "ABOUT", icon: Info },
        { title: "Vision & Mission", icon: Target },
        { title: "Objectives & Core Values", icon: Flag },
        { title: "Board Of Directors", icon: Users },
        { title: "Management Team", icon: UserCheck },
        { title: "Privacy", icon: Shield },
        { title: "Policy", icon: FileText }
      ]
    },
    {
      name: "Products",
      subItems: [
        { title: "Home Loan for Purchase", icon: Home },
        { title: "Loan for Construction", icon: Construction },
        { title: "Composite Home Loan", icon: Layers },
        { title: "Loan for Improvement & Extension", icon: Hammer },
        { title: "Balance Transfer", icon: RefreshCw },
        { title: "Refinance Loan", icon: Key }
      ]
    },
    { name: "Investors Relation" },
    {
      name: "Customer Centre",
      subItems: [
        { title: "E-NACH Mandate", icon: FileSpreadsheet },
        { title: "Interest Rate", icon: TrendingUp },
        { title: "Download", icon: Download },
        { title: "Calculator", icon: Calculator },
        { title: "FAQs", icon: MessageSquare }
      ]
    },
    {
      name: "Media",
      subItems: [
        { title: "Press Release", icon: Newspaper },
        { title: "Blog", icon: BookOpen },
        { title: "Gallery", icon: Image }
      ]
    },
    { name: "Career" },
    {
      name: "Contact Us",
      subItems: [
        { title: "Branch", icon: MapPin },
        { title: "Offices", icon: Building }
      ]
    }
  ];

  return (
    <nav className="fixed w-full z-50 bg-white shadow-sm">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          <h1 className="text-3xl font-bold text-nivara-red">Nivara</h1>

          {/* Desktop */}
          <div className="hidden lg:flex space-x-6">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="uppercase text-xs font-semibold tracking-wider text-gray-700 hover:text-nivara-red flex items-center py-5">
                  {link.name}
                  {link.subItems && <ChevronDown className="ml-1 w-3 h-3" />}
                </button>

                {link.subItems && activeDropdown === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-full left-0 bg-white shadow-xl rounded-xl w-72 p-4"
                  >
                    {link.subItems.map((item) => (
                      <button
                        key={item.title}
                        onClick={() => {
                          if (item.action === "ABOUT") {
                            onAboutClick();
                            setActiveDropdown(null);
                          }
                        }}
                        className="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-red-50 hover:text-nivara-red rounded-lg"
                      >
                        {item.icon && <item.icon className="w-4 h-4 mr-3" />}
                        {item.title}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <button className="hidden xl:block bg-nivara-red text-white px-6 py-2 rounded-full text-sm font-semibold">
            Apply Now
          </button>

          {/* Mobile */}
          <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
