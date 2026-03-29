export interface News {
    id: number;
    title: string;
    excerpt: string;
    date: string;
    imageUrl: string;
    category: string;
}

export const news: News[] = [
    {
        id: 1,
        title: "Point S 2026 tavaszi kampány indult",
        excerpt: "Fedezze fel legújabb promóciónkat és spóroljon a következő gumi vásárlásakor. Exkluzív ajánlatok várják!",
        date: "2026.03.28",
        imageUrl: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&q=80",
        category: "Kampány"
    },
    {
        id: 2,
        title: "Új szervizpontok nyíltak országszerte",
        excerpt: "A Point S hálózat tovább bővül - már 50+ helyszínen várjuk Önt professzionális szolgáltatásainkkal.",
        date: "2026.03.25",
        imageUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80",
        category: "Hírek"
    },
    {
        id: 3,
        title: "Téli gumik tárolása - tippek és tanácsok",
        excerpt: "Hogyan tároljuk helyesen téli gumiabroncsainkat? Szakértőink megosztják legjobb tanácsaikat.",
        date: "2026.03.20",
        imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80",
        category: "Tanácsok"
    },
    {
        id: 4,
        title: "Continental partnerség megerősítve",
        excerpt: "A Point S és Continental együttműködése új szintre lép. Még több prémium termék elérhető.",
        date: "2026.03.15",
        imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&q=80",
        category: "Partner"
    }
];