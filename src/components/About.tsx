"use client";
import React from "react";

const About: React.FC = () => {
    return (
        <section className="py-20 bg-gray-900">
            <div className="max-w-6xl mx-auto px-4">
                {/* Section title */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        About Us
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full mx-auto"></div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Image/Visual */}
                    <div className="relative">
                        <div className="aspect-square bg-gradient-to-br from-purple-600/20 to-orange-500/20 rounded-2xl backdrop-blur-sm border border-white/10 flex items-center justify-center">
                            <div className="text-center p-8">
                                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-orange-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                                    <span className="text-3xl">👩‍💻</span>
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">Empowering Women</h3>
                                <p className="text-gray-300">In Technology</p>
                            </div>
                        </div>
                    </div>
                    
                    {/* Content */}
                    <div className="space-y-6">
                        {/* Intro text */}
                        <div className="space-y-4">
                            <p className="text-lg text-gray-300 leading-relaxed">
                                Women in Tech UniMelb is a vibrant community dedicated to supporting, inspiring, and empowering women and non-binary individuals in technology fields at the University of Melbourne.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                We bridge the gender gap in tech through mentorship, professional development, networking opportunities, and advocacy for inclusive practices in the technology industry.
                            </p>
                        </div>
                        
                        {/* Feature cards */}
                        <div className="space-y-4">
                            <div className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-purple-500/30 transition-all duration-200">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                                        <span className="text-purple-400">🎯</span>
                                    </div>
                                    <h4 className="text-xl font-semibold text-white">Our Mission</h4>
                                </div>
                                <p className="text-gray-300 pl-11">
                                    To create an inclusive, supportive environment where women and non-binary individuals can thrive in technology careers and make meaningful contributions to the field.
                                </p>
                            </div>

                            <div className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-orange-500/30 transition-all duration-200">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
                                        <span className="text-orange-400">🤝</span>
                                    </div>
                                    <h4 className="text-xl font-semibold text-white">Community Focus</h4>
                                </div>
                                <p className="text-gray-300 pl-11">
                                    Building lasting connections through workshops, networking events, mentorship programs, and collaborative projects that span across all tech disciplines.
                                </p>
                            </div>

                            <div className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-pink-500/30 transition-all duration-200">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 bg-pink-500/20 rounded-lg flex items-center justify-center">
                                        <span className="text-pink-400">🚀</span>
                                    </div>
                                    <h4 className="text-xl font-semibold text-white">Growth & Impact</h4>
                                </div>
                                <p className="text-gray-300 pl-11">
                                    Providing professional development opportunities, industry connections, and resources to help members excel in their academic and professional journeys.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About; 

