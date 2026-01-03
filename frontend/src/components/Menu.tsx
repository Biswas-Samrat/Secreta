import React, { useState } from 'react';
import { menuItems, categories } from '../data';
import { useLanguage } from '../context/LanguageContext';

const Menu: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const { language, t } = useLanguage();

    const filteredItems = activeCategory === "All"
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    return (
        <section id="menu" className="py-20 bg-soft-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="text-primary font-semibold tracking-wider uppercase text-sm">{t.menu.subheading}</span>
                    <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">{t.menu.title}</h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <button
                        onClick={() => setActiveCategory("All")}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === "All"
                                ? "bg-primary text-white shadow-lg shadow-primary/30 transform -translate-y-1"
                                : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                            }`}
                    >
                        {t.menu.all}
                    </button>
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                    ? "bg-primary text-white shadow-lg shadow-primary/30 transform -translate-y-1"
                                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {filteredItems.map(item => (
                        <div key={item.id} className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-50 flex gap-4 items-start group">
                            {/* Placeholder image or icon if no image */}
                            <div className="w-20 h-20 flex-shrink-0 bg-secondary/20 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                                🍽️
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">{item.name[language]}</h3>
                                    <span className="text-lg font-bold text-primary">€{item.price.toFixed(2)}</span>
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed">{item.description[language]}</p>
                                <div className="mt-3">
                                    <button className="text-xs font-semibold text-gray-400 hover:text-primary transition-colors flex items-center gap-1">
                                        {t.menu.addToOrder} <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Menu;
