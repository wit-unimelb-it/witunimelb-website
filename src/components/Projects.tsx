"use client";
import React from "react";

const Projects: React.FC = () => {
    return (
        <section className="py-20 bg-gray-800">
            <div className="max-w-7xl mx-auto px-4">
                {/* Section title skeleton */}
                <div className="text-center mb-16">
                    <div className="h-12 w-56 bg-gray-700 rounded-lg mx-auto mb-4 animate-pulse"></div>
                    <div className="h-1 w-32 bg-purple-500 rounded-full mx-auto mb-6 animate-pulse"></div>
                    <div className="h-5 bg-gray-700 rounded mx-auto max-w-2xl animate-pulse"></div>
                </div>
                
                {/* Project cards grid skeleton */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <div key={item} className="bg-gray-700 rounded-2xl p-6">
                            {/* Project image skeleton */}
                            <div className="h-48 bg-gray-600 rounded-xl mb-4 animate-pulse"></div>
                            
                            {/* Project title skeleton */}
                            <div className="h-6 bg-gray-600 rounded mb-2 animate-pulse"></div>
                            
                            {/* Project description skeleton */}
                            <div className="space-y-2 mb-4">
                                <div className="h-4 bg-gray-600 rounded animate-pulse"></div>
                                <div className="h-4 bg-gray-600 rounded w-4/5 animate-pulse"></div>
                                <div className="h-4 bg-gray-600 rounded w-3/4 animate-pulse"></div>
                            </div>
                            
                            {/* Project links skeleton */}
                            <div className="flex space-x-3">
                                <div className="w-6 h-6 bg-gray-600 rounded animate-pulse"></div>
                                <div className="w-6 h-6 bg-gray-600 rounded animate-pulse"></div>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Carousel controls skeleton */}
                <div className="flex items-center justify-center mt-8 space-x-6">
                    <div className="w-10 h-10 bg-gray-700 rounded-full animate-pulse"></div>
                    <div className="flex space-x-2">
                        {[1, 2, 3].map((dot) => (
                            <div key={dot} className="w-3 h-3 bg-gray-700 rounded-full animate-pulse"></div>
                        ))}
                    </div>
                    <div className="w-10 h-10 bg-gray-700 rounded-full animate-pulse"></div>
                </div>
            </div>
        </section>
    );
};

export default Projects;