import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FileText, ChevronRight, ArrowLeft, Gavel, Scale, AlertCircle } from 'lucide-react';

const Terms = () => {
    const sections = [
        {
            id: 1,
            title: 'Acceptance of Terms',
            icon: <Scale className="text-blue-600" size={24} />,
            content: 'By accessing and using this website (mohitkoli.info), you explicitly accept and agree to be bound by the terms and provisions of this agreement and any guidelines or rules applicable to such services.',
        },
        {
            id: 2,
            title: 'Use License',
            icon: <FileText className="text-indigo-600" size={24} />,
            content: "Permission is granted to temporarily download one copy of the materials (information or software) on Mohit Koli's website for personal, non-commercial transitory viewing only. This is a license, not a transfer of title.",
        },
        {
            id: 3,
            title: 'Disclaimer',
            icon: <AlertCircle className="text-amber-600" size={24} />,
            content: "The materials on Mohit Koli's website are provided 'as is'. Mohit Koli makes no warranties, expressed or implied, and hereby disclaims all other warranties including merchantability, fitness for a particular purpose, or non-infringement.",
        },
        {
            id: 4,
            title: 'Limitations',
            icon: <Gavel className="text-purple-600" size={24} />,
            content: "In no event shall Mohit Koli or its suppliers be liable for any damages (including loss of data or profit) arising out of the use or inability to use the materials, even if notified orally or in writing of the possibility of such damage.",
        }
    ];

    return (
        <>
            <Helmet>
                <title>Terms of Service - Mohit Koli</title>
                <meta name="description" content="Terms of Service for mohitkoli.info. Learn about the rules for using this website." />
            </Helmet>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-32">
                {/* Breadcrumb */}
                <nav className="mb-12 flex items-center gap-2 text-sm font-bold text-gray-500">
                    <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900">Terms of Service</span>
                </nav>

                {/* Page Header */}
                <header className="mb-16">
                    <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">Terms of Service</h1>
                    <p className="text-lg text-gray-500 font-medium">Agreement for users of Mohit Koli's platform. Last updated: Nov 2025.</p>
                </header>

                {/* Content Flow */}
                <div className="space-y-8">
                    {sections.map(section => (
                        <div key={section.id} className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 group">
                            <div className="flex items-start gap-6">
                                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                                    {section.icon}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">
                                        {section.id}. {section.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed text-lg">
                                        {section.content}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Contact Support Section */}
                    <div className="bg-blue-600 rounded-3xl p-10 text-white mt-12 overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <FileText size={120} />
                        </div>
                        <h3 className="text-2xl font-black mb-4 relative z-10">Have questions about our terms?</h3>
                        <p className="text-blue-100 text-lg mb-8 max-w-xl relative z-10">
                            If you need clarification on any aspect of these terms, please contact me directly at contact@mohitkoli.info.
                        </p>
                        <a href="mailto:contact@mohitkoli.info" className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-colors relative z-10">
                            Contact Legal Support
                            <ChevronRight size={18} />
                        </a>
                    </div>
                </div>

                {/* Footer Navigation */}
                <div className="mt-16 text-center">
                    <Link to="/" className="inline-flex items-center gap-2 text-gray-400 font-bold hover:text-blue-600 transition-all px-8 py-3 rounded-2xl">
                        <ArrowLeft size={18} />
                        Return to Website
                    </Link>
                </div>
            </main>
        </>
    );
};

export default Terms;
