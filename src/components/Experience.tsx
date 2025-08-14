"use client";
import React from "react";

const Experience: React.FC = () => {
    return (
        <section className="py-20 bg-gray-900">
            <div className="max-w-7xl mx-auto px-4">
                {/* Tech Stack Section */}
                <div className="mb-20">
                    {/* Section title skeleton */}
                    <div className="mb-12">
                        <div className="h-12 w-64 bg-gray-700 rounded-lg mb-4 animate-pulse"></div>
                        <div className="h-1 w-32 bg-blue-500 rounded-full mb-6 animate-pulse"></div>
                        <div className="space-y-2 max-w-3xl">
                            <div className="h-5 bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-5 bg-gray-700 rounded w-4/5 animate-pulse"></div>
                        </div>
                    </div>
                    
                    {/* Technologies grid skeleton */}
                    <div className="mb-12">
                        <div className="h-8 w-48 bg-gray-700 rounded mb-6 animate-pulse"></div>
                        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
                                <div key={item} className="aspect-square bg-gray-700 rounded-xl animate-pulse"></div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Libraries section skeleton */}
                    <div>
                        <div className="h-8 w-56 bg-gray-700 rounded mb-6 animate-pulse"></div>
                        <div className="grid md:grid-cols-3 gap-6">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="bg-gray-800 rounded-xl p-6">
                                    <div className="h-6 bg-gray-700 rounded mb-2 animate-pulse"></div>
                                    <div className="h-4 bg-gray-700 rounded w-3/4 animate-pulse"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                
                {/* Experience Timeline Section */}
                <div>
                    <div className="h-12 w-56 bg-gray-700 rounded-lg mb-12 animate-pulse"></div>
                    
                    {/* Timeline items skeleton */}
                    <div className="space-y-8">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="flex gap-6">
                                {/* Timeline date skeleton */}
                                <div className="w-40 flex-shrink-0">
                                    <div className="h-6 bg-gray-700 rounded animate-pulse"></div>
                                </div>
                                
                                {/* Timeline content skeleton */}
                                <div className="flex-1 bg-gray-800 rounded-2xl p-6">
                                    <div className="h-7 bg-gray-700 rounded mb-2 animate-pulse"></div>
                                    <div className="h-5 bg-blue-500 rounded w-48 mb-4 animate-pulse"></div>
                                    <div className="space-y-3">
                                        <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
                                        <div className="h-4 bg-gray-700 rounded w-5/6 animate-pulse"></div>
                                        <div className="h-4 bg-gray-700 rounded w-4/5 animate-pulse"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
