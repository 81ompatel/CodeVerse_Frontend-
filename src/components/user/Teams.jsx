import React from 'react';
import { Link } from 'react-router-dom';

export const Teams = () => {
    return (
        <div className="bg-gray-50 flex flex-col font-sans w-full min-h-screen">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0b4f6c] to-[#011f4b] text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
                        Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Dream Team</span>
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed mb-8">
                        Connect with developers, designers, and innovators worldwide. Find the missing piece for your hackathon project.
                    </p>
                    <button className="px-8 py-3 bg-white text-[#0b4f6c] rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                        Create a Team
                    </button>
                </div>
            </div>

            <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-grow text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Looking for teammates?</h2>
                <p className="text-gray-600 max-w-2xl mx-auto mb-12">
                   Browse open roles from registered teams or post your own profile to get invited.
                </p>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 flex flex-col items-center">
                    <svg className="w-20 h-20 text-gray-300 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">No active team invitations</h3>
                    <p className="text-gray-500 mb-6">You are currently not part of any team. Join a hackathon to get started or apply to open roles.</p>
                    <Link to="/user/hackathons" className="text-blue-600 font-semibold hover:underline">Explore Hackathons &rarr;</Link>
                </div>
            </div>
        </div>
    );
};
