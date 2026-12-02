export const WA_NUMBER = "447951669648";
export const WA_DISPLAY = "07951 669648";
export const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const SOCIALS = {
  instagram: "https://www.instagram.com/azziesdelicacies/",
  tiktok: "https://www.tiktok.com/@azzies_delicacies",
  facebook: "https://www.facebook.com/profile.php?id=61567987430996",
};

export type MenuItem = {
  id: string;
  name: string;
  tag: string;
  desc: string;
  price: number;
  img?: string;
  imgPos?: string;
};

// Names, descriptions and prices from his current site (azziesdelicacies.base44.app)
export const MENU: MenuItem[] = [
  {
    id: "degula",
    name: "Da Regular Degula",
    tag: "Crispy panini",
    desc: "Well-seasoned chicken breast, stacked thick in a crisp golden panini. Juicy inside, crunchy outside.",
    price: 6.45,
    img: "img/panini.webp",
    imgPos: "50% 55%",
  },
  {
    id: "fried",
    name: "Fried & Tried",
    tag: "Crowd favourite",
    desc: "Shatteringly crisp fried chicken, still dripping juicy, hugged by a hot toasted bun. The one you'll order twice.",
    price: 7.45,
    img: "img/chicken-burger.webp",
    imgPos: "50% 30%",
  },
  {
    id: "bagel",
    name: "The Chicken Bagel",
    tag: "Morning classic",
    desc: "A toasted bagel packed with whatever chicken you're feeling. Your morning, fixed properly.",
    price: 5.85,
    img: "img/bagel.webp",
    imgPos: "50% 50%",
  },
  {
    id: "tafini",
    name: "Tafini Panini",
    tag: "Jerk heat",
    desc: "Jerk-spiced chicken with a slow, warm burn, pressed until the bun crackles and every bite tingles.",
    price: 6.85,
  },
  {
    id: "shawarma",
    name: "Chicken Shawarma",
    tag: "Loaded wrap",
    desc: "Finely diced chicken tossed with crunchy cabbage and carrot, crowned with turkey sausage, rolled in soft warm pita.",
    price: 9.95,
  },
];

export type CateringItem = { id: string; name: string; unit: string; img?: string; note?: string };

// Catering builder: sandwiches from the menu plus dishes from his socials. No prices: quote on WhatsApp.
export const CATERING: CateringItem[] = [
  { id: "degula", name: "Da Regular Degula", unit: "sandwiches", img: "img/panini.webp" },
  { id: "fried", name: "Fried & Tried", unit: "burgers", img: "img/chicken-burger.webp" },
  { id: "bagel", name: "Chicken Bagels", unit: "bagels", img: "img/bagel.webp" },
  { id: "tafini", name: "Tafini Panini", unit: "sandwiches" },
  { id: "shawarma", name: "Chicken Shawarma", unit: "wraps" },
  { id: "jerk", name: "Jerk BBQ wings", unit: "trays", img: "img/jerk-wings.webp" },
  { id: "wings", name: "Fried chicken wings", unit: "trays", img: "img/wings-tray.webp" },
  { id: "glazed", name: "Glazed chicken", unit: "trays", img: "img/glazed-wings.webp" },
  { id: "pasta", name: "Pasta with chicken", unit: "trays", img: "img/pasta-chicken.webp" },
  { id: "rice", name: "Rice dishes", unit: "trays", note: "Ask Azzie what's on" },
];

export const EVENT_TYPES = ["Birthday", "Church event", "School event", "Work do", "Party", "Something else"];

// Real reel captions from @azziesdelicacies
export const REACTIONS = [
  { img: "img/react-marry.webp", quote: "We can marry you", by: "@sincerelykhepri" },
  { img: "img/react-father.webp", quote: "It's even in a bagel", by: "@kuda11_" },
  { img: "img/react-fire.webp", quote: "The company's fire", by: "@clipmz_" },
  { img: "img/react-yam.webp", quote: "Do I yam it in front of millions?", by: "@_kebthecreator" },
  { img: "img/react-hoodie.webp", quote: "Get yourself an Azzies", by: "Instagram reel" },
];

// From his 1-year anniversary caption on Instagram
export const EVENTS_CATERED = [
  "Black History Month at school",
  "SEC Teens Day",
  "Youth Day at Dallow Centre church",
  "Lighthouse Community SDA church",
];

export const money = (n: number) => `£${n.toFixed(2)}`;
