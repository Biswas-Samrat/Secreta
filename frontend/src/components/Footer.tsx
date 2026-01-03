import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-dark text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <img src="/fabicon.png" alt="Logo" className="h-8 w-8 object-contain" />
                            <span className="text-2xl font-bold font-sans text-white">Secreta</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            {t.footer.tagline}
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-4 text-secondary">{t.footer.linksTitle}</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">{t.navbar.home}</a></li>
                            <li><a href="#menu" className="hover:text-white transition-colors">{t.navbar.menu}</a></li>
                            <li><a href="#info" className="hover:text-white transition-colors">{t.footer.contactTitle}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t.navbar.reserve}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-4 text-secondary">{t.footer.legalTitle}</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-4 text-secondary">{t.footer.followUs}</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition-colors">
                                Facebook
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition-colors">
                                Instagram
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} {t.footer.rights}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
