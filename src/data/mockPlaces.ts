// src/data/mockPlaces.ts

export interface Place {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  visited: boolean;
}

export const mockPlaces: Place[] = [
  {
    id: "1",
    name: "Great Wall of China",
    location: "China",
    description: "An ancient series of walls and fortifications built to protect Chinese states.",
    image: "https://cdn.britannica.com/89/179589-138-3EE27C94/Overview-Great-Wall-of-China.jpg?w=800&h=450&c=crop",
    visited: false,
  },
  {
    id: "2",
    name: "Taj Mahal",
    location: "India",
    description: "A magnificent white marble mausoleum commissioned by Mughal emperor Shah Jahan.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg",
    visited: false,
  },
  {
    id: "3",
    name: "Pyramids of Giza",
    location: "Egypt",
    description: "The last surviving of the Seven Wonders of the Ancient World.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Kheops-Pyramid.jpg",
    visited: false,
  },
  {
    id: "4",
    name: "Colosseum",
    location: "Rome, Italy",
    description: "An iconic symbol of Imperial Rome, once used for gladiatorial contests.",
    image: "https://img.freepik.com/free-photo/beautiful-shot-famous-roman-colosseum-amphitheater-breathtaking-sky-sunrise_181624-6998.jpg",
    visited: false,
  },
  {
    id: "5",
    name: "Machu Picchu",
    location: "Peru",
    description: "A 15th-century Inca citadel situated on a mountain ridge.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Machu_Picchu%2C_Peru.jpg",
    visited: false,
  },
  {
    id: "6",
    name: "Petra",
    location: "Jordan",
    description: "An archaeological site famous for its rock-cut architecture and water system.",
    image: "https://nohomejustroam.com/wp-content/uploads/2021/09/The-Treasury-Al-Khazneh-in-Petra.jpg",
    visited: false,
  },
  {
    id: "7",
    name: "Angkor Wat",
    location: "Cambodia",
    description: "The largest religious monument in the world, originally a Hindu temple.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9ei1b1PC0KxdBKQ3ILFspUtizCQVc9NvWZw&s",
    visited: false,
  },
  {
    id: "8",
    name: "Eiffel Tower",
    location: "Paris, France",
    description: "A wrought-iron lattice tower and global cultural icon of France.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg",
    visited: false,
  },
  {
    id: "9",
    name: "Statue of Liberty",
    location: "New York, USA",
    description: "A colossal neoclassical sculpture symbolizing freedom and democracy.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Statue_of_Liberty_7.jpg",
    visited: false,
  },
  {
    id: "10",
    name: "Stonehenge",
    location: "England, UK",
    description: "A prehistoric monument consisting of a ring of standing stones.",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Stonehenge2007_07_30.jpg",
    visited: false,
  },
  {
    id: "11",
    name: "Chichen Itza",
    location: "Mexico",
    description: "A large pre-Columbian city built by the Maya people.",
    image: "https://whc.unesco.org/uploads/thumbs/site_0483_0001-400-400-20080528123637.webp",
    visited: false,
  },
  {
    id: "12",
    name: "Christ the Redeemer",
    location: "Rio de Janeiro, Brazil",
    description: "An Art Deco statue of Jesus Christ overlooking the city.",
    image: "https://cdn.britannica.com/54/150754-050-5B93A950/statue-Christ-the-Redeemer-Rio-de-Janeiro.jpg",
    visited: false,
  },
  {
    id: "13",
    name: "Acropolis of Athens",
    location: "Greece",
    description: "An ancient citadel containing the remains of several historic buildings.",
    image: "https://cdn-imgix.headout.com/media/images/d5778dc889d2e9abfc089da21cb51434-12045-Acropolis-0000s-0002-AdobeStock-188195925.jpg?auto=format&w=510.8727272727273&h=401.4&q=90&ar=14%3A11&crop=faces&fit=crop",
    visited: false,
  },
  {
    id: "14",
    name: "Hagia Sophia",
    location: "Istanbul, Turkey",
    description: "A masterpiece of Byzantine architecture, once a cathedral, mosque, and now a museum.",
    image: "https://cdn-imgix.headout.com/media/images/db8d8e671a6ca9af5cffcc208f8a7846-11984-Istanbul-HistorianGuidedTourofHagiaSophia-10.jpg?auto=format&w=1222.3999999999999&h=687.6&q=90&ar=16%3A9&crop=faces&fit=crop",
    visited: false,
  },
  {
    id: "15",
    name: "Moai Statues",
    location: "Easter Island, Chile",
    description: "Monolithic human figures carved by the Rapa Nui people.",
    image: "https://cdn.mos.cms.futurecdn.net/v2/t:0,l:300,cw:1800,ch:1350,q:80,w:1800/PeLSpepSTzYeCwDv6YSoVn.jpg",
    visited: false,
  }
];
