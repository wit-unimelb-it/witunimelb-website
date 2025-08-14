"use client";
import React from "react";

const More: React.FC = () => {
    return (
        <section className="py-20 bg-gray-800">
            <div className="max-w-7xl mx-auto px-4">
                {/* Ethos Section */}
                <div className="mb-20">
                    {/* Section title skeleton */}
                    <div className="text-center mb-16">
                        <div className="h-12 w-48 bg-gray-700 rounded-lg mx-auto animate-pulse"></div>
                    </div>
                    
                    {/* Ethos cards skeleton */}
                    <div className="grid md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="bg-gray-700 rounded-2xl p-8 text-center">
                                {/* Icon skeleton */}
                                <div className="w-16 h-16 bg-gray-600 rounded-lg mx-auto mb-6 animate-pulse"></div>
                                
                                {/* Title skeleton */}
                                <div className="h-6 bg-gray-600 rounded mb-4 animate-pulse"></div>
                                
                                {/* Description skeleton */}
                                <div className="space-y-2">
                                    <div className="h-4 bg-gray-600 rounded animate-pulse"></div>
                                    <div className="h-4 bg-gray-600 rounded w-5/6 mx-auto animate-pulse"></div>
                                    <div className="h-4 bg-gray-600 rounded w-4/5 mx-auto animate-pulse"></div>
                                    <div className="h-4 bg-gray-600 rounded w-3/4 mx-auto animate-pulse"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* More Cool Stuff Section */}
                <div>
                    {/* Section title skeleton */}
                    <div className="text-center mb-12">
                        <div className="h-12 w-72 bg-gray-700 rounded-lg mx-auto animate-pulse"></div>
                    </div>
                    
                    {/* Bento grid skeleton */}
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Large card */}
                        <div className="md:col-span-2 bg-gray-700 rounded-3xl p-8">
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-1">
                                    <div className="h-6 bg-gray-600 rounded mb-4 animate-pulse"></div>
                                    <div className="space-y-2 mb-6">
                                        <div className="h-4 bg-gray-600 rounded animate-pulse"></div>
                                        <div className="h-4 bg-gray-600 rounded w-5/6 animate-pulse"></div>
                                        <div className="h-4 bg-gray-600 rounded w-4/5 animate-pulse"></div>
                                    </div>
                                    <div className="w-6 h-6 bg-gray-600 rounded animate-pulse"></div>
                                </div>
                                <div className="flex-1 h-48 bg-gray-600 rounded-xl animate-pulse"></div>
                            </div>
                        </div>
                        
                        {/* Small card */}
                        <div className="bg-gray-700 rounded-3xl p-8">
                            <div className="h-6 bg-gray-600 rounded mb-4 animate-pulse"></div>
                            <div className="space-y-2 mb-6">
                                <div className="h-4 bg-gray-600 rounded animate-pulse"></div>
                                <div className="h-4 bg-gray-600 rounded w-4/5 animate-pulse"></div>
                                <div className="h-4 bg-gray-600 rounded w-3/4 animate-pulse"></div>
                            </div>
                            <div className="w-6 h-6 bg-gray-600 rounded animate-pulse"></div>
                        </div>
                        
                        {/* Bottom row cards */}
                        <div className="bg-gray-700 rounded-3xl p-8">
                            <div className="h-6 bg-gray-600 rounded mb-4 animate-pulse"></div>
                            <div className="space-y-2 mb-6">
                                <div className="h-4 bg-gray-600 rounded animate-pulse"></div>
                                <div className="h-4 bg-gray-600 rounded w-5/6 animate-pulse"></div>
                            </div>
                            <div className="w-6 h-6 bg-gray-600 rounded animate-pulse"></div>
                        </div>
                        
                        <div className="md:col-span-2 bg-gray-700 rounded-3xl p-8">
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-1">
                                    <div className="h-6 bg-gray-600 rounded mb-4 animate-pulse"></div>
                                    <div className="space-y-2 mb-6">
                                        <div className="h-4 bg-gray-600 rounded animate-pulse"></div>
                                        <div className="h-4 bg-gray-600 rounded w-5/6 animate-pulse"></div>
                                    </div>
                                    <div className="w-6 h-6 bg-gray-600 rounded animate-pulse"></div>
                                </div>
                                <div className="flex-1 h-32 bg-gray-600 rounded-xl animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default More;
