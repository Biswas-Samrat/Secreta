import React from 'react';
import { restaurantInfo } from '../data';
import { useLanguage } from '../context/LanguageContext';

const InfoSection: React.FC = () => {
    const { t } = useLanguage();

    return (
        <section id="info" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.info.visitUs}</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        {t.info.description}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-light p-8 rounded-3xl text-center hover:shadow-lg transition-shadow border border-gray-100">
                        <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{t.info.locationTitle}</h3>
                        <p className="text-gray-600 mb-4">{restaurantInfo.address}</p>
                        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurantInfo.address)}`} target="_blank" rel="noreferrer" className="text-primary font-medium hover:underline">
                            {t.info.getDirections}
                        </a>
                    </div>

                    <div className="bg-light p-8 rounded-3xl text-center hover:shadow-lg transition-shadow border border-gray-100">
                        <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{t.info.contactTitle}</h3>
                        <p className="text-gray-600 mb-4">{restaurantInfo.phone}</p>
                        <a href={`tel:${restaurantInfo.phone}`} className="text-primary font-medium hover:underline">
                            {t.info.callNow}
                        </a>
                    </div>

                    <div className="bg-light p-8 rounded-3xl text-center hover:shadow-lg transition-shadow border border-gray-100">
                        <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{t.info.hoursTitle}</h3>
                        <p className="text-gray-600">{t.info.daily}</p>
                        <p className="text-gray-500 text-sm mt-2">{t.info.happyHour}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfoSection;
