import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16 font-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link to="/" className="text-2xl font-bold text-white tracking-tight flex items-center">
                            Mohit<span className="text-blue-500">Koli</span>.
                        </Link>
                        <p className="text-sm leading-relaxed text-gray-400">
                            Senior Full Stack Developer specializing in building high-performance, scalable web applications. Committed
                            to clean code and exceptional user experiences.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://github.com/mohit16161600" target="_blank" rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <Github size={20} />
                            </a>
                            <a href="https://www.linkedin.com/in/mohit-koli-b47260213" target="_blank" rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <Linkedin size={20} />
                            </a>
                            <a href="https://x.com/mohitko86979490" target="_blank" rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Explore</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a href="/#about" className="hover:text-blue-500 transition-colors">About</a></li>
                            <li><a href="/#services" className="hover:text-blue-500 transition-colors">Services</a></li>
                            <li><a href="/#projects" className="hover:text-blue-500 transition-colors">Projects</a></li>
                            <li>
                                <Link to="/blogs" className="hover:text-blue-500 transition-colors flex items-center">
                                    Blog <span className="bg-blue-600 text-white text-[10px] px-1.5 rounded ml-2">New</span>
                                </Link>
                            </li>
                            <li><Link to="/profile" className="hover:text-blue-500 transition-colors">My Profile</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Legal</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/privacy-policy" className="hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-blue-500 transition-colors">Terms of Service</Link></li>
                            <li><a href="/sitemap.xml" className="hover:text-blue-500 transition-colors">Sitemap</a></li>
                        </ul>
                    </div>

                    {/* Contact Short */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start">
                                <Mail size={16} className="mr-3 text-blue-500 mt-0.5" />
                                <a href="mailto:contact@mohitkoli.info"
                                    className="hover:text-white transition-colors">contact@mohitkoli.info</a>
                            </li>
                            <li className="flex items-start">
                                <Phone size={16} className="mr-3 text-blue-500 mt-0.5" />
                                <a href="tel:+918383868837" class="hover:text-white transition-colors">+91 8383868837</a>
                            </li>
                            <li className="flex items-start">
                                <MapPin size={16} className="mr-3 text-blue-500 mt-0.5" />
                                <span>New Delhi, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div
                    className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Mohit Koli. All rights reserved.</p>
                    <p className="mt-4 md:mt-0">Designed & Built with <span className="text-red-500">♥</span> by Mohit Koli</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
