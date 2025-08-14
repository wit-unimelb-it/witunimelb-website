"use client";
import React from "react";

const Hero: React.FC = () => {
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="min-h-screen bg-gradient-to-br from-purple-100 via-purple-50 to-orange-100 flex items-center justify-center relative overflow-hidden">
            {/* Background geometric elements */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-20 left-10 w-32 h-32 bg-purple-300 rounded-full blur-xl"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-orange-300 rounded-full blur-lg"></div>
                <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-pink-300 rounded-full blur-2xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        {/* Announcement Badge */}
                        <div className="inline-flex items-center bg-white/70 backdrop-blur-sm border border-purple-200 rounded-full px-4 py-2 text-sm text-gray-700">
                            <span className="mr-2">🚀</span>
                            Explore our latest projects and initiatives
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </div>

                        {/* Main Heading */}
                        <div className="space-y-4">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                                Unlock new value with{" "}
                                <span className="bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
                                    Women in Tech
                                </span>{" "}
                                at UniMelb
                            </h1>
                            
                            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl">
                                Accelerate your tech journey with flexible and scalable opportunities for learning, networking, and professional growth
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => scrollToSection('about')}
                                className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                            >
                                Learn About Us
                            </button>
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="border-2 border-purple-300 text-purple-700 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-200"
                            >
                                Join Our Community
                            </button>
                        </div>
                    </div>

                    {/* Right Visualization */}
                    <div className="relative lg:h-96 h-64">
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-100/70 to-orange-100/70 backdrop-blur-sm border border-purple-200 overflow-hidden">
                            {/* Abstract geometric visualization */}
                            <div className="absolute inset-0 p-8">
                                {/* Grid of colored blocks */}
                                <div className="grid grid-cols-8 gap-2 h-full">
                                    {Array.from({ length: 64 }, (_, i) => (
                                        <div
                                            key={i}
                                            className={`rounded-sm animate-pulse ${
                                                i % 4 === 0 ? 'bg-orange-300/60' :
                                                i % 4 === 1 ? 'bg-purple-300/60' :
                                                i % 4 === 2 ? 'bg-pink-300/60' :
                                                'bg-gray-200/60'
                                            }`}
                                            style={{
                                                animationDelay: `${(i * 0.1) % 3}s`,
                                                animationDuration: '3s'
                                            }}
                                        ></div>
                                    ))}
                                </div>
                                
                                {/* Floating elements */}
                                <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-400 rounded-lg opacity-80 animate-float"></div>
                                <div className="absolute bottom-8 left-6 w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full opacity-70 animate-float" style={{ animationDelay: '1s' }}></div>
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gray-300/60 rounded-sm animate-spin-slow"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <button
                        onClick={() => scrollToSection('about')}
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </button>
                </div>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
                .animate-spin-slow {
                    animation: spin-slow 8s linear infinite;
                }
            `}</style>
        </section>
    );
};

export default Hero;
