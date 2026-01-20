import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    const navLinks = [
        { name: 'About', href: isHome ? '#about' : '/#about' },
        { name: 'Qualification', href: isHome ? '#qualification' : '/#qualification' },
        { name: 'Experience', href: isHome ? '#experience' : '/#experience' },
        { name: 'Skills', href: isHome ? '#skills' : '/#skills' },
        { name: 'Projects', href: isHome ? '#projects' : '/#projects' },
        { name: 'Contact', href: isHome ? '#contact' : '/#contact' },
        { name: 'Blog', href: '/blogs', isRoute: true },
    ];

    const closeDrawer = () => setIsOpen(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <>
            <header id="header-main" className="bg-white shadow-md sticky top-0 z-50" role="banner">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <Link to="/" className="text-xl font-bold text-blue-900" aria-label="Mohit Koli Home">
                        Mohit Koli
                    </Link>

                    {/* Desktop Menu */}
                    <nav className="hidden md:block" role="navigation" aria-label="Main navigation">
                        <ul className="flex space-x-6 text-sm font-medium">
                            {navLinks.map((link) => {
                                const isActive = link.isRoute ? location.pathname === link.href : false;
                                return (
                                    <li key={link.name}>
                                        {link.isRoute ? (
                                            <Link to={link.href} className={`transition ${isActive ? 'text-blue-600 font-bold' : 'text-gray-600 hover:text-blue-700'}`}>
                                                {link.name}
                                            </Link>
                                        ) : (
                                            <a href={link.href} className="text-gray-600 hover:text-blue-700 transition">
                                                {link.name}
                                            </a>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setIsOpen(true)}
                        className="md:hidden flex flex-col space-y-1.5 focus:outline-none"
                        aria-expanded={isOpen}
                        aria-label="Open menu"
                    >
                        <span className="w-6 h-0.5 bg-gray-800"></span>
                        <span className="w-6 h-0.5 bg-gray-800"></span>
                        <span className="w-6 h-0.5 bg-gray-800"></span>
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ease-in-out z-40 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={closeDrawer}
            ></div>

            {/* Mobile Drawer */}
            <nav
                className={`fixed right-0 top-0 h-full w-72 max-w-[85vw] bg-white shadow-lg z-50 transition-transform duration-300 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
                role="navigation"
            >
                <div className="px-6 py-4 flex items-center justify-between border-b">
                    <span className="text-base font-semibold">Menu</span>
                    <button
                        onClick={closeDrawer}
                        className="p-2 rounded hover:bg-gray-100"
                        aria-label="Close menu"
                    >
                        <X size={20} />
                    </button>
                </div>
                <ul className="flex flex-col space-y-3 px-6 py-4 text-sm font-medium" role="menu">
                    {navLinks.map((link) => {
                        const isActive = link.isRoute ? location.pathname === link.href : false;
                        return (
                            <li key={link.name}>
                                {link.isRoute ? (
                                    <Link
                                        to={link.href}
                                        className={`block py-2 transition ${isActive ? 'text-blue-600 font-bold' : 'hover:text-blue-700'}`}
                                        onClick={closeDrawer}
                                        role="menuitem"
                                    >
                                        {link.name}
                                    </Link>
                                ) : (
                                    <a
                                        href={link.href}
                                        className="hover:text-blue-700 block py-2"
                                        onClick={closeDrawer}
                                        role="menuitem"
                                    >
                                        {link.name}
                                    </a>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </>
    );
};

export default Navbar;
