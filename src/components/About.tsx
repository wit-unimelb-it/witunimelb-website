"use client";
import React from "react";

const About: React.FC = () => {
    return (
        <section className="py-20 bg-gray-900">
            <div className="max-w-6xl mx-auto px-4">
                {/* Section title skeleton */}
                <div className="text-center mb-16">
                    <div className="h-12 w-48 bg-gray-700 rounded-lg mx-auto mb-4 animate-pulse"></div>
                    <div className="h-1 w-24 bg-blue-500 rounded-full mx-auto animate-pulse"></div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Image skeleton */}
                    <div className="aspect-square bg-gray-700 rounded-2xl animate-pulse"></div>
                    
                    {/* Content skeleton */}
                    <div className="space-y-6">
                        {/* Intro text skeleton */}
                        <div className="space-y-3">
                            <div className="h-5 bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-5 bg-gray-700 rounded w-4/5 animate-pulse"></div>
                            <div className="h-5 bg-gray-700 rounded w-3/4 animate-pulse"></div>
                        </div>
                        
                        {/* Feature cards skeleton */}
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="p-4 bg-gray-800 rounded-xl">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 bg-gray-700 rounded animate-pulse"></div>
                                    <div className="h-6 w-24 bg-gray-700 rounded animate-pulse"></div>
                                </div>
                                <div className="space-y-2 pl-11">
                                    <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
                                    <div className="h-4 bg-gray-700 rounded w-5/6 animate-pulse"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About; 

