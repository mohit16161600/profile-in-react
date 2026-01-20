import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

const ProjectCard = ({ title, description, tags, link, colorClass }) => (
    <article className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1.5 flex flex-col h-full">
        <div className={`relative h-48 ${colorClass} overflow-hidden`}>
            <div className="absolute inset-0 bg-black/10 group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold px-4 text-center">
                {title}
            </div>
        </div>
        <div className="p-8 flex flex-col flex-grow">
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                <a href={link} target="_blank" rel="noopener noreferrer">{title}</a>
            </h3>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed flex-grow">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
                {tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-gray-50 text-gray-700 text-xs font-semibold rounded border border-gray-100">
                        {tag}
                    </span>
                ))}
            </div>

            <a href={link} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold text-sm mt-auto">
                Visit Website
                <ExternalLink size={14} className="ml-1.5 transform group-hover:translate-x-0.5 transition-transform" />
            </a>
        </div>
    </article>
);

const Projects = () => {
    const featuredProjects = [
        {
            title: 'Get Fast Education',
            description: 'Launched and developed "Get Fast Education," a streamlined platform offering personalized admission counselling for Indian students.',
            tags: ['PHP', 'MySQL', 'Bootstrap'],
            link: 'https://getfasteducation.in',
            colorClass: 'bg-gradient-to-br from-blue-500 to-blue-700',
        },
        {
            title: 'Vision Sheen',
            description: 'Developed and maintained the Vision Sheen website, showcasing a diverse range of high-performance projectors and AV accessories.',
            tags: ['Custom Code', 'E-Commerce', 'SEO'],
            link: 'https://visionsheen.in',
            colorClass: 'bg-gradient-to-br from-emerald-500 to-emerald-700',
        },
        {
            title: 'Vinayak Hospital',
            description: 'Enhancing online presence and accessibility for a multi-specialty healthcare facility. Focused on responsive design.',
            tags: ['HTML/CSS', 'JavaScript', 'Responsive'],
            link: 'https://www.vinayakhospital.co.in',
            colorClass: 'bg-gradient-to-br from-purple-500 to-purple-700',
        },
    ];

    return (
        <section id="projects" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Featured Projects</h2>
                        <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
                    </div>
                    <a href="https://github.com/mohit16161600" target="_blank" rel="noopener noreferrer"
                        className="hidden md:inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors mt-4 md:mt-0">
                        View All on GitHub
                        <ArrowRight size={20} className="ml-2" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProjects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <a href="https://github.com/mohit16161600" target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors">
                        View All on GitHub
                        <ArrowRight size={20} className="ml-2" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
