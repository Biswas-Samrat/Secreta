import React, { useState } from 'react';
import { restaurantInfo } from '../data';
import BookingModal from './BookingModal';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const { t } = useLanguage();

    const scrollToMenu = () => {
        const menuSection = document.getElementById('menu');
        if (menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <div className="relative pt-16 min-h-[80vh] flex items-center bg-soft-bg overflow-hidden">
                {/* Decorative blobs */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-60"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-accent/20 rounded-full blur-3xl opacity-60"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
                        <div className="mb-12 lg:mb-0 text-center lg:text-left">
                            <div className="inline-block mt-5 px-4 py-1.5 mb-6 rounded-full bg-white border border-secondary/50 text-emerald-600 text-sm font-semibold tracking-wide shadow-sm">
                                {t.hero.type} • {restaurantInfo.priceRange}
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                                {t.hero.titleStart} <span className="text-primary relative">
                                    {t.hero.titleEnd}
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                                {t.hero.description}
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <button
                                    onClick={() => setIsBookingOpen(true)}
                                    className="bg-primary hover:bg-red-500 text-white px-8 py-3.5 rounded-2xl font-semibold shadow-lg shadow-red-200 transition-all transform hover:-translate-y-1"
                                >
                                    {t.hero.reserveButton}
                                </button>
                                <button
                                    onClick={scrollToMenu}
                                    className="bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 px-8 py-3.5 rounded-2xl font-semibold shadow-sm transition-all hover:shadow-md"
                                >
                                    {t.hero.viewMenuButton}
                                </button>
                            </div>

                            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500 font-medium">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span> {t.hero.dineIn}
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span> {t.hero.takeaway}
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span> {t.hero.delivery}
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            {/* Floating Logo */}
                            <div className="absolute -bottom-12 -right-8 z-20 animate-bounce pb-10 pr-10" style={{ animationDuration: '4s' }}>
                                <img
                                    src="/fabicon.png"
                                    alt="Secreta Logo"
                                    className="w-24 h-24 object-contain drop-shadow-xl transform rotate-12 hover:rotate-0 transition-transform duration-500"
                                />
                            </div>

                            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                                <img
                                    src="/hero.png"
                                    alt="Secreta Restaurant Dish"
                                    className="w-full h-auto object-cover aspect-[4/3] bg-gray-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            </div>

                            {/* Floating cards */}
                            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3" style={{ marginBottom: "20px" }}>
                                <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900">{restaurantInfo.rating} {t.hero.stars}</div>
                                    <div className="text-xs text-gray-500">{restaurantInfo.reviewCount} {t.hero.reviews}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        </>
    );
};

export default Hero;
