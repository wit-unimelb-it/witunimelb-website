"use client";
import React from "react";

const Hero: React.FC = () => {
    return (
        <section className="min-h-screen bg-gradient-to-b from-blue-900 to-gray-900 flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4 text-center">
                {/* Main heading skeleton */}
                <div className="h-16 bg-gray-700 rounded-lg mb-6 animate-pulse"></div>
                
                {/* Subheading skeleton */}
                <div className="h-6 bg-gray-700 rounded-lg mb-8 mx-auto max-w-2xl animate-pulse"></div>
                
                {/* CTA button skeleton */}
                <div className="h-12 w-40 bg-gray-700 rounded-full mx-auto animate-pulse"></div>
                
                {/* Down arrow skeleton */}
                <div className="mt-16">
                    <div className="w-8 h-8 bg-gray-700 rounded-full mx-auto animate-pulse"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
