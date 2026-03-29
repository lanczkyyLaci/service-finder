import ad1 from './assets/imgs/ad-1.webp'
import ad2 from './assets/imgs/ad-2.webp'
import ad3 from './assets/imgs/ad-3.webp'
import ad4 from './assets/imgs/ad-4.webp'


export interface Ad {
    id: number;
    title: string;
    description: string;
    price?: string;
    badge: string;
    imageUrl: string;
}

export const ads: Ad[] = [
    {
        id: 1,
        title: "155/70R13 Nyári Gumi",
        description: "Olcsóbb kategória - kis méret. Kiváló ár-érték arányú Point S gumi, ideális városi használatra.",
        price: "18 000 Ft",
        badge: "Akció",
        imageUrl: ad1
    },
    {
        id: 2,
        title: "205/55R16 Nyári Gumi",
        description: "Közepes méret - leggyakoribb. A legnépszerűbb méret, kiváló tapadás és tartósság.",
        price: "25 200 Ft",
        badge: "Népszerű",
        imageUrl: ad2
    },
    {
        id: 3,
        title: "Michelin Akció",
        description: "4 db gumi vásárlása esetén akár 15 000 - 30 000 Ft utalvány! Csak Point S szervizekben.",
        price: "30 000 Ft",
        badge: "Kupon",
        imageUrl: ad3
    },
    {
        id: 4,
        title: "215/55R18 Nyári Gumi",
        description: "Nagyobb méret SUV és crossover járművekhez. Prémium minőség kedvező áron.",
        price: "26 400 Ft",
        badge: "Új",
        imageUrl: ad4
    },
    {
        id: 5,
        title: "185/65R15 Téli Gumi",
        description: "Téli szezonra ideális választás. Biztonságos vezetés hóban és jégen.",
        price: "21 600 Ft",
        badge: "Téli",
        imageUrl: ad1
    },
    {
        id: 6,
        title: "Tavaszi Nyereményjáték",
        description: "Időszakos promóciók és sorsolások. Vásárolj és nyerj értékes ajándékokat!",
        badge: "Játék",
        imageUrl: ad2
    }
];