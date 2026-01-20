import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogs } from '../data/blogs';
import { Clock, User, ArrowRight, Search, Tag, TrendingUp } from 'lucide-react';

const BlogCard = ({ blog }) => (
    <article className="bg-white rounded-2xl shadow-sm mb-8 overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group">
        <div className="relative h-64 overflow-hidden">
            <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full shadow-lg">
                    Tech Insight
                </span>
            </div>
        </div>
        <div className="p-8">
            <div className="flex items-center text-sm text-gray-500 mb-4 gap-4">
                <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-blue-500" />
                    <span>{blog.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <TrendingUp size={16} className="text-indigo-500" />
                    <span>{blog.readTime}</span>
                </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                <Link to={`/blogs/${blog.slug}`}>{blog.title}</Link>
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed line-clamp-2">
                {blog.description}
            </p>
            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold border border-blue-100">
                        {blog.author.charAt(0)}
                    </div>
                    <div>
                        <p className="text-sm font-bold text-gray-900">{blog.author}</p>
                        <p className="text-xs text-gray-400">{blog.authorRole}</p>
                    </div>
                </div>
                <Link to={`/blogs/${blog.slug}`} className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 group/btn">
                    Read Story
                    <ArrowRight size={18} className="transform group-hover/btn:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    </article>
);

const Sidebar = () => (
    <aside className="space-y-8">
        {/* Search */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Search size={20} className="text-blue-600" />
                Search Posts
            </h3>
            <div className="relative">
                <input
                    type="text"
                    placeholder="What are you looking for?"
                    className="w-full pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                />
                <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
        </div>

        {/* Categories */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Tag size={20} className="text-indigo-600" />
                Popular Topics
            </h3>
            <div className="flex flex-wrap gap-2">
                {['AI Development', 'React.js', 'Web Strategy', 'Career Growth', 'Frontend', 'Backend'].map(tag => (
                    <button key={tag} className="px-4 py-2 bg-gray-50 text-gray-600 text-sm font-medium rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                        {tag}
                    </button>
                ))}
            </div>
        </div>

        {/* Featured/Popular */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp size={20} className="text-emerald-600" />
                Trending Now
            </h3>
            <div className="space-y-4">
                {blogs.slice(0, 3).map(blog => (
                    <Link key={blog.id} to={`/blogs/${blog.slug}`} className="group block">
                        <h4 className="text-sm font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                            {blog.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-2 text-[11px] text-gray-400 uppercase tracking-widest font-semibold">
                            <span>{blog.date}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </aside>
);

const Blogs = () => {
    return (
        <>
            <Helmet>
                <title>Tech Insights & Engineering Blog | Mohit Koli</title>
                <meta name="description" content="Explore articles on AI development, React.js, and modern web strategy by Mohit Koli." />
            </Helmet>

            {/* Header */}
            <section className="relative py-24 bg-gray-900 text-white overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-1/3 h-full bg-indigo-600/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
                            Engineering <span className="text-blue-500">Insights</span>.
                        </h1>
                        <p className="text-xl text-gray-400 leading-relaxed">
                            Deep dives into AI integration, architecture patterns, and the future of web ecosystems.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-2">
                        <div className="space-y-4">
                            {blogs.map(blog => (
                                <BlogCard key={blog.id} blog={blog} />
                            ))}
                        </div>
                    </div>
                    <Sidebar />
                </div>
            </main>
        </>
    );
};

export default Blogs;
