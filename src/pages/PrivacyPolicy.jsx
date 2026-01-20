import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, FileText, ChevronRight, User, ArrowLeft } from 'lucide-react';

const PrivacyPolicy = () => {
    return (
        <>
            <Helmet>
                <title>Privacy Policy - Mohit Koli</title>
                <meta name="description" content="Privacy Policy for mohitkoli.info. Learn how Mohit Koli protects your personal data." />
            </Helmet>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-32">
                {/* Breadcrumb */}
                <nav className="mb-12 flex items-center gap-2 text-sm font-semibold text-gray-500">
                    <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900">Privacy Policy</span>
                </nav>

                {/* Page Header */}
                <header className="mb-16 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold mb-6">
                        <Shield size={14} />
                        Data Protection Commitment
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Privacy Policy</h1>
                    <p className="text-lg text-gray-500 font-medium">Last Updated: November 20, 2025</p>
                </header>

                {/* Content Card */}
                <div className="bg-white rounded-3xl shadow-xl shadow-gray-100/50 border border-gray-100 p-8 md:p-12 prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-black prose-p:text-gray-600 prose-p:leading-relaxed prose-strong:text-gray-900">
                    <section className="mb-12">
                        <h2 className="text-2xl flex items-center gap-3 mb-6">
                            <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center text-sm">1</span>
                            Introduction
                        </h2>
                        <p>
                            Welcome to <strong>mohitkoli.info</strong>. This Privacy Policy explains how Mohit Koli collects, uses, discloses, and protects your personal information when you visit this website.
                        </p>
                        <p>
                            By using this website, you agree to the collection and use of information in accordance with this policy. We are committed to transparency and your data rights.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl flex items-center gap-3 mb-6">
                            <span className="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center text-sm">2</span>
                            Information We Collect
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                    <User size={18} className="text-indigo-600" />
                                    Provided by You
                                </h3>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li>• Full Name</li>
                                    <li>• Email Address</li>
                                    <li>• Phone Number (optional)</li>
                                    <li>• Message Content</li>
                                </ul>
                            </div>
                            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                    <Eye size={18} className="text-blue-600" />
                                    Collected Automatically
                                </h3>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li>• IP Address & Browser Type</li>
                                    <li>• Operating System Details</li>
                                    <li>• Navigation & Time Spent</li>
                                    <li>• Referring Source</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl flex items-center gap-3 mb-6">
                            <span className="w-8 h-8 bg-purple-600 text-white rounded-lg flex items-center justify-center text-sm">3</span>
                            How We Use Your Information
                        </h2>
                        <p className="mb-6">We utilize your data to enhance your experience and maintain our relationship:</p>
                        <ul className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 space-y-4">
                            <li className="flex items-start gap-3">
                                <span className="text-blue-600 font-bold">→</span>
                                <span>To respond to inquiries and provide high-quality support.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-blue-600 font-bold">→</span>
                                <span>To analyze traffic patterns and improve technical performance.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-blue-600 font-bold">→</span>
                                <span>To ensure the security and integrity of our digital platform.</span>
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl mb-6 font-black">Contact Us</h2>
                        <p className="mb-8">If you have any questions regarding this policy, please reach out directly:</p>
                        <div className="bg-gray-900 rounded-3xl p-8 text-white">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <p className="text-blue-400 font-bold mb-1 uppercase tracking-widest text-xs">Primary Email</p>
                                    <a href="mailto:contact@mohitkoli.info" className="text-lg font-medium hover:text-blue-300 transition-colors">contact@mohitkoli.info</a>
                                </div>
                                <div>
                                    <p className="text-blue-400 font-bold mb-1 uppercase tracking-widest text-xs">Alternate</p>
                                    <a href="mailto:mohitkoli12162@gmail.com" className="text-lg font-medium hover:text-blue-300 transition-colors">mohitkoli12162@gmail.com</a>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Action Link */}
                <div className="mt-12 text-center">
                    <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-all px-8 py-3 rounded-xl hover:bg-blue-50">
                        <ArrowLeft size={18} />
                        Back to Portfolio Home
                    </Link>
                </div>
            </main>
        </>
    );
};

export default PrivacyPolicy;
