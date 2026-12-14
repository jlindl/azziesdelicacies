export const WA_NUMBER = "447731565150";
export const WA_DISPLAY = "07731 565150";
export const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const reelUrl = (id: string) => `https://www.instagram.com/reel/${id}/`;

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
    img: "/img/panini.webp",
    imgPos: "50% 55%",
  },
  {
    id: "fried",
    name: "Fried & Tried",
    tag: "Crowd favourite",
    desc: "Shatteringly crisp fried chicken, still dripping juicy, hugged by a hot toasted bun. The one you'll order twice.",
    price: 7.45,
    img: "/img/crispy-panini.webp",
    imgPos: "50% 60%",
  },
  {
    id: "bagel",
    name: "The Chicken Bagel",
    tag: "Morning classic",
    desc: "A toasted bagel packed with whatever chicken you're feeling. Your morning, fixed properly.",
    price: 5.85,
    img: "/img/bagel.webp",
    imgPos: "50% 50%",
  },
  {
    id: "tafini",
    name: "Tafini Panini",
    tag: "Jerk heat",
    desc: "Jerk-spiced chicken with a slow, warm burn, pressed until the bun crackles and every bite tingles.",
    price: 6.85,
    img: "/img/jerk-panini.webp",
    imgPos: "50% 55%",
  },
  {
    id: "shawarma",
    name: "Chicken Shawarma",
    tag: "Loaded wrap",
    desc: "Finely diced chicken tossed with crunchy cabbage and carrot, crowned with turkey sausage, rolled in soft warm pita.",
    price: 9.95,
    img: "/img/shawarma.webp",
    imgPos: "50% 50%",
  },
];

export type CateringItem = { id: string; name: string; unit: string; img?: string; note?: string };

// Catering builder: sandwiches from the menu plus dishes from his socials. No prices: quote on WhatsApp.
export const CATERING: CateringItem[] = [
  { id: "degula", name: "Da Regular Degula", unit: "sandwiches", img: "/img/panini.webp" },
  { id: "fried", name: "Fried & Tried", unit: "sandwiches", img: "/img/crispy-panini.webp" },
  { id: "bagel", name: "Chicken Bagels", unit: "bagels", img: "/img/bagel.webp" },
  { id: "tafini", name: "Tafini Panini", unit: "sandwiches", img: "/img/jerk-panini.webp" },
  { id: "shawarma", name: "Chicken Shawarma", unit: "wraps", img: "/img/shawarma.webp" },
  { id: "jerk", name: "Jerk BBQ wings", unit: "trays", img: "/img/jerk-wings.webp" },
  { id: "wings", name: "Fried chicken wings", unit: "trays", img: "/img/wings-tray.webp" },
];

export const EVENT_TYPES = ["Birthday", "Church event", "School event", "Work do", "Party", "Something else"];

// Real reel captions from @azziesdelicacies
export const REACTIONS = [
  { img: "/img/react-marry.webp", quote: "We can marry you", by: "@sincerelykhepri", reel: "Df7debkB8FO" },
  { img: "/img/react-father.webp", quote: "It's even in a bagel", by: "@kuda11_", reel: "Df4_fM0BhNc" },
  { img: "/img/react-fire.webp", quote: "The company's fire", by: "@clipmz_", reel: "DfxLpBnAD9T" },
  { img: "/img/react-yam.webp", quote: "Do I yam it in front of millions?", by: "@_kebthecreator", reel: "Dfz0q_5xvU0" },
  { img: "/img/react-hoodie.webp", quote: "Get yourself an Azzies", by: "Instagram reel", reel: "DcJjhkSpV-Z" },
];

// From his 1-year anniversary caption on Instagram
export const EVENTS_CATERED = [
  "Black History Month at school",
  "SEC Teens Day",
  "Youth Day at Dallow Centre church",
  "Lighthouse Community SDA church",
];

export const money = (n: number) => `£${n.toFixed(2)}`;

export type GalleryItem = { src: string; alt: string; cat: "Food" | "Kitchen" | "Events"; caption?: string; reel?: string };
// reel: the photo is a still from one of his Instagram reels; tapping it opens that reel

// All from @azziesdelicacies on Instagram. Captions in quotes are his own.
export const GALLERY: GalleryItem[] = [
  { src: "/img/panini.webp", alt: "Chicken panini with slaw and grill marks", cat: "Food" },
  { src: "/img/chicken-burger.webp", alt: "Fried chicken burger with slaw and seasoned fries", cat: "Food" },
  { src: "/img/jerk-panini-tall.webp", alt: "Jerk chicken panini on a wooden board", cat: "Food", caption: "Tafini Panini" },
  { src: "/img/school-event.webp", alt: "Azzie serving chicken at a school event", cat: "Events" },
  { src: "/img/pasta-chicken.webp", alt: "Creamy pasta with grilled chicken", cat: "Food" },
  { src: "/img/oven-chicken.webp", alt: "Chicken coming out of the oven", cat: "Kitchen", caption: "Preparing the chicken", reel: "DN3sJzBwIsd" },
  { src: "/img/jerk-wings.webp", alt: "Tray of jerk BBQ wings", cat: "Food", caption: "Jerk chicken BBQ wings" },
  { src: "/img/crispy-panini.webp", alt: "Crispy fried chicken in a toasted panini", cat: "Food" },
  { src: "/img/wings-tray.webp", alt: "Fried chicken wings with sauce and spring onion", cat: "Food" },
  { src: "/img/react-marry.webp", alt: "Customer reacting to a sandwich", cat: "Events", caption: "We can marry you", reel: "Df7debkB8FO" },
  { src: "/img/wrap-build.webp", alt: "Chicken wrap being built on a chopping board", cat: "Kitchen", reel: "DNlxWCigvq1" },
  { src: "/img/glazed-wings.webp", alt: "Sticky glazed chicken", cat: "Food" },
  { src: "/img/jerk-panini.webp", alt: "Jerk chicken panini with grill marks", cat: "Food" },
  { src: "/img/crispy-panini-close.webp", alt: "Close up of a crispy chicken panini", cat: "Food" },
  { src: "/img/event-serving.webp", alt: "Boxed sandwiches handed out at an event", cat: "Events" },
  { src: "/img/veg-prep.webp", alt: "Shredding lettuce", cat: "Kitchen", caption: "Preparing the vegetables", reel: "DQMyqyrCLY2" },
  { src: "/img/react-father.webp", alt: "Customer holding a chicken bagel", cat: "Events", caption: "It's even in a bagel", reel: "Df4_fM0BhNc" },
  { src: "/img/dough.webp", alt: "Azzie rolling out dough", cat: "Kitchen", reel: "DfAMxpoALD2" },
  { src: "/img/react-fire.webp", alt: "Customer at a church event", cat: "Events", caption: "The company's fire", reel: "DfxLpBnAD9T" },
  { src: "/img/kitchen-prep.webp", alt: "Azzie prepping in his kitchen", cat: "Kitchen", reel: "DQweklLiP-m" },
  { src: "/img/react-hoodie.webp", alt: "Customer eating a wrap outside", cat: "Events", caption: "Get yourself an Azzies", reel: "DcJjhkSpV-Z" },
  { src: "/img/kitchen.webp", alt: "Azzie frying dough in a kitchen", cat: "Kitchen", reel: "Dfp_2hqxRZw" },
  { src: "/img/sofa-taste.webp", alt: "Two customers trying Azzie's food", cat: "Events", reel: "DPpEsrXgHDh" },
  { src: "/img/stove.webp", alt: "Gas hob in Azzie's kitchen", cat: "Kitchen", caption: "Behind the scenes", reel: "DNWtVqLozgi" },
  { src: "/img/react-yam.webp", alt: "Customer about to take a bite", cat: "Events", caption: "Do I yam it in front of millions?", reel: "Dfz0q_5xvU0" },
];
