import React from 'react';
import { GraduationCap, Award, Brain } from 'lucide-react';

const Qualifications = () => {
    const items = [
        {
            title: 'B.Tech in CSE',
            period: '2019 - 2023',
            institution: 'BPIT',
            description: 'Bhagwan Parshuram Institute of Technology',
            subDescription: 'Affiliated with GGSIUP',
            icon: <GraduationCap size={24} />,
            borderColor: 'border-blue-600',
            iconColor: 'text-blue-600',
            bgColor: 'bg-blue-100',
        },
        {
            title: 'Web Development',
            period: '2024',
            institution: 'Professional Certification',
            description: 'Full Stack Specialization',
            subDescription: 'Advanced Mastery',
            icon: <Award size={24} />,
            borderColor: 'border-emerald-600',
            iconColor: 'text-emerald-600',
            bgColor: 'bg-emerald-100',
        },
        {
            title: 'Data Structures',
            period: '2021',
            institution: 'Algorithms & Logic',
            description: 'Core CS Fundamentals',
            subDescription: 'Problem Solving',
            icon: <Brain size={24} />,
            borderColor: 'border-purple-600',
            iconColor: 'text-purple-600',
            bgColor: 'bg-purple-100',
        },
    ];

    return (
        <section id="qualification" className="py-24 bg-gray-50 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Education & Certifications</h2>
                    <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 ${item.borderColor} group`}
                        >
                            <div
                                className={`w-12 h-12 ${item.bgColor} rounded-full flex items-center justify-center ${item.iconColor} mb-6 group-hover:scale-110 transition-transform`}
                            >
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                            <p className="text-sm text-gray-500 mb-4">{item.period}</p>
                            <div className="border-t border-gray-100 pt-4">
                                <p className="text-gray-700 font-medium">{item.institution}</p>
                                <p className="text-gray-500 text-sm">{item.description}</p>
                                <p className="text-gray-500 text-xs mt-1">{item.subDescription}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Qualifications;
