"use client";
import React from "react";

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 border-t border-gray-700 py-8">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                    {/* Left side skeleton */}
                    <div className="text-center md:text-left">
                        <div className="h-4 w-48 bg-gray-700 rounded mb-2 animate-pulse"></div>
                        <div className="h-3 w-56 bg-gray-700 rounded animate-pulse"></div>
                    </div>
                    
                    {/* Right side skeleton */}
                    <div className="text-center md:text-right">
                        <div className="h-3 w-44 bg-gray-700 rounded mb-2 animate-pulse"></div>
                        <div className="h-3 w-32 bg-gray-700 rounded animate-pulse"></div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer; 