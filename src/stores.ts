import { CircleDot, Wind, Wrench, Settings, Droplets, Disc } from "lucide-react"

// Import store images
import store01 from "./assets/imgs/store-01.webp"
import store02 from "./assets/imgs/store-02.webp"
import store03 from "./assets/imgs/store-03.webp"
import store04 from "./assets/imgs/store-04.webp"
import store05 from "./assets/imgs/store-05.webp"
import store06 from "./assets/imgs/store-06.webp"
import store07 from "./assets/imgs/store-07.webp"
import store08 from "./assets/imgs/store-08.webp"
import store09 from "./assets/imgs/store-09.webp"
import store10 from "./assets/imgs/store-10.webp"
import store11 from "./assets/imgs/store-11.webp"
import store12 from "./assets/imgs/store-12.webp"

const storeImages = [
  store01, store02, store03, store04, store05, store06,
  store07, store08, store09, store10, store11, store12
];

// Helper to get a random image based on store ID to keep it consistent
const getRandomImage = (id: string) => {
  const index = parseInt(id) % storeImages.length;
  return storeImages[isNaN(index) ? 0 : index];
};

const withRandomImages = (storesList: any[]): Store[] => {
  return storesList.map(store => ({
    ...store,
    image: getRandomImage(store.id)
  }));
};

export interface Review {
  id: string
  userName: string
  rating: number
  date: string
  comment: string
  helpfulCount: number
}

export interface Store {
  id: string
  name: string
  address: string
  city: string
  zipCode: string
  distance: number
  rating: number
  reviewCount: number
  services: string[]
  phone: string
  openNow: boolean
  openHours: string
  image: string;
  isExpress: boolean;
  isFeatured?: boolean;
  position: {
    lat: number
    lng: number
  }
  reviews: Review[]
}

export const services = [
  { id: "tire-change", label: "Abroncscsere", icon: CircleDot },
  { id: "ac-service", label: "Klíma töltés", icon: Wind },
  { id: "flat-repair", label: "Defekt javítás", icon: Wrench },
  { id: "wheel-alignment", label: "Futómű beállítás", icon: Settings },
  { id: "oil-change", label: "Olajcsere", icon: Droplets },
  { id: "brake-service", label: "Fékszerviz", icon: Disc },
]

export const stores: Store[] = withRandomImages([
  // BUDAPEST
  {
    id: "1",
    name: "Premium Autószerviz Kft.",
    address: "Váci út 45",
    city: "Budapest",
    zipCode: "1134",
    distance: 0.8,
    rating: 4.9,
    reviewCount: 234,
    services: ["tire-change", "ac-service", "wheel-alignment", "oil-change"],
    phone: "+36 1 234 5678",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: true,
    isFeatured: true,
    position: { lat: 47.5162, lng: 19.0548 },
    reviews: [{ id: "r1", userName: "Kovács Péter", rating: 5, date: "2024. márc. 15.", comment: "Kiváló szolgáltatás!", helpfulCount: 12 }]
  },
  {
    id: "2",
    name: "Rapid Gumiszerviz",
    address: "Rákóczi út 78",
    city: "Budapest",
    zipCode: "1076",
    distance: 1.2,
    rating: 4.7,
    reviewCount: 189,
    services: ["tire-change", "flat-repair"],
    phone: "+36 1 345 6789",
    openNow: true,
    openHours: "07:00 - 19:00",
    isExpress: true,
    position: { lat: 47.4979, lng: 19.0704 },
    reviews: []
  },
  {
    id: "fehergyarmat-test",
    name: "Fehérgyarmati Teszt Szerviz",
    address: "Kossuth tér 1",
    city: "Fehérgyarmat",
    zipCode: "4900",
    distance: 0,
    rating: 4.8,
    reviewCount: 42,
    services: ["tire-change", "ac-service", "flat-repair", "oil-change"],
    phone: "+36 44 123 456",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: false,
    isFeatured: true,
    position: { lat: 47.9966044, lng: 22.5159935 },
    reviews: [
      { id: "r_fgy1", userName: "Szabó János", rating: 5, date: "2024. ápr. 01.", comment: "Nagyszerű, hogy már itt is van megbízható szerviz!", helpfulCount: 5 }
    ]
  },
  {
    id: "3",
    name: "City Autópark",
    address: "Hungária körút 112",
    city: "Budapest",
    zipCode: "1146",
    distance: 2.4,
    rating: 4.5,
    reviewCount: 98,
    services: ["oil-change", "brake-service"],
    phone: "+36 1 456 7890",
    openNow: false,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 47.5082, lng: 19.1002 },
    reviews: []
  },
  {
    id: "4",
    name: "Duna Gumi",
    address: "Bartók Béla út 33",
    city: "Budapest",
    zipCode: "1114",
    distance: 3.1,
    rating: 4.8,
    reviewCount: 156,
    services: ["tire-change", "wheel-alignment"],
    phone: "+36 1 567 8901",
    openNow: true,
    openHours: "08:00 - 20:00",
    isExpress: true,
    position: { lat: 47.4742, lng: 19.0398 },
    reviews: []
  },

  // DEBRECEN
  {
    id: "5",
    name: "Cívis Gumicenter",
    address: "Péterfia utca 45",
    city: "Debrecen",
    zipCode: "4024",
    distance: 210,
    rating: 4.6,
    reviewCount: 112,
    services: ["tire-change", "ac-service"],
    phone: "+36 52 123 456",
    openNow: true,
    openHours: "07:30 - 17:30",
    isExpress: false,
    isFeatured: true,
    position: { lat: 47.5316, lng: 21.6273 },
    reviews: [{ id: "r5", userName: "Molnár István", rating: 5, date: "2024. ápr. 01.", comment: "Profi csapat.", helpfulCount: 4 }]
  },
  {
    id: "6",
    name: "Hajdú Szerviz",
    address: "Csapó utca 30",
    city: "Debrecen",
    zipCode: "4029",
    distance: 212,
    rating: 4.4,
    reviewCount: 67,
    services: ["oil-change", "flat-repair"],
    phone: "+36 52 999 888",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: false,
    position: { lat: 47.5289, lng: 21.6156 },
    reviews: [
      { "id": "r6", "userName": "Kovács Petra", "rating": 5, "date": "2024. ápr. 05.", "comment": "Minden rendben ment, gyorsak és kedvesek voltak.", "helpfulCount": 2 },
      { "id": "r7", "userName": "Nagy László", "rating": 4, "date": "2024. ápr. 10.", "comment": "Kicsit nehéz volt parkolni a közelben, de a kiszolgálás hibátlan.", "helpfulCount": 1 },
      { "id": "r8", "userName": "Szabó Zoltán", "rating": 5, "date": "2024. ápr. 12.", "comment": "Csak ajánlani tudom mindenkinek! Korrekt árak.", "helpfulCount": 8 },
      { "id": "r9", "userName": "Tóth Anikó", "rating": 5, "date": "2024. ápr. 15.", "comment": "Ilyen segítőkész csapattal még nem találkoztam. Köszönöm!", "helpfulCount": 3 },
      { "id": "r10", "userName": "Horváth Márk", "rating": 3, "date": "2024. ápr. 18.", "comment": "A termék szuper, de a szállítás a vártnál két nappal tovább tartott.", "helpfulCount": 0 },
      { "id": "r11", "userName": "Varga Melinda", "rating": 5, "date": "2024. ápr. 20.", "comment": "Precíz munkavégzés, tiszta környezet. 5 csillag.", "helpfulCount": 5 },
      { "id": "r12", "userName": "Kiss Gábor", "rating": 4, "date": "2024. ápr. 22.", "comment": "Megbízható bolt, biztosan rendelek még tőlük.", "helpfulCount": 1 },
      { "id": "r13", "userName": "Fekete Bence", "rating": 5, "date": "2024. ápr. 25.", "comment": "Profi hozzáállás, rugalmas időpontfoglalás.", "helpfulCount": 2 },
      { "id": "r14", "userName": "Papp Krisztina", "rating": 5, "date": "2024. ápr. 28.", "comment": "Minőségi szolgáltatás, pont amire szükségem volt.", "helpfulCount": 4 },
      { "id": "r15", "userName": "Németh Tamás", "rating": 2, "date": "2024. máj. 02.", "comment": "Sajnos nem azt kaptam, amit vártam, de az ügyfélszolgálat legalább gyorsan reagált.", "helpfulCount": 12 },
      { "id": "r16", "userName": "Balogh Edina", "rating": 5, "date": "2024. máj. 05.", "comment": "Nagyon elégedett vagyok a végeredménnyel, szuper lett!", "helpfulCount": 6 },
      { "id": "r17", "userName": "Takács Péter", "rating": 4, "date": "2024. máj. 08.", "comment": "Korrekt tájékoztatás, semmi apróbetűs rész.", "helpfulCount": 3 },
      { "id": "r18", "userName": "Juhász Eszter", "rating": 5, "date": "2024. máj. 10.", "comment": "Kedves és hozzáértő szakemberek. Csak így tovább!", "helpfulCount": 1 },
      { "id": "r19", "userName": "Mészáros Ádám", "rating": 5, "date": "2024. máj. 12.", "comment": "Minden a megbeszéltek szerint történt. Maximálisan elégedett vagyok.", "helpfulCount": 0 },
      { "id": "r20", "userName": "Simon Orsolya", "rating": 3, "date": "2024. máj. 15.", "comment": "Az ár-érték arány rendben van, de a kommunikáción lehetne javítani.", "helpfulCount": 2 }
    ]
  },

  // SZEGED
  {
    id: "7",
    name: "Tisza Gumi",
    address: "Mars tér 12",
    city: "Szeged",
    zipCode: "6724",
    distance: 167,
    rating: 4.9,
    reviewCount: 145,
    services: ["tire-change", "wheel-alignment", "brake-service"],
    phone: "+36 62 234 567",
    openNow: true,
    openHours: "07:00 - 19:00",
    isExpress: true,
    isFeatured: true,
    position: { lat: 46.2612, lng: 20.1523 },
    reviews: []
  },
  {
    id: "8",
    name: "Napfény Autó",
    address: "Szabadkai út 45",
    city: "Szeged",
    zipCode: "6723",
    distance: 170,
    rating: 4.3,
    reviewCount: 54,
    services: ["ac-service", "oil-change"],
    phone: "+36 62 555 444",
    openNow: false,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 46.2345, lng: 20.1567 },
    reviews: []
  },

  // MISKOLC
  {
    id: "9",
    name: "Bükk Autó",
    address: "Széchenyi utca 89",
    city: "Miskolc",
    zipCode: "3530",
    distance: 175,
    rating: 4.7,
    reviewCount: 121,
    services: ["tire-change", "flat-repair", "oil-change"],
    phone: "+36 46 123 456",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: true,
    position: { lat: 48.1035, lng: 20.7784 },
    reviews: []
  },

  // PÉCS
  {
    id: "10",
    name: "Mecsek Gumi",
    address: "Rákóczi út 56",
    city: "Pécs",
    zipCode: "7622",
    distance: 197,
    rating: 4.8,
    reviewCount: 167,
    services: ["tire-change", "ac-service", "wheel-alignment"],
    phone: "+36 72 234 567",
    openNow: true,
    openHours: "07:30 - 18:30",
    isExpress: true,
    isFeatured: true,
    position: { lat: 46.0756, lng: 18.2289 },
    reviews: []
  },

  // GYŐR
  {
    id: "11",
    name: "Rába Kerék",
    address: "Árpád út 23",
    city: "Győr",
    zipCode: "9022",
    distance: 122,
    rating: 4.5,
    reviewCount: 89,
    services: ["tire-change", "brake-service"],
    phone: "+36 96 234 567",
    openNow: true,
    openHours: "07:30 - 17:30",
    isExpress: false,
    position: { lat: 47.6812, lng: 17.6289 },
    reviews: []
  },

  // KECSKEMÉT
  {
    id: "12",
    name: "Hírös Gumi",
    address: "Nagykőrösi utca 56",
    city: "Kecskemét",
    zipCode: "6000",
    distance: 85,
    rating: 4.9,
    reviewCount: 201,
    services: ["tire-change", "ac-service", "flat-repair"],
    phone: "+36 76 123 456",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: true,
    isFeatured: true,
    position: { lat: 46.9081, lng: 19.6913 },
    reviews: []
  },

  // SZÉKESFEHÉRVÁR
  {
    id: "13",
    name: "Alba Szerviz",
    address: "Palotai út 23",
    city: "Székesfehérvár",
    zipCode: "8001",
    distance: 67,
    rating: 4.6,
    reviewCount: 78,
    services: ["oil-change", "wheel-alignment"],
    phone: "+36 22 234 567",
    openNow: true,
    openHours: "07:30 - 17:30",
    isExpress: false,
    position: { lat: 47.1923, lng: 18.4156 },
    reviews: []
  },

  // NYÍREGYHÁZA
  {
    id: "14",
    name: "Nyírség Gumi",
    address: "Bethlen Gábor utca 34",
    city: "Nyíregyháza",
    zipCode: "4400",
    distance: 230,
    rating: 4.7,
    reviewCount: 92,
    services: ["tire-change", "flat-repair"],
    phone: "+36 42 123 456",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: false,
    position: { lat: 47.9553, lng: 21.7167 },
    reviews: []
  },

  // SZOLNOK
  {
    id: "15",
    name: "Tisza-parti Szerviz",
    address: "Baross Gábor út 45",
    city: "Szolnok",
    zipCode: "5000",
    distance: 95,
    rating: 4.4,
    reviewCount: 61,
    services: ["oil-change", "ac-service"],
    phone: "+36 56 123 456",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 47.1621, lng: 20.1825 },
    reviews: []
  },

  // TATABÁNYA
  {
    id: "16",
    name: "Vértes Autó",
    address: "Győri út 67",
    city: "Tatabánya",
    zipCode: "2800",
    distance: 55,
    rating: 4.5,
    reviewCount: 43,
    services: ["tire-change", "wheel-alignment"],
    phone: "+36 34 123 456",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: false,
    position: { lat: 47.5696, lng: 18.4049 },
    reviews: []
  },

  // KAPOSVÁR
  {
    id: "17",
    name: "Somogy Gumi",
    address: "Fő utca 78",
    city: "Kaposvár",
    zipCode: "7400",
    distance: 185,
    rating: 4.8,
    reviewCount: 88,
    services: ["tire-change", "ac-service", "flat-repair"],
    phone: "+36 82 123 456",
    openNow: true,
    openHours: "07:30 - 18:00",
    isExpress: true,
    position: { lat: 46.3594, lng: 17.7968 },
    reviews: []
  },

  // ÉRD
  {
    id: "18",
    name: "Érdi Profi Szerviz",
    address: "Budai út 12",
    city: "Érd",
    zipCode: "2030",
    distance: 15,
    rating: 4.9,
    reviewCount: 156,
    services: ["oil-change", "brake-service", "wheel-alignment"],
    phone: "+36 23 456 789",
    openNow: true,
    openHours: "08:00 - 19:00",
    isExpress: true,
    position: { lat: 47.3800, lng: 18.9100 },
    reviews: []
  },

  // VESZPRÉM
  {
    id: "19",
    name: "Bakony Autóház",
    address: "Budapest út 67",
    city: "Veszprém",
    zipCode: "8200",
    distance: 110,
    rating: 4.7,
    reviewCount: 132,
    services: ["tire-change", "ac-service"],
    phone: "+36 88 123 456",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: false,
    position: { lat: 47.0929, lng: 17.9135 },
    reviews: []
  },

  // BÉKÉSCSABA
  {
    id: "20",
    name: "Csaba Gumi",
    address: "Andrássy út 56",
    city: "Békéscsaba",
    zipCode: "5600",
    distance: 200,
    rating: 4.6,
    reviewCount: 76,
    services: ["tire-change", "flat-repair"],
    phone: "+36 66 123 456",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 46.6735, lng: 21.0877 },
    reviews: []
  },

  // ZALAEGERSZEG
  {
    id: "21",
    name: "Göcsej Szerviz",
    address: "Mártírok útja 34",
    city: "Zalaegerszeg",
    zipCode: "8900",
    distance: 205,
    rating: 4.8,
    reviewCount: 110,
    services: ["tire-change", "wheel-alignment", "oil-change"],
    phone: "+36 92 123 456",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: true,
    position: { lat: 46.8417, lng: 16.8416 },
    reviews: []
  },

  // SOPRON
  {
    id: "22",
    name: "Lővér Gumi",
    address: "Lackner Kristóf utca 45",
    city: "Sopron",
    zipCode: "9400",
    distance: 215,
    rating: 4.9,
    reviewCount: 142,
    services: ["tire-change", "ac-service", "flat-repair"],
    phone: "+36 99 123 456",
    openNow: true,
    openHours: "08:00 - 19:00",
    isExpress: true,
    position: { lat: 47.6851, lng: 16.5903 },
    reviews: []
  },

  // EGER
  {
    id: "23",
    name: "Egri Kerekek",
    address: "Széchenyi utca 45",
    city: "Eger",
    zipCode: "3300",
    distance: 130,
    rating: 4.7,
    reviewCount: 95,
    services: ["tire-change", "brake-service"],
    phone: "+36 36 123 456",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: false,
    position: { lat: 47.9025, lng: 20.3772 },
    reviews: []
  },

  // NAGYKANIZSA
  {
    id: "24",
    name: "Kanizsa Gumi",
    address: "Erzsébet tér 1",
    city: "Nagykanizsa",
    zipCode: "8800",
    distance: 210,
    rating: 4.5,
    reviewCount: 62,
    services: ["tire-change", "oil-change"],
    phone: "+36 93 123 456",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 46.4500, lng: 17.0000 },
    reviews: []
  },

  // DUNAKESZI
  {
    id: "25",
    name: "Dunakeszi Express",
    address: "Fő út 110",
    city: "Dunakeszi",
    zipCode: "2120",
    distance: 18,
    rating: 4.8,
    reviewCount: 115,
    services: ["flat-repair", "ac-service"],
    phone: "+36 27 123 456",
    openNow: true,
    openHours: "07:00 - 20:00",
    isExpress: true,
    position: { lat: 47.6300, lng: 19.1300 },
    reviews: []
  },

  // HÓDMEZŐVÁSÁRHELY
  {
    id: "26",
    name: "Vásárhelyi Autó",
    address: "Andrássy út 2",
    city: "Hódmezővásárhely",
    zipCode: "6800",
    distance: 180,
    rating: 4.4,
    reviewCount: 45,
    services: ["tire-change", "brake-service"],
    phone: "+36 62 888 777",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 46.4167, lng: 20.3333 },
    reviews: []
  },

  // DUNAFÖLDVÁR (Példa egy kisebb városra)
  {
    id: "27",
    name: "Földvári Gumi-Mester",
    address: "Mészáros utca 5",
    city: "Dunaföldvár",
    zipCode: "7020",
    distance: 90,
    rating: 4.9,
    reviewCount: 128,
    services: ["tire-change", "wheel-alignment", "flat-repair"],
    phone: "+36 75 123 456",
    openNow: true,
    openHours: "07:00 - 18:00",
    isExpress: true,
    position: { lat: 46.8000, lng: 18.9100 },
    reviews: []
  },

  {
    id: "37",
    name: "Kiskun Gumi-Mester",
    address: "Izsáki út 12",
    city: "Kecskemét",
    zipCode: "6000",
    distance: 88,
    rating: 4.7,
    reviewCount: 142,
    services: ["tire-change", "wheel-alignment", "flat-repair"],
    phone: "+36 76 555 123",
    openNow: true,
    openHours: "07:30 - 17:30",
    isExpress: true,
    position: { lat: 46.8950, lng: 19.6720 },
    reviews: [{ id: "r37", userName: "Kiss Béla", rating: 5, date: "2024. márc. 02.", comment: "Gyorsak és pontosak.", helpfulCount: 3 }]
  },
  {
    id: "38",
    name: "Zala Autó-Klinika",
    address: "Balatoni út 5",
    city: "Zalaegerszeg",
    zipCode: "8900",
    distance: 215,
    rating: 4.5,
    reviewCount: 89,
    services: ["oil-change", "brake-service", "ac-service"],
    phone: "+36 92 333 444",
    openNow: true,
    openHours: "08:00 - 18:00",
    isExpress: false,
    position: { lat: 46.8450, lng: 16.8520 },
    reviews: []
  },
  {
    id: "39",
    name: "Sopron-Kerék Kft.",
    address: "Győri út 32",
    city: "Sopron",
    zipCode: "9400",
    distance: 210,
    rating: 4.8,
    reviewCount: 176,
    services: ["tire-change", "flat-repair", "wheel-alignment"],
    phone: "+36 99 444 555",
    openNow: true,
    openHours: "07:00 - 19:00",
    isExpress: true,
    position: { lat: 47.6820, lng: 16.6050 },
    reviews: []
  },
  {
    id: "40",
    name: "Vasi Gyorsszerviz",
    address: "Zanati út 4",
    city: "Szombathely",
    zipCode: "9700",
    distance: 222,
    rating: 4.6,
    reviewCount: 94,
    services: ["oil-change", "ac-service", "brake-service"],
    phone: "+36 94 111 222",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 47.2320, lng: 16.6350 },
    reviews: []
  },
  {
    id: "41",
    name: "Érdi Gumi-Stop",
    address: "Vajda utca 21",
    city: "Érd",
    zipCode: "2030",
    distance: 18,
    rating: 4.9,
    reviewCount: 210,
    services: ["tire-change", "flat-repair", "wheel-alignment"],
    phone: "+36 23 888 999",
    openNow: true,
    openHours: "08:00 - 20:00",
    isExpress: true,
    position: { lat: 47.3850, lng: 18.9220 },
    reviews: [{ id: "r41", userName: "Szőke Márk", rating: 5, date: "2024. feb. 15.", comment: "Profi gép park!", helpfulCount: 6 }]
  },
  {
    id: "42",
    name: "Dunakeszi Kerék-Tár",
    address: "Pesti út 44",
    city: "Dunakeszi",
    zipCode: "2120",
    distance: 22,
    rating: 4.7,
    reviewCount: 115,
    services: ["tire-change", "ac-service"],
    phone: "+36 27 666 777",
    openNow: true,
    openHours: "07:30 - 18:30",
    isExpress: false,
    position: { lat: 47.6250, lng: 19.1420 },
    reviews: []
  },
  {
    id: "43",
    name: "Gödöllő Auto-Centrum",
    address: "Szabadság út 15",
    city: "Gödöllő",
    zipCode: "2100",
    distance: 28,
    rating: 4.5,
    reviewCount: 132,
    services: ["oil-change", "brake-service", "wheel-alignment"],
    phone: "+36 28 444 111",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: true,
    position: { lat: 47.5950, lng: 19.3550 },
    reviews: []
  },
  {
    id: "44",
    name: "Váci Gumi-Doktor",
    address: "Balassagyarmati út 2",
    city: "Vác",
    zipCode: "2600",
    distance: 35,
    rating: 4.4,
    reviewCount: 68,
    services: ["tire-change", "flat-repair"],
    phone: "+36 27 333 999",
    openNow: false,
    openHours: "08:00 - 16:30",
    isExpress: false,
    position: { lat: 47.7850, lng: 19.1350 },
    reviews: []
  },
  {
    id: "45",
    name: "Szentendrei Szerviz-Pont",
    address: "Duna korzó 10",
    city: "Szentendre",
    zipCode: "2000",
    distance: 20,
    rating: 4.9,
    reviewCount: 154,
    services: ["ac-service", "oil-change", "brake-service"],
    phone: "+36 26 555 666",
    openNow: true,
    openHours: "08:00 - 19:00",
    isExpress: true,
    position: { lat: 47.6680, lng: 19.0750 },
    reviews: []
  },
  {
    id: "46",
    name: "Budaörsi Kerék-Ház",
    address: "Szabadság út 120",
    city: "Budaörs",
    zipCode: "2040",
    distance: 12,
    rating: 4.8,
    reviewCount: 287,
    services: ["tire-change", "wheel-alignment", "ac-service"],
    phone: "+36 23 111 000",
    openNow: true,
    openHours: "07:00 - 20:00",
    isExpress: true,
    position: { lat: 47.4620, lng: 18.9550 },
    reviews: []
  },
  {
    id: "47",
    name: "Pápai Gumi-Mester",
    address: "Győri út 15",
    city: "Pápa",
    zipCode: "8500",
    distance: 155,
    rating: 4.6,
    reviewCount: 52,
    services: ["tire-change", "flat-repair"],
    phone: "+36 89 222 333",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 47.3250, lng: 17.4650 },
    reviews: []
  },
  {
    id: "48",
    name: "Szolnoki Autó-Vár",
    address: "József Attila út 3",
    city: "Szolnok",
    zipCode: "5000",
    distance: 98,
    rating: 4.7,
    reviewCount: 110,
    services: ["oil-change", "brake-service", "ac-service"],
    phone: "+36 56 444 888",
    openNow: true,
    openHours: "07:30 - 18:00",
    isExpress: true,
    position: { lat: 47.1750, lng: 20.1950 },
    reviews: []
  },
  {
    id: "49",
    name: "Siófok Gumi-Sokk",
    address: "Fő utca 200",
    city: "Siófok",
    zipCode: "8600",
    distance: 105,
    rating: 4.8,
    reviewCount: 198,
    services: ["tire-change", "flat-repair", "ac-service"],
    phone: "+36 84 111 999",
    openNow: true,
    openHours: "08:00 - 20:00",
    isExpress: true,
    position: { lat: 46.9050, lng: 18.0550 },
    reviews: [{ id: "r49", userName: "Balaton Gábor", rating: 5, date: "2024. márc. 20.", comment: "Nyaralás alatt kaptam defektet, azonnal segítettek!", helpfulCount: 15 }]
  },
  {
    id: "50",
    name: "Balatonfüredi Szerviz",
    address: "71-es út 12",
    city: "Balatonfüred",
    zipCode: "8230",
    distance: 125,
    rating: 4.6,
    reviewCount: 76,
    services: ["oil-change", "wheel-alignment"],
    phone: "+36 87 555 444",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 46.9550, lng: 17.8850 },
    reviews: []
  },
  {
    id: "51",
    name: "Mosonmagyaróvári Kerék",
    address: "Királyhidai út 4",
    city: "Mosonmagyaróvár",
    zipCode: "9200",
    distance: 160,
    rating: 4.7,
    reviewCount: 112,
    services: ["tire-change", "flat-repair", "wheel-alignment"],
    phone: "+36 96 777 888",
    openNow: true,
    openHours: "07:30 - 18:30",
    isExpress: true,
    position: { lat: 47.8750, lng: 17.2650 },
    reviews: []
  },
  {
    id: "52",
    name: "Keszthelyi Autó-Doki",
    address: "Tapolcai út 15",
    city: "Keszthely",
    zipCode: "8360",
    distance: 190,
    rating: 4.5,
    reviewCount: 84,
    services: ["oil-change", "ac-service", "brake-service"],
    phone: "+36 83 222 111",
    openNow: true,
    openHours: "08:00 - 17:00",
    isExpress: false,
    position: { lat: 46.7680, lng: 17.2430 },
    reviews: []
  },
  {
    id: "53",
    name: "Szekszárdi Gumi-Király",
    address: "Tartsay Vilmos út 22",
    city: "Szekszárd",
    zipCode: "7100",
    distance: 145,
    rating: 4.8,
    reviewCount: 125,
    services: ["tire-change", "flat-repair", "wheel-alignment"],
    phone: "+36 74 333 222",
    openNow: true,
    openHours: "07:00 - 18:00",
    isExpress: true,
    position: { lat: 46.3500, lng: 18.7050 },
    reviews: []
  },
  {
    id: "54",
    name: "Békési Szerviz",
    address: "Széchenyi utca 12",
    city: "Békés",
    zipCode: "5630",
    distance: 210,
    rating: 4.4,
    reviewCount: 41,
    services: ["tire-change", "oil-change"],
    phone: "+36 66 222 111",
    openNow: true,
    openHours: "08:00 - 16:00",
    isExpress: false,
    position: { lat: 46.7750, lng: 21.1250 },
    reviews: []
  },
  {
    id: "55",
    name: "Csongrádi Gumi-Centrum",
    address: "Fő utca 45",
    city: "Csongrád",
    zipCode: "6640",
    distance: 155,
    rating: 4.7,
    reviewCount: 65,
    services: ["tire-change", "ac-service"],
    phone: "+36 63 444 555",
    openNow: true,
    openHours: "08:00 - 17:30",
    isExpress: false,
    position: { lat: 46.7150, lng: 20.1450 },
    reviews: []
  },
  {
    id: "56",
    name: "Hatvani Gyorsszerviz",
    address: "Horváth Mihály út 1",
    city: "Hatvan",
    zipCode: "3000",
    distance: 60,
    rating: 4.9,
    reviewCount: 138,
    services: ["flat-repair", "oil-change", "wheel-alignment"],
    phone: "+36 37 111 222",
    openNow: true,
    openHours: "07:00 - 19:00",
    image: "",
    isExpress: true,
    position: { lat: 47.6650, lng: 19.6850 },
    reviews: []
  }
]);


// import { CircleDot, Wind, Wrench, Settings, Droplets, Disc } from "lucide-react"
//
// export interface Review {
//   id: string
//   userName: string
//   rating: number
//   date: string
//   comment: string
//   helpfulCount: number
// }
//
// export interface Store {
//   id: string
//   name: string
//   address: string
//   city: string
//   zipCode: string
//   distance: number
//   rating: number
//   reviewCount: number
//   services: string[]
//   phone: string
//   openNow: boolean
//   openHours: string
//   image: string
//   isExpress: boolean
//   position: {
//     lat: number
//     lng: number
//   }
//   reviews: Review[]
// }
//
// export const services = [
//   { id: "tire-change", label: "Abroncscsere", icon: CircleDot },
//   { id: "ac-service", label: "Klíma töltés", icon: Wind },
//   { id: "flat-repair", label: "Defekt javítás", icon: Wrench },
//   { id: "wheel-alignment", label: "Futómű beállítás", icon: Settings },
//   { id: "oil-change", label: "Olajcsere", icon: Droplets },
//   { id: "brake-service", label: "Fékszerviz", icon: Disc },
// ]
//
// export const stores: Store[] = [
//   {
//     id: "1",
//     name: "Premium Autószerviz Kft.",
//     address: "Váci út 45",
//     city: "Budapest",
//     zipCode: "1134",
//     distance: 0.8,
//     rating: 4.9,
//     reviewCount: 234,
//     services: ["tire-change", "ac-service", "wheel-alignment", "oil-change"],
//     phone: "+36 1 234 5678",
//     openNow: true,
//     openHours: "08:00 - 18:00",
//     isExpress: true,
//     position: { lat: 47.5162, lng: 19.0548 },
//     reviews: [
//       {
//         id: "r1",
//         userName: "Kovács Péter",
//         rating: 5,
//         date: "2024. márc. 15.",
//         comment: "Kiváló szolgáltatás! Gyorsan megcsinálták a kerekeket, és nagyon barátságos volt a személyzet. Csak ajánlani tudom mindenkinek!",
//         helpfulCount: 12
//       },
//       {
//         id: "r2",
//         userName: "Nagy Anna",
//         rating: 5,
//         date: "2024. márc. 10.",
//         comment: "Már harmadszor voltam náluk, mindig elégedett voltam. Profi munka, tiszta szerviz.",
//         helpfulCount: 8
//       },
//       {
//         id: "r3",
//         userName: "Szabó Gábor",
//         rating: 4,
//         date: "2024. febr. 28.",
//         comment: "Jó árak, megfelelő minőség. Egy kicsit sokat kellett várni, de megérte.",
//         helpfulCount: 5
//       },
//       {
//         id: "r3_1",
//         userName: "Tóth Eszter",
//         rating: 5,
//         date: "2024. márc. 20.",
//         comment: "Nagyon profi csapat, csak ide hordom az autómat.",
//         helpfulCount: 2
//       },
//       {
//         id: "r3_2",
//         userName: "Kiss Lajos",
//         rating: 5,
//         date: "2024. márc. 18.",
//         comment: "Korrekt tájékoztatás, precíz munkavégzés.",
//         helpfulCount: 4
//       }
//     ]
//   },
//   {
//     id: "2",
//     name: "Rapid Gumiszerviz",
//     address: "Király utca 12",
//     city: "Pécs",
//     zipCode: "7621",
//     distance: 1.2,
//     rating: 4.7,
//     reviewCount: 189,
//     services: ["tire-change", "flat-repair", "wheel-alignment"],
//     phone: "+36 72 345 678",
//     openNow: true,
//     openHours: "07:00 - 19:00",
//     isExpress: true,
//     position: { lat: 46.0727, lng: 18.2323 },
//     reviews: [
//       {
//         id: "r4",
//         userName: "Horváth Béla",
//         rating: 5,
//         date: "2024. jan. 20.",
//         comment: "Nagyon segítőkészek voltak a defekt javításánál.",
//         helpfulCount: 3
//       },
//       {
//         id: "r4_1",
//         userName: "Varga Zoltán",
//         rating: 4,
//         date: "2024. jan. 25.",
//         comment: "Gyorsak voltak, de az ár kicsit magasabb a vártnál.",
//         helpfulCount: 1
//       }
//     ]
//   },
//   {
//     id: "3",
//     name: "AutoMax Centrum",
//     address: "Széchenyi utca 1",
//     city: "Debrecen",
//     zipCode: "4024",
//     distance: 2.4,
//     rating: 4.8,
//     reviewCount: 312,
//     services: ["tire-change", "ac-service", "flat-repair", "oil-change", "brake-service"],
//     phone: "+36 52 456 789",
//     openNow: false,
//     openHours: "08:00 - 17:00",
//     isExpress: true,
//     position: { lat: 47.5316, lng: 21.6273 },
//     reviews: [
//       {
//         id: "r3_101",
//         userName: "Molnár István",
//         rating: 5,
//         date: "2024. ápr. 01.",
//         comment: "A legjobb szerviz Debrecenben. Mindig ide járok olajcserére.",
//         helpfulCount: 7
//       },
//       {
//         id: "r3_102",
//         userName: "Balogh Krisztina",
//         rating: 5,
//         date: "2024. márc. 12.",
//         comment: "Szuper gyors klímatöltés, köszönöm!",
//         helpfulCount: 3
//       },
//       {
//         id: "r3_103",
//         userName: "Fekete Tamás",
//         rating: 4,
//         date: "2024. febr. 15.",
//         comment: "Megbízhatóak, csak néha nehéz időpontot kapni.",
//         helpfulCount: 0
//       }
//     ]
//   },
//   {
//     id: "4",
//     name: "City Gumiház",
//     address: "Tisza Lajos körút 45",
//     city: "Szeged",
//     zipCode: "6720",
//     distance: 3.1,
//     rating: 4.6,
//     reviewCount: 156,
//     services: ["tire-change", "wheel-alignment"],
//     phone: "+36 62 567 890",
//     openNow: true,
//     openHours: "08:00 - 20:00",
//     isExpress: false,
//     position: { lat: 46.2530, lng: 20.1414 },
//     reviews: []
//   },
//   {
//     id: "5",
//     name: "Euro Autó Szerviz",
//     address: "Kisfaludy utca 2",
//     city: "Győr",
//     zipCode: "9021",
//     distance: 4.5,
//     rating: 4.5,
//     reviewCount: 98,
//     services: ["tire-change", "ac-service", "oil-change", "brake-service"],
//     phone: "+36 96 678 901",
//     openNow: true,
//     openHours: "07:30 - 18:30",
//     isExpress: false,
//     position: { lat: 47.6875, lng: 17.6316 },
//     reviews: []
//   },
//   {
//     id: "6",
//     name: "Profi Kerékszerviz",
//     address: "Ady Endre utca 14",
//     city: "Miskolc",
//     zipCode: "3530",
//     distance: 5.8,
//     rating: 4.4,
//     reviewCount: 87,
//     services: ["tire-change", "flat-repair", "wheel-alignment"],
//     phone: "+36 46 789 012",
//     openNow: false,
//     openHours: "09:00 - 17:00",
//     isExpress: false,
//     position: { lat: 48.1035, lng: 20.7784 },
//     reviews: [
//        {
//         id: "r6_1",
//         userName: "Papp Imre",
//         rating: 4,
//         date: "2024. jan. 05.",
//         comment: "Korrekt munka, reális árak.",
//         helpfulCount: 2
//       }
//     ]
//   },
//   {
//     id: "7",
//     name: "Dunai Autószerviz",
//     address: "Hunyadi utca 5",
//     city: "Veszprém",
//     zipCode: "8200",
//     distance: 1.5,
//     rating: 4.9,
//     reviewCount: 267,
//     services: ["tire-change", "ac-service", "flat-repair", "wheel-alignment", "oil-change", "brake-service"],
//     phone: "+36 88 890 123",
//     openNow: true,
//     openHours: "06:00 - 22:00",
//     isExpress: true,
//     position: { lat: 47.0929, lng: 17.9135 },
//     reviews: [
//       {
//         id: "r7_1",
//         userName: "Somogyi László",
//         rating: 5,
//         date: "2024. márc. 25.",
//         comment: "Hajnali defektem volt, és azonnal fogadtak. Életmentők!",
//         helpfulCount: 15
//       },
//       {
//         id: "r7_2",
//         userName: "Takács Beáta",
//         rating: 5,
//         date: "2024. márc. 22.",
//         comment: "Profi felszerelés, tiszta környezet. Maximális elégedettség.",
//         helpfulCount: 4
//       }
//     ]
//   },
//   {
//     id: "8",
//     name: "Pest Gumicentrum",
//     address: "Kossuth utca 20",
//     city: "Székesfehérvár",
//     zipCode: "8000",
//     distance: 7.2,
//     rating: 4.3,
//     reviewCount: 64,
//     services: ["tire-change", "flat-repair"],
//     phone: "+36 22 901 234",
//     openNow: true,
//     openHours: "08:00 - 16:00",
//     isExpress: false,
//     position: { lat: 47.1860, lng: 18.4221 },
//     reviews: []
//   },
//   {
//     id: "9",
//     name: "Nemsokára zárva szerviz",
//     address: "Rákóczi út 10",
//     city: "Kecskemét",
//     zipCode: "6000",
//     distance: 3.5,
//     rating: 4.2,
//     reviewCount: 45,
//     services: ["tire-change", "oil-change"],
//     phone: "+36 76 123 456",
//     openNow: true,
//     openHours: "08:00 - 14:30",
//     isExpress: false,
//     position: { lat: 46.9081, lng: 19.6913 },
//     reviews: [
//       {
//         id: "r9_1",
//         userName: "Kelemen Ottó",
//         rating: 3,
//         date: "2024. febr. 10.",
//         comment: "Kicsit siettettek a zárás miatt, de a munka kész lett.",
//         helpfulCount: 1
//       }
//     ]
//   },
// ]
