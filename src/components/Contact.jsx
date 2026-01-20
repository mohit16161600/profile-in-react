import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch("https://mailideepakrajput.vercel.app/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    uuid: "65fe1234567890abcdef9101",
                    message: `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`
                }),
            });

            if (!response.ok) {
                throw new Error("Network response was not ok");
            }

            alert("Message sent successfully! Mohit Koli will get back to you soon.");
            setFormData({ name: '', email: '', phone: '', message: '' });

        } catch (error) {
            alert("Failed to send message. Please try again or contact directly via call or email.");
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold text-center mb-4 text-blue-900 tracking-tight">Get In Touch</h2>
                <div className="w-24 h-1.5 bg-blue-600 mx-auto mb-12 rounded-full"></div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100 h-full">
                        <h3 className="text-2xl font-bold text-blue-800 mb-6">Connect With Mohit Koli</h3>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Ready to bring your project to life? <strong>Mohit Koli</strong> is available for freelance projects and
                            full-time opportunities. Whether you need a custom web application, web services, or enterprise solution –
                            let's discuss how <strong>Mohit Koli</strong> can help.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center group">
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 mr-4">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Phone</p>
                                    <a href="tel:+918383868837" className="text-lg font-bold text-gray-800 hover:text-blue-600 transition-colors uppercase tracking-tight">+91 8383868837</a>
                                </div>
                            </div>

                            <div className="flex items-center group">
                                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 mr-4">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Email</p>
                                    <a href="mailto:contact@mohitkoli.info" className="text-lg font-bold text-gray-800 hover:text-indigo-600 transition-colors">contact@mohitkoli.info</a>
                                </div>
                            </div>

                            <div className="flex items-center group">
                                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 mr-4">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Location</p>
                                    <p className="text-lg font-bold text-gray-800">New Delhi, India</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="mt-12 pt-8 border-t border-gray-100">
                            <p className="font-bold text-gray-800 mb-4">Follow Mohit Koli</p>
                            <div className="flex space-x-4">
                                <a href="https://github.com/mohit16161600" target="_blank" rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                                    aria-label="GitHub">
                                    <Github size={20} />
                                </a>
                                <a href="https://www.linkedin.com/in/mohit-koli-b47260213" target="_blank" rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300"
                                    aria-label="LinkedIn">
                                    <Linkedin size={20} />
                                </a>
                            </div>
                            <p className="text-sm text-gray-600 mt-6">
                                Also check out my <Link to="/blogs" className="text-blue-600 hover:text-blue-800 font-bold">technology blog</Link> for web development insights.
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
                        <h3 className="text-2xl font-bold text-blue-800 mb-8">Start a Project</h3>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-1.5">
                                <label htmlFor="name" className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all bg-gray-50 focus:bg-white"
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="space-y-1.5">
                                    <label htmlFor="email" className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                        className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all bg-gray-50 focus:bg-white"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label htmlFor="phone" className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91-0000000000"
                                        className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all bg-gray-50 focus:bg-white"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label htmlFor="message" className="text-sm font-semibold text-gray-700 ml-1">Project Details</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell me about your project requirements..."
                                    rows="4"
                                    required
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all bg-gray-50 focus:bg-white"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition-all transform hover:-translate-y-1 shadow-lg shadow-blue-200 disabled:bg-gray-400 disabled:pointer-events-none flex items-center justify-center"
                            >
                                {isSubmitting ? (
                                    "Sending..."
                                ) : (
                                    <>
                                        Let's Collaborate
                                        <Send size={18} className="ml-2" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
