import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../translations';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLangOpen, setIsLangOpen] = useState(false);
    const { language, setLanguage, t } = useLanguage();

    const languages: { code: Language; name: string; flag: string; label: string }[] = [
        { code: 'en', name: 'English', flag: '🇬🇧', label: 'EN' },
        { code: 'pt', name: 'Português', flag: '🇵🇹', label: 'PT' },
        { code: 'de', name: 'Deutsch', flag: '🇩🇪', label: 'DE' },
    ];

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setLanguage(e.target.value as Language);
    };

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-soft-pink/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center gap-3">
                        <img src="/fabicon.png" alt="Logo" className="h-10 w-10 object-contain" />
                        <span className="font-bold text-2xl text-primary tracking-tight font-sans">Secreta</span>
                    </div>
                    <div className="hidden md:flex space-x-8 items-center">
                        <a href="#" className="text-gray-600 hover:text-primary transition-colors font-medium">{t.navbar.home}</a>
                        <a href="#menu" className="text-gray-600 hover:text-primary transition-colors font-medium">{t.navbar.menu}</a>
                        <a href="#info" className="text-gray-600 hover:text-primary transition-colors font-medium">{t.navbar.info}</a>

                        {/* Custom Language Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLangOpen(!isLangOpen)}
                                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full transition-all text-sm font-medium text-gray-700"
                            >
                                <span className="text-lg leading-none">{languages.find(l => l.code === language)?.flag}</span>
                                <span>{languages.find(l => l.code === language)?.label}</span>
                                <svg className={`w-4 h-4 text-gray-500 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {isLangOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setIsLangOpen(false)}></div>
                                    <div className="absolute top-full right-0 mt-2 w-40 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-20 overflow-hidden animate-fadeIn">
                                        {languages.map((lang) => (
                                            <button
                                                key={lang.code}
                                                onClick={() => {
                                                    setLanguage(lang.code);
                                                    setIsLangOpen(false);
                                                }}
                                                className={`w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-soft-bg transition-colors ${language === lang.code ? 'bg-gray-50 text-primary font-semibold' : 'text-gray-600'}`}
                                            >
                                                <span className="text-xl leading-none">{lang.flag}</span>
                                                <span className="text-sm">{lang.name}</span>
                                                {language === lang.code && (
                                                    <svg className="w-4 h-4 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        <button className="bg-primary hover:bg-red-500 text-white px-5 py-2 rounded-full font-medium shadow-lg shadow-red-200 transition-all transform hover:-translate-y-0.5">
                            {t.navbar.reserve}
                        </button>
                    </div>
                    <div className="md:hidden flex items-center gap-4">
                        <select
                            value={language}
                            onChange={handleLanguageChange}
                            className="bg-transparent text-gray-600 font-medium border-none focus:ring-0 cursor-pointer text-sm"
                        >
                            <option value="en">EN</option>
                            <option value="pt">PT</option>
                            <option value="de">DE</option>
                        </select>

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
                        <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-soft-bg rounded-lg">{t.navbar.home}</a>
                        <a href="#menu" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-soft-bg rounded-lg">{t.navbar.menu}</a>
                        <a href="#info" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-soft-bg rounded-lg">{t.navbar.info}</a>
                        <div className="pt-4">
                            <button className="w-full bg-primary text-white px-5 py-2 rounded-xl font-medium shadow-md">
                                {t.navbar.reserve}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
