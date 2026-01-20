import React from 'react';
import { Monitor, Server, Settings } from 'lucide-react';

const Skills = () => {
    const categories = [
        {
            title: 'Frontend',
            icon: <Monitor size={20} />,
            iconColor: 'text-blue-600',
            bgColor: 'bg-blue-100',
            skillList: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5/CSS3', 'JavaScript (ES6+)'],
        },
        {
            title: 'Backend',
            icon: <Server size={20} />,
            iconColor: 'text-green-600',
            bgColor: 'bg-green-100',
            skillList: ['PHP 8+', 'Laravel', 'Node.js', 'MySQL', 'REST APIs'],
        },
        {
            title: 'Tools & Methods',
            icon: <Settings size={20} />,
            iconColor: 'text-purple-600',
            bgColor: 'bg-purple-100',
            skillList: ['Git/GitHub', 'VS Code', 'Figma', 'SEO Optimization', 'Agile/Scrum'],
        },
    ];

    return (
        <section id="skills" className="py-24 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Technical Arsenal</h2>
                    <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300"
                        >
                            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <span className={`w-10 h-10 ${cat.bgColor} rounded-lg flex items-center justify-center ${cat.iconColor} mr-3`}>
                                    {cat.icon}
                                </span>
                                {cat.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {cat.skillList.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
