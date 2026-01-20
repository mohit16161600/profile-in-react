import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogs } from '../data/blogs';
import { blogContent } from '../data/blogContent';
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Share2, Github, Linkedin, Twitter, Link as LinkIcon } from 'lucide-react';

const BlogPost = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const blog = blogs.find(b => b.slug === slug);
    const content = blogContent[slug];

    useEffect(() => {
        if (!blog || !content) {
            navigate('/404');
        }
        window.scrollTo(0, 0);
    }, [blog, content, navigate]);

    if (!blog || !content) return null;

    const copyUrl = () => {
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
    };

    return (
        <>
            <Helmet>
                <title>{blog.title} | Mohit Koli Blog</title>
                <meta name="description" content={blog.description} />
                <meta property="og:title" content={blog.title} />
                <meta property="og:description" content={blog.description} />
                <meta property="og:image" content={blog.image} />
                <meta property="og:type" content="article" />
            </Helmet>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Main Content */}
                    <article className="lg:col-span-3">
                        {/* Breadcrumb & Back */}
                        <div className="flex items-center justify-between mb-8">
                            <Link to="/blogs" className="flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-colors group">
                                <ArrowLeft size={20} className="transform group-hover:-translate-x-1 transition-transform" />
                                Back to Articles
                            </Link>
                        </div>

                        {/* Article Header */}
                        <header className="mb-12">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-8 leading-[1.1] tracking-tight">
                                {blog.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
                                        {blog.author.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">{blog.author}</p>
                                        <p className="text-xs text-gray-500">{blog.authorRole}</p>
                                    </div>
                                </div>

                                <div className="h-10 w-px bg-gray-200 hidden md:block"></div>

                                <div className="flex items-center gap-6 text-sm text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={18} className="text-blue-500" />
                                        <span>{blog.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock size={18} className="text-indigo-500" />
                                        <span>{blog.readTime}</span>
                                    </div>
                                </div>
                            </div>
                        </header>

                        {/* Hero Image */}
                        <div className="relative h-[300px] md:h-[500px] rounded-3xl overflow-hidden mb-12 shadow-2xl">
                            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                        </div>

                        {/* Table of Contents - Mobile Only */}
                        <div className="lg:hidden bg-gray-50 rounded-2xl p-6 mb-12 border border-blue-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight">Table of Contents</h3>
                            <ul className="space-y-3">
                                {content.toc.map(item => (
                                    <li key={item.id}>
                                        <a href={`#${item.id}`} className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                                            {item.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Content Body */}
                        <div
                            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-black prose-p:text-gray-600 prose-p:leading-relaxed prose-a:text-blue-600 prose-strong:text-gray-900"
                            dangerouslySetInnerHTML={{ __html: content.content }}
                        />
                    </article>

                    {/* Sidebar */}
                    <aside className="hidden lg:block space-y-8">
                        <div className="sticky top-32 space-y-8">
                            {/* TOC Sidebar */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-gray-900 mb-6 tracking-tight">On this page</h3>
                                <ul className="space-y-4">
                                    {content.toc.map(item => (
                                        <li key={item.id}>
                                            <a href={`#${item.id}`} className="text-gray-500 hover:text-blue-600 text-sm font-semibold transition-colors flex items-center gap-3 group">
                                                <span className="w-1 h-1 bg-gray-300 group-hover:bg-blue-600 rounded-full transition-colors"></span>
                                                {item.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Share Sidebar */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-gray-900 mb-6 tracking-tight">Share</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <button onClick={() => window.open(`https://twitter.com/intent/tweet?url=${window.location.href}`)}
                                        className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 hover:bg-blue-50 hover:text-blue-600 transition-all border border-transparent hover:border-blue-100 group">
                                        <Twitter size={24} className="mb-2" />
                                        <span className="text-xs font-bold">Twitter</span>
                                    </button>
                                    <button onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`)}
                                        className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-transparent hover:border-indigo-100">
                                        <Linkedin size={24} className="mb-2" />
                                        <span className="text-xs font-bold">LinkedIn</span>
                                    </button>
                                    <button onClick={copyUrl}
                                        className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 hover:bg-purple-50 hover:text-purple-600 transition-all border border-transparent hover:border-purple-100 col-span-2">
                                        <LinkIcon size={24} className="mb-2" />
                                        <span className="text-xs font-bold">Copy Link</span>
                                    </button>
                                </div>
                            </div>

                            {/* Author Card */}
                            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-2xl text-white shadow-xl shadow-blue-100">
                                <h3 className="text-xl font-bold mb-4">About Mohit Koli</h3>
                                <p className="text-blue-100 text-sm leading-relaxed mb-6">
                                    Web Developer & Full Stack Specialist. Building robust digital ecosystems with React, Node, and Laravel.
                                </p>
                                <Link to="/" className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-2 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors">
                                    View Portfolio
                                    <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </>
    );
};

export default BlogPost;
