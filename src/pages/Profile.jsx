import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Instagram, Youtube, ArrowLeft, ExternalLink, Code, Camera, Bike } from 'lucide-react';

const Profile = () => {
    const socialLinks = [
        {
            name: 'Rides with Mohit',
            subtitle: 'My YouTube Channel',
            url: 'https://www.youtube.com/@rideswithmohit',
            icon: <Youtube className="text-red-600" size={28} />,
            color: 'bg-red-50',
            hover: 'hover:border-red-200'
        },
        {
            name: 'Instagram',
            subtitle: '@mohit12162',
            url: 'https://www.instagram.com/mohit12162/',
            icon: <Instagram className="text-pink-600" size={28} />,
            color: 'bg-pink-50',
            hover: 'hover:border-pink-200'
        },
        {
            name: 'LinkedIn',
            subtitle: 'Professional Network',
            url: 'https://www.linkedin.com/in/mohit-koli-b47260213/',
            icon: <Linkedin className="text-blue-600" size={28} />,
            color: 'bg-blue-50',
            hover: 'hover:border-blue-200'
        },
        {
            name: 'GitHub',
            subtitle: 'Code Repositories',
            url: 'https://github.com/mohit16161600',
            icon: <Github className="text-gray-900" size={28} />,
            color: 'bg-gray-100',
            hover: 'hover:border-gray-300'
        }
    ];

    const galleryImages = [
        { src: '/assets/mohit-koli-developer-life-1.jpg', alt: 'Developer Life', category: 'Dev' },
        { src: '/assets/mohit-koli-tech-creator-2.jpg', alt: 'Tech Creator', category: 'Creator' },
        { src: '/assets/mohit-koli-coding-setup-3.jpg', alt: 'Coding Setup', category: 'Dev' },
        { src: '/assets/mohit-koli-lifestyle-6.jpg', alt: 'Lifestyle', category: 'Life' },
        { src: '/assets/mohit-koli-programmer-7.jpg', alt: 'Programmer', category: 'Dev' },
        { src: '/assets/mohit-koli-web-design-8.jpg', alt: 'Design', category: 'Design' },
        { src: '/assets/mohit-koli-software-engineer-9.jpg', alt: 'Software Engineer', category: 'Dev' },
        { src: '/assets/mohit-koli-vlogger-10.jpg', alt: 'Vlogger', category: 'Life' },
    ];

    return (
        <>
            <Helmet>
                <title>Mohit Koli - Profile & Social Links</title>
                <meta name="description" content="Connect with Mohit Koli across social media. Senior Web Developer and Content Creator." />
            </Helmet>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-12 px-4 shadow-inner">
                <main className="max-w-4xl mx-auto">
                    {/* Back Button */}
                    <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold mb-12 transition-colors">
                        <ArrowLeft size={18} />
                        Back to Site
                    </Link>

                    {/* Hero Profile Card */}
                    <div className="bg-white/80 backdrop-blur-xl rounded-[40px] shadow-2xl border border-white p-12 text-center mb-16 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>

                        <div className="relative w-48 h-48 mx-auto mb-8">
                            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
                            <img
                                src="/assets/mohit-koli-profile-photo.jpg"
                                alt="Mohit Koli"
                                className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-xl transform transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Mohit Koli</h1>
                        <p className="text-xl text-blue-600 font-bold mb-8 italic">Senior Web Developer & Creator</p>

                        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
                            Developing high-impact digital solutions by day, exploring the world through my lens by night.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/#contact" className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:scale-105 transition-all">
                                Collaborate Now
                            </Link>
                            <Link to="/blogs" className="px-8 py-4 bg-white text-gray-700 rounded-2xl font-bold shadow-md border border-gray-100 hover:bg-gray-50 hover:scale-105 transition-all">
                                Read My Blog
                            </Link>
                        </div>
                    </div>

                    {/* Social Links Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                        {socialLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center gap-6 p-6 bg-white rounded-3xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] ${link.hover} group`}
                            >
                                <div className={`w-16 h-16 rounded-2xl ${link.color} flex items-center justify-center shrink-0`}>
                                    {link.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-black text-gray-900 leading-tight">{link.name}</h3>
                                    <p className="text-sm text-gray-500 font-medium">{link.subtitle}</p>
                                </div>
                                <ExternalLink size={20} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
                            </a>
                        ))}
                    </div>

                    {/* Mini Gallery */}
                    <section>
                        <div className="flex items-center justify-between mb-10">
                            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Lens & Logic</h2>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                                    <Code size={14} /> Dev
                                </div>
                                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                                    <Bike size={14} /> Life
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {galleryImages.map((img, idx) => (
                                <div key={idx} className="aspect-square rounded-[30px] overflow-hidden bg-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative">
                                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="absolute bottom-4 left-4 text-white text-xs font-bold">{img.category} // {img.alt}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
};

export default Profile;
