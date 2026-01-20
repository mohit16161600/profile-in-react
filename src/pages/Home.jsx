import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Terminal, Database, Layout as LayoutIcon, Download } from 'lucide-react';
import About from '../components/About';
import Qualifications from '../components/Qualifications';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import { Shield, Smartphone, Globe, Cloud, Zap, BarChart, Award } from 'lucide-react';

const Services = () => {
    const services = [
        {
            title: 'Web Development',
            desc: 'High-performance, scalable web applications built with modern frameworks like React and Node.js.',
            icon: <Globe className="text-blue-600" size={32} />
        },
        {
            title: 'Backend Systems',
            desc: 'Robust API architectures and database management using PHP, Laravel, and MySQL.',
            icon: <Cloud className="text-indigo-600" size={32} />
        },
        {
            title: 'Mobile Solutions',
            desc: 'Responsive, mobile-first designs ensure your application looks great on all devices.',
            icon: <Smartphone className="text-purple-600" size={32} />
        },
        {
            title: 'Performance Audit',
            desc: 'Optimizing existing codebases for lighthouse scores, speed, and efficiency.',
            icon: <Zap className="text-amber-600" size={32} />
        },
        {
            title: 'Security & SEO',
            desc: 'Implementing industry-standard security protocols and SEO best practices.',
            icon: <Shield className="text-emerald-600" size={32} />
        },
        {
            title: 'Digital Strategy',
            desc: 'Technical consulting to align your business goals with the right technology stack.',
            icon: <BarChart className="text-rose-600" size={32} />
        }
    ];

    return (
        <section id="services" className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Technical Services</h2>
                    <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full mb-8"></div>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Providing end-to-end technical expertise to bring your vision to life with precision and scale.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <div key={idx} className="p-10 rounded-[32px] bg-gray-50 border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-300 group">
                            <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm group-hover:scale-110 transition-transform">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Hero = () => (
    <section className="relative min-h-screen flex items-center bg-gray-50 overflow-hidden pt-20" role="banner">
        {/* Background Decor -> Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse delay-700"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Text Content */}
                <div className="order-2 lg:order-1 text-center lg:text-left">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
                        <span className="flex h-2 w-2 relative mr-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Available for New Projects
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
                        Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Digital
                            Scale</span><br /> & Performance.
                    </h1>

                    <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                        I'm <strong className="text-gray-900">Mohit Koli</strong>, a Senior Full Stack Developer tailored for complex
                        web ecosystems. I architect scalable solutions using React, Node.js, and Cloud Infrastructure.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <a href="#projects"
                            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:scale-105 transition-all duration-300 flex items-center justify-center">
                            View Featured Work
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </a>
                        <a href="#contact"
                            className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 flex items-center justify-center">
                            Let's Talk
                        </a>
                    </div>

                    <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-gray-500 text-sm font-medium">
                        <div className="flex items-center">
                            <span className="w-5 h-5 mr-2 text-green-500">✓</span> 2+ Years Exp
                        </div>
                        <div className="flex items-center">
                            <span className="w-5 h-5 mr-2 text-green-500">✓</span> 20+ Projects
                        </div>
                        <div className="flex items-center">
                            <span className="w-5 h-5 mr-2 text-green-500">✓</span> Rated 5/5
                        </div>
                    </div>
                </div>

                {/* Image Content */}
                <div className="order-1 lg:order-2 flex justify-center relative">
                    <div className="relative w-80 h-80 md:w-96 md:h-96">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full opacity-10 blur-2xl transform scale-110"></div>
                        <div className="relative w-full h-full rounded-full border-8 border-white shadow-2xl overflow-hidden z-10 transition-transform hover:scale-105 duration-500">
                            <img src="/assets/mohit-koli-profile-photo.jpg" alt="Mohit Koli" className="w-full h-full object-cover" />
                        </div>

                        {/* Floating Badges */}
                        <div className="absolute top-10 -right-4 bg-white p-3 rounded-xl shadow-xl z-20 flex items-center gap-3 animate-bounce shadow-blue-100">
                            <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                                <Terminal size={24} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Stack</p>
                                <p className="font-bold text-gray-800">React & Node</p>
                            </div>
                        </div>

                        <div className="absolute bottom-10 -left-4 bg-white p-3 rounded-xl shadow-xl z-20 flex items-center gap-3 animate-bounce shadow-indigo-100">
                            <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                                <Award size={24} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Status</p>
                                <p className="font-bold text-gray-800">Verified Pro</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Home = () => {
    return (
        <>
            <Helmet>
                <title>Mohit Koli - Top Web Developer & Professional Developer Portfolio</title>
                <meta name="description" content="Mohit Koli is a top Web Developer specializing in React, PHP, and Laravel. View portfolio and projects at mohitkoli.info" />
            </Helmet>

            <Hero />
            <About />
            <Services />
            <Qualifications />
            <Experience />
            <Skills />
            <Projects />
            <Contact />
        </>
    );
};

export default Home;
