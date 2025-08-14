"use client";
import React from "react";

const More: React.FC = () => {
    const ethos = [
        {
            icon: "🌟",
            title: "Inclusivity",
            description: "We create a welcoming space for all women and non-binary individuals in tech, regardless of background, experience level, or field of study. Everyone has a voice and valuable contributions to make."
        },
        {
            icon: "💪",
            title: "Empowerment",
            description: "We believe in lifting each other up through mentorship, skill-sharing, and creating opportunities for personal and professional growth in the technology industry."
        },
        {
            icon: "🤝",
            title: "Community",
            description: "Building lasting connections and meaningful relationships is at the heart of what we do. Together, we're stronger and can achieve more than we ever could alone."
        }
    ];

    const highlights = [
        {
            title: "Success Stories",
            description: "Meet our amazing members who've landed internships at Google, Microsoft, and leading startups. Their journeys inspire and motivate our entire community.",
            stats: "95% employment rate post-graduation",
            link: "#stories"
        },
        {
            title: "Global Network",
            description: "Connect with tech professionals and alumni worldwide through our extensive network spanning Silicon Valley, Europe, Asia, and beyond.",
            stats: "500+ alumni network",
            link: "#network"
        },
        {
            title: "Innovation Lab",
            description: "Access cutting-edge technology and resources in our dedicated maker space. Work on projects ranging from IoT devices to AI applications.",
            stats: "24/7 lab access",
            link: "#innovation"
        },
        {
            title: "Industry Partnerships",
            description: "Exclusive access to internships, graduate programs, and mentorship opportunities through our partnerships with leading tech companies.",
            stats: "25+ partner companies",
            link: "#partnerships"
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                {/* Ethos Section */}
                <div className="mb-20">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Values</h2>
                        <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full mx-auto"></div>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        {ethos.map((value, index) => (
                            <div key={index} className="bg-white rounded-2xl p-8 text-center border border-gray-200 hover:border-purple-300 transition-all duration-300 shadow-sm">
                                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-orange-100 rounded-2xl mx-auto mb-6 flex items-center justify-center text-3xl">
                                    {value.icon}
                                </div>
                                
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                                
                                <p className="text-gray-700 leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* More Cool Stuff Section */}
                <div>
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Impact & Opportunities</h2>
                        <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto"></div>
                    </div>
                    
                    {/* Bento grid */}
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Large card - Success Stories */}
                        <div className="md:col-span-2 bg-gradient-to-br from-purple-50 to-orange-50 rounded-3xl p-8 border border-gray-200 hover:border-purple-300 transition-all duration-300 shadow-sm">
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{highlights[0].title}</h3>
                                    <p className="text-gray-700 mb-6 leading-relaxed">
                                        {highlights[0].description}
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                                            {highlights[0].stats}
                                        </span>
                                        <button className="text-purple-600 hover:text-purple-700 transition-colors">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex-1 h-48 bg-gradient-to-br from-purple-100 to-orange-100 rounded-xl flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="text-4xl mb-2">🏆</div>
                                        <div className="text-gray-700 text-sm">Member Achievements</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Small card - Global Network */}
                        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-gray-200 hover:border-blue-300 transition-all duration-300 shadow-sm">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">{highlights[1].title}</h3>
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                {highlights[1].description}
                            </p>
                            <div className="flex items-center justify-between">
                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                    {highlights[1].stats}
                                </span>
                                <button className="text-blue-600 hover:text-blue-700 transition-colors">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        {/* Bottom left card - Innovation Lab */}
                        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8 border border-gray-200 hover:border-green-300 transition-all duration-300 shadow-sm">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">{highlights[2].title}</h3>
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                {highlights[2].description}
                            </p>
                            <div className="flex items-center justify-between">
                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                                    {highlights[2].stats}
                                </span>
                                <button className="text-green-600 hover:text-green-700 transition-colors">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        {/* Bottom right card - Industry Partnerships */}
                        <div className="md:col-span-2 bg-gradient-to-br from-orange-50 to-pink-50 rounded-3xl p-8 border border-gray-200 hover:border-orange-300 transition-all duration-300 shadow-sm">
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{highlights[3].title}</h3>
                                    <p className="text-gray-700 mb-6 leading-relaxed">
                                        {highlights[3].description}
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium">
                                            {highlights[3].stats}
                                        </span>
                                        <button className="text-orange-600 hover:text-orange-700 transition-colors">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex-1 h-32 bg-gradient-to-br from-orange-100 to-pink-100 rounded-xl flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="text-3xl mb-2">🤝</div>
                                        <div className="text-gray-700 text-sm">Industry Connections</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default More;
