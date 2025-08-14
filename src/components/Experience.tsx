"use client";
import React from "react";

const Experience: React.FC = () => {
    const events = [
        {
            date: "March 2024",
            title: "Women in AI Workshop Series",
            type: "Technical Workshop",
            description: "Interactive sessions covering machine learning fundamentals, neural networks, and ethical AI development. Featured industry speakers from Google, Microsoft, and local startups."
        },
        {
            date: "February 2024", 
            title: "Industry Networking Night",
            type: "Professional Event",
            description: "Connected 150+ students with tech professionals from leading companies. Panel discussions on career paths, industry trends, and breaking into competitive tech roles."
        },
        {
            date: "December 2023",
            title: "Hackathon for Good",
            type: "Competition",
            description: "48-hour hackathon focused on social impact solutions. Teams developed apps for mental health, environmental sustainability, and accessibility. Winners received internship opportunities."
        },
        {
            date: "November 2023",
            title: "Mentorship Program Launch",
            type: "Community Program", 
            description: "Paired 80 students with industry mentors for 6-month mentorship relationships. Focus on career guidance, technical skills development, and professional growth."
        }
    ];

    const techAreas = [
        { name: "Web Development", icon: "🌐" },
        { name: "Data Science", icon: "📊" },
        { name: "Mobile Apps", icon: "📱" },
        { name: "AI/ML", icon: "🤖" },
        { name: "Cybersecurity", icon: "🔒" },
        { name: "Cloud Computing", icon: "☁️" },
        { name: "UX/UI Design", icon: "🎨" },
        { name: "DevOps", icon: "⚙️" }
    ];

    const programs = [
        {
            title: "Technical Workshops",
            description: "Hands-on coding sessions and technical skill-building workshops led by industry experts."
        },
        {
            title: "Career Development",
            description: "Resume reviews, interview prep, and professional development sessions."
        },
        {
            title: "Industry Connections",
            description: "Networking events, company visits, and guest speaker series with tech leaders."
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                {/* Programs Overview Section */}
                <div className="mb-20">
                    <div className="mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Programs</h2>
                        <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6"></div>
                        <p className="text-xl text-gray-700 max-w-3xl">
                            We offer diverse programs designed to support women and non-binary individuals throughout their tech journey, 
                            from students to industry professionals.
                        </p>
                    </div>
                    
                    {/* Tech Areas */}
                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Areas of Focus</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                            {techAreas.map((area, index) => (
                                <div key={index} className="bg-white rounded-xl p-4 text-center hover:bg-gray-100 transition-all duration-200 border border-gray-200 hover:border-purple-300 shadow-sm">
                                    <div className="text-2xl mb-2">{area.icon}</div>
                                    <div className="text-sm text-gray-700 font-medium">{area.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Program Types */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Program Types</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            {programs.map((program, index) => (
                                <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-200 shadow-sm">
                                    <h4 className="text-xl font-semibold text-gray-900 mb-2">{program.title}</h4>
                                    <p className="text-gray-700">{program.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            
                {/* Events Timeline Section */}
                <div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">Recent Events</h2>
                    
                    {/* Timeline items */}
                    <div className="space-y-8">
                        {events.map((event, index) => (
                            <div key={index} className="flex gap-6">
                                {/* Timeline date */}
                                <div className="w-40 flex-shrink-0 text-right">
                                    <div className="text-lg font-semibold text-purple-600">{event.date}</div>
                                </div>
                                
                                {/* Timeline content */}
                                <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 transition-all duration-200 shadow-sm">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                                    <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                                        {event.type}
                                    </div>
                                    <p className="text-gray-700 leading-relaxed">
                                        {event.description}
                                    </p>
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
