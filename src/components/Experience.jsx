import React from 'react';

const Experience = () => {
    const experiences = [
        {
            role: 'Web Developer',
            company: 'Sheopals Pvt Ltd',
            period: 'Present',
            description: 'Creating responsive websites using HTML, CSS, JavaScript, PHP, and Laravel. Collaborating with clients to understand requirements and deliver tailored web solutions. Developing custom web applications and maintaining existing projects.',
            year: '2025',
            isLeft: true,
            isPresent: true,
        },
        {
            role: 'Web Developer',
            company: 'GPDM Agency LLP',
            period: '2024 - 2025',
            description: 'Developed custom e-commerce themes and integrated third-party apps. Improved storefront user experience and performance. Worked on e-commerce solutions and optimized online stores for better conversion rates.',
            year: '2024',
            isLeft: false,
        },
        {
            role: 'Web Developer',
            company: 'Danstring Technology',
            period: '2023 - 2024',
            description: 'Built and customized website themes and plugins. Maintained website performance and ensured responsive, SEO-friendly designs. Implemented custom functionality and optimized websites for speed and user experience.',
            year: '2023',
            isLeft: true,
        },
    ];

    return (
        <section id="experience" className="py-24 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Professional Journey</h2>
                    <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
                </div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2"></div>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <div key={index} className={`relative flex flex-col md:flex-row items-center justify-between ${exp.isLeft ? '' : 'md:flex-row-reverse'}`}>
                                {/* Content Box */}
                                <div className={`order-1 md:w-5/12 pl-20 md:pl-0 ${exp.isLeft ? 'md:text-right' : 'md:text-left'}`}>
                                    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition-shadow">
                                        {exp.isPresent && (
                                            <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full mb-2">Present</span>
                                        )}
                                        {!exp.isPresent && (
                                            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full mb-2">{exp.period}</span>
                                        )}
                                        <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                                        <h4 className="text-blue-600 font-semibold mb-2">{exp.company}</h4>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Date Marker */}
                                <div className="z-20 flex items-center order-1 bg-white shadow-xl w-14 h-14 rounded-full absolute left-0 md:left-1/2 transform md:-translate-x-1/2 border-4 border-blue-100 justify-center text-blue-600 font-bold text-sm">
                                    {exp.year}
                                </div>

                                <div className="order-1 md:w-5/12 hidden md:block"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
