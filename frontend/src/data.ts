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
    name: string;
    description: string;
    price: number;
    image?: string;
    category: string;
}

export const menuItems: MenuItem[] = [
    {
        id: 1,
        name: "Francesinha Especial",
        description: "Traditional Portuguese sandwich with sausage, ham, steak, and covered with melted cheese and a hot thick tomato and beer sauce.",
        price: 9.50,
        category: "Mains"
    },
    {
        id: 2,
        name: "Bitoque",
        description: "Steak with egg, fries, rice, and salad. A classic comfort food.",
        price: 8.50,
        category: "Mains"
    },
    {
        id: 3,
        name: "Grilled Octopus",
        description: "Tender octopus grilled with garlic and olive oil, served with roasted potatoes.",
        price: 12.00,
        category: "Seafood"
    },
    {
        id: 4,
        name: "Soup of the Day",
        description: "Freshly made soup with seasonal vegetables.",
        price: 2.50,
        category: "Starters"
    },
    {
        id: 5,
        name: "Chocolate Mousse",
        description: "Rich and creamy homemade chocolate mousse.",
        price: 3.50,
        category: "Desserts"
    },
    {
        id: 6,
        name: "Espresso",
        description: "Strong and aromatic coffee.",
        price: 0.70,
        category: "Drinks"
    },
    {
        id: 7,
        name: "Garlic Bread",
        description: "Toasted bread with garlic butter and herbs.",
        price: 2.00,
        category: "Starters"
    },
    {
        id: 8,
        name: "Pastel de Nata",
        description: "Portuguese egg tart pastry dusted with cinnamon.",
        price: 1.20,
        category: "Desserts"
    }
];

export const categories = ["Starters", "Mains", "Seafood", "Desserts", "Drinks"];
