import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';  // Removed unused icons
import logo from "../assets/images/logo.svg";

const NavigationBar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    const navigationItems = [
        {
            title: 'Home',
            dropdown: [
                { title: 'Homepage V1', description: 'Modern landing page design', link: '#' },
                { title: 'Homepage V2', description: 'Creative portfolio layout', link: '#' },
                { title: 'Homepage V3', description: 'Corporate business style', link: '#' },
                { title: 'Homepage Dark', description: 'Dark theme variant', link: '#' },
            ]
        },
        {
            title: 'Pages',
            dropdown: [
                { title: 'About Us', description: 'Learn about our company', link: '#' },
                { title: 'Pricing', description: 'View our pricing plans', link: '#' },
                { title: 'Careers', description: 'Join our growing team', link: '#' },
                { title: 'FAQ', description: 'Frequently asked questions', link: '#' },
                { title: 'Team', description: 'Meet our experts', link: '#' },
                { title: 'Team Single', description: 'Individual team member', link: '#' },
                { title: 'Typography', description: 'Text styles and formats', link: '#' },
                { title: 'Error 404', description: 'Page not found', link: '#' },
            ]
        },
        {
            title: 'Services',
            dropdown: [
                { title: 'Web Development', description: 'Custom website solutions', link: '#' },
                { title: 'Mobile Apps', description: 'iOS and Android development', link: '#' },
                { title: 'Digital Marketing', description: 'SEO and social media', link: '#' },
                { title: 'UI/UX Design', description: 'User experience design', link: '#' },
                { title: 'Consulting', description: 'Technical consultation', link: '#' },
            ]
        },
        {
            title: 'Case Studies',
            dropdown: [
                { title: 'E-commerce Project', description: 'Online store development', link: '#' },
                { title: 'SaaS Platform', description: 'Cloud-based solution', link: '#' },
                { title: 'Mobile Application', description: 'Cross-platform app', link: '#' },
                { title: 'Corporate Website', description: 'Business website redesign', link: '#' },
                { title: 'Startup MVP', description: 'Minimum viable product', link: '#' },
            ]
        },
        {
            title: 'Blog',
            dropdown: [
                { title: 'Latest Posts', description: 'Recent blog articles', link: '#' },
                { title: 'Technology', description: 'Tech trends and insights', link: '#' },
                { title: 'Design', description: 'Design tips and tricks', link: '#' },
                { title: 'Business', description: 'Business strategies', link: '#' },
                { title: 'Tutorials', description: 'Step-by-step guides', link: '#' },
            ]
        }
    ];

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.dropdown-container')) {
                setActiveDropdown(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="bg-black shadow-lg relative z-50 border-b border-b-gray-800">
            <nav className="w-11/12 mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="flex-shrink-0 flex items-center w-1/2 md:w-2/3 lg:w-full">
                            <img src={logo} alt="Logo" />
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:block">
                        <div className="flex items-center space-x-1">
                            {navigationItems.map((item, index) => (
                                <div
                                    key={index}
                                    className="relative dropdown-container"
                                    onMouseEnter={() => setActiveDropdown(index)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <button className="flex items-center px-4 py-2 text-gray-300 hover:text-white transition-colors duration-200 rounded-md hover:bg-slate-800">
                                        {item.title}
                                        <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${activeDropdown === index ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Dropdown Menu */}
                                    {activeDropdown === index && (
                                        <div className="absolute top-full left-0 w-80 bg-gray-950 rounded-lg shadow-xl border border-gray-200 mt-1 py-2 z-50">
                                            {item.dropdown.map((dropdownItem, dropdownIndex) => (
                                                <a
                                                    key={dropdownIndex}
                                                    href={dropdownItem.link}
                                                    className="block px-4 py-3 hover:bg-gray-900 transition-colors duration-150"
                                                >
                                                    <div className="flex items-start">
                                                        <div className="flex-1">
                                                            <h4 className="text-sm font-semibold text-white mb-1">
                                                                {dropdownItem.title}
                                                            </h4>
                                                            <p className="text-xs text-white leading-relaxed">
                                                                {dropdownItem.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Contact Link (no dropdown) */}
                            <a
                                href="#contact"
                                className="flex items-center px-4 py-2 text-gray-300 hover:text-white transition-colors duration-200 rounded-md hover:bg-slate-800"
                            >
                                Contact
                            </a>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="hidden lg:flex items-center">
                        <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-full hover:from-cyan-600 hover:to-blue-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                            Get A Quote
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-300 hover:text-white focus:outline-none focus:text-white transition-colors duration-200"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden bg-slate-800 rounded-lg mt-2 shadow-lg border border-slate-700">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {navigationItems.map((item, index) => (
                                <div key={index} className="relative">
                                    <button
                                        onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
                                        className="w-full flex items-center justify-between px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-md transition-colors duration-200"
                                    >
                                        <div className="flex items-center">
                                            {item.title}
                                        </div>
                                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === index ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Mobile Dropdown */}
                                    {activeDropdown === index && (
                                        <div className="mt-1 bg-slate-700 rounded-md">
                                            {item.dropdown.map((dropdownItem, dropdownIndex) => (
                                                <a
                                                    key={dropdownIndex}
                                                    href={dropdownItem.link}
                                                    className="block px-6 py-2 text-sm text-gray-300 hover:text-white hover:bg-slate-600 transition-colors duration-150"
                                                >
                                                    {dropdownItem.title}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Mobile Contact Link */}
                            <a
                                href="#contact"
                                className="flex items-center px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-md transition-colors duration-200"
                            >
                                Contact
                            </a>

                            {/* Mobile CTA Button */}
                            <div className="pt-2">
                                <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-md hover:from-cyan-600 hover:to-blue-700 transition-all duration-200 font-medium">
                                    Get A Quote
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default NavigationBar;
