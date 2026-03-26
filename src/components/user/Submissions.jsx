import React from 'react';
import { Link } from 'react-router-dom';

export const Submissions = () => {
    return (
        <div className="bg-gray-50 flex flex-col font-sans w-full min-h-screen">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0b4f6c] to-[#011f4b] text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
                        Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Submissions</span>
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed mb-6">
                        Manage your hackathon project pitches, track evaluation status, and showcase your final repositories.
                    </p>
                </div>
            </div>

            <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-grow text-center">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 flex flex-col items-center">
                    <svg className="w-20 h-20 text-gray-300 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">No submissions found</h3>
                    <p className="text-gray-500 mb-8 max-w-md text-center">You haven't submitted any projects yet. Participate in an ongoing hackathon to make a submission!</p>
                    <Link to="/user/hackathons" className="px-6 py-3 bg-[#0b4f6c] hover:bg-[#07384e] text-white rounded-lg font-medium transition-colors">
                        Discover Hackathons
                    </Link>
                </div>
            </div>
        </div>
    );
};
