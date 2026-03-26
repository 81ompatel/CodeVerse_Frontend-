import React from 'react';

export const AboutUs = () => {
    return (
        <div className="bg-gray-50 flex flex-col font-sans w-full">
            {/* Hero */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0b4f6c] to-[#011f4b] text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                        About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">CodeVerse</span>
                    </h1>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
                        Empowering the next generation of developers to build the future through collaborative innovation, world-class hackathons, and global talent mapping.
                    </p>
                </div>
            </div>

            {/* Content Segment */}
            <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-4 border-gray-100">Our Mission</h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                        At CodeVerse, we believe that the best way to learn and grow is by building real projects with talented peers. Our platform bridges the gap between passionate developers and leading tech companies by providing a streamlined, end-to-end hackathon management ecosystem.
                    </p>
                    
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-4 border-gray-100">Why Choose Us?</h2>
                    <ul className="text-gray-600 text-lg leading-relaxed space-y-4 mb-8">
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-blue-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            <span>Built for scale, capable of handling thousands of concurrent participants.</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-blue-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            <span>Advanced teaming algorithms and integrated role postings for quick group assembly.</span>
                        </li>
                        <li className="flex items-start">
                            <svg className="h-6 w-6 text-blue-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            <span>Seamless judging layout with objective point systems and instant verifiable certificates.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};
