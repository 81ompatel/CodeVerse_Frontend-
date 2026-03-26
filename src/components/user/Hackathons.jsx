import React from 'react';

export const Hackathons = () => {
    return (
        <div className="bg-gray-50 flex flex-col font-sans w-full min-h-screen">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0b4f6c] to-[#011f4b] text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
                        Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Hackathons</span>
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed">
                        Browse our curated list of global hackathons. Find the perfect challenge to showcase your skills and win amazing prizes.
                    </p>
                </div>
            </div>

            <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-grow">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Placeholder Card 1 */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                        <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                        <div className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-md mb-4">Upcoming</span>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Global AI Challenge</h3>
                                <p className="text-gray-600 mb-4 line-clamp-2">Build the next generation of AI tools and models to solve world problems.</p>
                            </div>
                            <button className="w-full py-2 bg-gray-900 hover:bg-black text-white rounded-lg font-medium transition-colors">View Details</button>
                        </div>
                    </div>

                    {/* Placeholder Card 2 */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                        <div className="h-48 bg-gradient-to-r from-teal-400 to-emerald-500"></div>
                        <div className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                                <span className="inline-block px-3 py-1 bg-green-50 text-green-600 text-xs font-bold uppercase tracking-wider rounded-md mb-4">Registrations Open</span>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Web3 Innovators</h3>
                                <p className="text-gray-600 mb-4 line-clamp-2">Create decentralized applications and shape the future of the internet.</p>
                            </div>
                            <button className="w-full py-2 bg-gray-900 hover:bg-black text-white rounded-lg font-medium transition-colors">View Details</button>
                        </div>
                    </div>

                     {/* Placeholder Card 3 */}
                     <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                        <div className="h-48 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                        <div className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                                <span className="inline-block px-3 py-1 bg-purple-50 text-purple-600 text-xs font-bold uppercase tracking-wider rounded-md mb-4">Ongoing</span>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">FinTech Revolution</h3>
                                <p className="text-gray-600 mb-4 line-clamp-2">Design innovative financial products focused on security and accessibility.</p>
                            </div>
                            <button className="w-full py-2 bg-gray-900 hover:bg-black text-white rounded-lg font-medium transition-colors">View Details</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
