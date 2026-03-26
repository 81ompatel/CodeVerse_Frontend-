import React from 'react';

export const ContactUs = () => {
    return (
        <div className="bg-gray-50 flex flex-col font-sans w-full">
            {/* Hero */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0b4f6c] to-[#011f4b] text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
                        Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Us</span>
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed">
                        We'd love to hear from you! Send us your questions, feedback, or partnership inquiries and our team will respond within 24 hours.
                    </p>
                </div>
            </div>

            {/* Contact Form Details */}
            <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col md:flex-row">
                    
                    {/* Form Section */}
                    <div className="p-8 md:p-12 flex-1">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
                        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Thanks for contacting CodeVerse!"); }}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input required type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <input required type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea required rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                            </div>
                            <button className="w-full bg-[#0b4f6c] hover:bg-[#07384e] text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 shadow-md">
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info Sidebar */}
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8 md:p-12 w-full md:w-80 flex flex-col justify-center">
                        <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                        <div className="space-y-6">
                            <div>
                                <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Email Support</p>
                                <p className="font-medium text-lg">hello@codeverse.com</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Phone</p>
                                <p className="font-medium text-lg">+1 (800) 123-4567</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Office</p>
                                <p className="font-medium leading-relaxed">
                                    123 Hackathon Blvd.<br />
                                    Innovation District, SF 94107
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
