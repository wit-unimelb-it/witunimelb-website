"use client";
import React from "react";

const Contact: React.FC = () => {
    return (
        <section className="py-20 bg-gray-900">
            <div className="max-w-4xl mx-auto px-4 text-center">
                {/* Section title skeleton */}
                <div className="mb-8">
                    <div className="h-12 w-64 bg-gray-700 rounded-lg mx-auto mb-4 animate-pulse"></div>
                    <div className="space-y-2 max-w-2xl mx-auto">
                        <div className="h-5 bg-gray-700 rounded animate-pulse"></div>
                        <div className="h-5 bg-gray-700 rounded w-4/5 mx-auto animate-pulse"></div>
                    </div>
                </div>
                
                {/* Contact form skeleton */}
                <div className="max-w-2xl mx-auto mb-12">
                    {/* Form grid skeleton */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="h-12 bg-gray-700 rounded-lg animate-pulse"></div>
                        <div className="h-12 bg-gray-700 rounded-lg animate-pulse"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="h-12 bg-gray-700 rounded-lg animate-pulse"></div>
                        <div className="h-12 bg-gray-700 rounded-lg animate-pulse"></div>
                    </div>
                    
                    {/* Message textarea skeleton */}
                    <div className="h-32 bg-gray-700 rounded-lg mb-4 animate-pulse"></div>
                    
                    {/* Submit button skeleton */}
                    <div className="h-12 w-40 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto animate-pulse"></div>
                </div>
                
                {/* Social media section skeleton */}
                <div>
                    <div className="h-5 bg-gray-700 rounded w-64 mx-auto mb-4 animate-pulse"></div>
                    <div className="flex justify-center space-x-6">
                        <div className="w-8 h-8 bg-gray-700 rounded animate-pulse"></div>
                        <div className="w-8 h-8 bg-gray-700 rounded animate-pulse"></div>
                        <div className="w-8 h-8 bg-gray-700 rounded animate-pulse"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
