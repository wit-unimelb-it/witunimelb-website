"use client";
import React, { useState } from "react";

const Projects: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const projects = [
        {
            title: "DiversiTech Scholarship Program",
            description: "Annual scholarship program supporting women and non-binary students in tech fields. Provides financial assistance, mentorship, and career support to underrepresented students pursuing technology degrees.",
            category: "Community Initiative",
            status: "Ongoing",
            impact: "50+ recipients since 2022"
        },
        {
            title: "TechMentor Platform",
            description: "Web platform connecting students with industry mentors. Built by our members using React and Node.js, facilitating meaningful mentor-mentee relationships in the tech community.",
            category: "Web Development",
            status: "Live",
            impact: "200+ active users"
        },
        {
            title: "Women in AI Research Collective",
            description: "Collaborative research initiative exploring bias in AI systems and developing more inclusive machine learning models. Published findings in academic conferences.",
            category: "Research",
            status: "Published",
            impact: "3 peer-reviewed papers"
        },
        {
            title: "Code Workshop Curriculum",
            description: "Comprehensive coding workshop series curriculum covering everything from programming fundamentals to advanced topics like machine learning and cybersecurity.",
            category: "Education",
            status: "Open Source",
            impact: "Used by 15+ universities"
        },
        {
            title: "Industry Partnership Network",
            description: "Strategic partnerships with leading tech companies providing internship opportunities, guest lectures, and industry insights to our community members.",
            category: "Partnerships",
            status: "Active",
            impact: "25+ partner companies"
        },
        {
            title: "Accessibility Tech Challenge",
            description: "Annual hackathon focused on developing assistive technologies and accessible solutions. Teams create apps and tools to improve digital accessibility for people with disabilities.",
            category: "Social Impact",
            status: "Annual Event",
            impact: "12 innovative solutions developed"
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % Math.ceil(projects.length / 3));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + Math.ceil(projects.length / 3)) % Math.ceil(projects.length / 3));
    };

    const getVisibleProjects = () => {
        const startIndex = currentSlide * 3;
        return projects.slice(startIndex, startIndex + 3);
    };

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                {/* Section title */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Our Projects & Initiatives
                    </h2>
                    <div className="h-1 w-32 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full mx-auto mb-6"></div>
                    <p className="text-xl text-gray-700 max-w-2xl mx-auto">
                        Discover the impactful projects and initiatives driving positive change in the tech community
                    </p>
                </div>
                
                {/* Project cards grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {getVisibleProjects().map((project, index) => (
                        <div key={index} className="bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:border-purple-300 transition-all duration-300 hover:transform hover:scale-105 shadow-sm">
                            {/* Project header */}
                            <div className="mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                                        {project.category}
                                    </span>
                                    <span className="text-green-600 text-sm font-medium">
                                        {project.status}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                            </div>
                            
                            {/* Project description */}
                            <p className="text-gray-700 mb-4 leading-relaxed">
                                {project.description}
                            </p>
                            
                            {/* Project impact */}
                            <div className="flex items-center justify-between">
                                <span className="text-orange-600 text-sm font-medium">
                                    📊 {project.impact}
                                </span>
                                <div className="flex space-x-3">
                                    <button className="text-gray-500 hover:text-purple-600 transition-colors">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                    <button className="text-gray-500 hover:text-purple-600 transition-colors">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Carousel controls */}
                <div className="flex items-center justify-center mt-8 space-x-6">
                    <button
                        onClick={prevSlide}
                        className="w-10 h-10 bg-gray-200 hover:bg-purple-600 hover:text-white rounded-full flex items-center justify-center text-gray-600 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    
                    <div className="flex space-x-2">
                        {Array.from({ length: Math.ceil(projects.length / 3) }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`w-3 h-3 rounded-full transition-colors ${
                                    index === currentSlide ? 'bg-purple-500' : 'bg-gray-300'
                                }`}
                            />
                        ))}
                    </div>
                    
                    <button
                        onClick={nextSlide}
                        className="w-10 h-10 bg-gray-200 hover:bg-purple-600 hover:text-white rounded-full flex items-center justify-center text-gray-600 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Projects;