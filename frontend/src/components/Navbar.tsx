import React, { useState } from 'react';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-soft-pink/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center gap-3">
                        <img src="/fabicon.png" alt="Logo" className="h-10 w-10 object-contain" />
                        <span className="font-bold text-2xl text-primary tracking-tight font-sans">Secreta</span>
                    </div>
                    <div className="hidden md:flex space-x-8 items-center">
                        <a href="#" className="text-gray-600 hover:text-primary transition-colors font-medium">Home</a>
                        <a href="#menu" className="text-gray-600 hover:text-primary transition-colors font-medium">Menu</a>
                        <a href="#info" className="text-gray-600 hover:text-primary transition-colors font-medium">Info</a>
                        <button className="bg-primary hover:bg-red-500 text-white px-5 py-2 rounded-full font-medium shadow-lg shadow-red-200 transition-all transform hover:-translate-y-0.5">
                            Reserve a Table
                        </button>
                    </div>
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-primary focus:outline-none"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-md absolute w-full border-b border-gray-100 shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-soft-bg rounded-lg">Home</a>
                        <a href="#menu" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-soft-bg rounded-lg">Menu</a>
                        <a href="#info" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-soft-bg rounded-lg">Info</a>
                        <div className="pt-4">
                            <button className="w-full bg-primary text-white px-5 py-2 rounded-xl font-medium shadow-md">
                                Reserve a Table
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
