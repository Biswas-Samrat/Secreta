export const restaurantInfo = {
    name: "Secreta",
    rating: 4.5,
    reviewCount: 455,
    priceRange: "€5–10",
    type: "Restaurant",
    address: "R. da Árvore 7 e 9, 9200-087 Machico, Portugal",
    pricePerPerson: "€5–10 per person",
    phone: "+351 933 167 152",
    googleLocationCode: "P69M+7J Machico, Portugal",
    reportedBy: "177 people"
};

export interface MenuItem {
    id: number;
    name: { en: string; pt: string; de: string };
    description: { en: string; pt: string; de: string };
    price: number;
    image?: string;
    category: string;
}

export const menuItems: MenuItem[] = [
    {
        id: 1,
        name: {
            en: "Francesinha Especial",
            pt: "Francesinha Especial",
            de: "Francesinha Spezial"
        },
        description: {
            en: "Traditional Portuguese sandwich with sausage, ham, steak, and covered with melted cheese and a hot thick tomato and beer sauce.",
            pt: "Sanduíche tradicional portuguesa com linguiça, fiambre, bife e coberta com queijo derretido e um molho quente e espesso de tomate e cerveja.",
            de: "Traditionelles portugiesisches Sandwich mit Wurst, Schinken, Steak, überbacken mit Käse und einer heißen, dicken Tomaten-Bier-Soße."
        },
        price: 9.50,
        category: "Mains"
    },
    {
        id: 2,
        name: {
            en: "Bitoque",
            pt: "Bitoque",
            de: "Bitoque"
        },
        description: {
            en: "Steak with egg, fries, rice, and salad. A classic comfort food.",
            pt: "Bife com ovo, batatas fritas, arroz e salada. Uma comida de conforto clássica.",
            de: "Steak mit Ei, Pommes Frites, Reis und Salat. Ein klassisches Wohlfühlessen."
        },
        price: 8.50,
        category: "Mains"
    },
    {
        id: 3,
        name: {
            en: "Grilled Octopus",
            pt: "Polvo Grelhado",
            de: "Gegrillter Oktopus"
        },
        description: {
            en: "Tender octopus grilled with garlic and olive oil, served with roasted potatoes.",
            pt: "Polvo tenro grelhado com alho e azeite, servido com batatas assadas.",
            de: "Zarter Oktopus, gegrillt mit Knoblauch und Olivenöl, serviert mit Röstkartoffeln."
        },
        price: 12.00,
        category: "Seafood"
    },
    {
        id: 4,
        name: {
            en: "Soup of the Day",
            pt: "Sopa do Dia",
            de: "Suppe des Tages"
        },
        description: {
            en: "Freshly made soup with seasonal vegetables.",
            pt: "Sopa feita na hora com legumes da época.",
            de: "Frisch zubereitete Suppe mit Gemüse der Saison."
        },
        price: 2.50,
        category: "Starters"
    },
    {
        id: 5,
        name: {
            en: "Chocolate Mousse",
            pt: "Mousse de Chocolate",
            de: "Schokoladenmousse"
        },
        description: {
            en: "Rich and creamy homemade chocolate mousse.",
            pt: "Mousse de chocolate caseira rica e cremosa.",
            de: "Reichhaltiges und cremiges hausgemachtes Schokoladenmousse."
        },
        price: 3.50,
        category: "Desserts"
    },
    {
        id: 6,
        name: {
            en: "Espresso",
            pt: "Café Expresso",
            de: "Espresso"
        },
        description: {
            en: "Strong and aromatic coffee.",
            pt: "Café forte e aromático.",
            de: "Starker und aromatischer Kaffee."
        },
        price: 0.70,
        category: "Drinks"
    },
    {
        id: 7,
        name: {
            en: "Garlic Bread",
            pt: "Pão de Alho",
            de: "Knoblauchbrot"
        },
        description: {
            en: "Toasted bread with garlic butter and herbs.",
            pt: "Pão torrado com manteiga de alho e ervas.",
            de: "Geröstetes Brot mit Knoblauchbutter und Kräutern."
        },
        price: 2.00,
        category: "Starters"
    },
    {
        id: 8,
        name: {
            en: "Pastel de Nata",
            pt: "Pastel de Nata",
            de: "Pastel de Nata"
        },
        description: {
            en: "Portuguese egg tart pastry dusted with cinnamon.",
            pt: "Pastel de nata português polvilhado com canela.",
            de: "Portugiesisches Eiertörtchen mit Zimt bestreut."
        },
        price: 1.20,
        category: "Desserts"
    }
];

export const categories = ["Starters", "Mains", "Seafood", "Desserts", "Drinks"];
