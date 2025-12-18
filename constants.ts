import { Product, Testimonial } from './types';

export const COMPANY_INFO = {
  name: "NutriSupra Agri Pvt. Ltd.",
  brandName: "Nutri Gate",
  phone: "+91 98765 43210",
  email: "info@nutrisupra.com",
  address: "123 Harvest Lane, Agri Park, Nagpur, Maharashtra, India - 440001",
  whatsapp: "919876543210",
  socials: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    twitter: "#"
  }
};

export const PRODUCTS: Product[] = [
  // --- RICE CATEGORY ---
  {
    id: 'r1',
    name: 'Nutri Gate Premium Classic Basmati Rice',
    category: 'Rice',
    description: 'The crown jewel of rice, known for its extra-long grain and mesmerizing aroma.',
    aiGeneratedDescription: "Experience the royalty of Indian feasts with Nutri Gate Premium Classic Basmati Rice. Aged for over 24 months in controlled silos, every grain elongates significantly upon cooking, offering a distinct, non-sticky texture. Its profound aroma fills the room, making it the definitive choice for Hyderabadi Biryanis and festive Pulaos. Sourced from the foggy foothills of the Himalayas, this is not just rice; it's a culinary tradition.",
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800', 
    features: ['Aged 24+ Months', 'Extra Long Grain', 'Rich Aroma']
  },
  {
    id: 'r2',
    name: 'Nutri Gate Premium Parboiled Rice (Sella)',
    category: 'Rice',
    description: 'Golden parboiled basmati rice that retains more nutrients and cooks perfectly fluffy.',
    aiGeneratedDescription: "Our Premium Parboiled (Sella) Rice is processed using a unique steaming method before milling, which locks in the essential vitamins and minerals within the grain. Known for its golden hue and unmatched firmness, it is impossible to overcook. It is the preferred choice for professional chefs making layered Biryanis and large-scale catering, as the grains remain separate and firm even after long cooking hours.",
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    features: ['Nutrient Locked', 'Non-Sticky', 'Golden Grain']
  },

  // --- PULSES CATEGORY ---
  {
    id: 'p1',
    name: 'Nutri Gate Unpolished Toor Dal',
    category: 'Pulses',
    description: 'Farm-fresh, unpolished pigeon peas that retain their natural nutrients and taste.',
    aiGeneratedDescription: "Nutri Gate Toor Dal is strictly unpolished, ensuring that the outer layer rich in fiber and nutrients remains intact. Unlike water or oil-polished dals available in the market, our Toor Dal cooks faster and offers a superior, creamy consistency. It is the primary source of protein for millions and delivers an authentic, earthy flavor to your Tadka Dal.",
    image: 'https://images.unsplash.com/photo-1585996656828-56df85c13c78?auto=format&fit=crop&q=80&w=800',
    features: ['0% Polish', 'High Protein', 'Fast Cooking']
  },
  {
    id: 'p2',
    name: 'Nutri Gate Moong Dal Mogar',
    category: 'Pulses',
    description: 'Split yellow mung beans, cleaned and sorted for purity.',
    aiGeneratedDescription: "Known as one of the easiest-to-digest pulses, Nutri Gate Moong Dal Mogar is a staple for a healthy lifestyle. These skinless, split yellow beans are processed using advanced Sortex technology to remove any foreign matter. It cooks in minutes and is perfect for making light soups, nutritious Khichdi, or festive Halwa.",
    image: 'https://images.unsplash.com/photo-1610725663727-080c3a628833?auto=format&fit=crop&q=80&w=800',
    features: ['Easy to Digest', 'Sortex Cleaned', 'Golden Color']
  },
  {
    id: 'p3',
    name: 'Nutri Gate Chana Dal',
    category: 'Pulses',
    description: 'Premium bengal gram split, ideal for curries and snacks.',
    aiGeneratedDescription: "Nutri Gate Chana Dal is derived from the best quality chickpeas, offering a sweet and nutty flavor. It holds its shape well when cooked, making it perfect for Lauki Chana Dal curries or Puran Poli stuffing. Rich in fiber and zinc, it is also ground to make our signature Besan. Every grain is laser-sorted to ensure uniform size and color.",
    image: 'https://images.unsplash.com/photo-1587333642358-472288019b7a?auto=format&fit=crop&q=80&w=800',
    features: ['Nutty Flavor', 'Perfect for Sweets', 'High Fiber']
  },
  {
    id: 'p4',
    name: 'Nutri Gate Urad Dal Gota',
    category: 'Pulses',
    description: 'Whole skinned black gram, essential for South Indian batters.',
    aiGeneratedDescription: "The secret behind the fluffiest Idlis and crispiest Dosas lies in Nutri Gate Premium Urad Dal Gota. Sourced from the finest crops in Guntur, these white whole lentils are rich in protein and form a smooth, airy batter upon fermentation. It is also excellent for making traditional Dal Makhani when used whole with skin.",
    image: 'https://plus.unsplash.com/premium_photo-1675237626359-052062f6b2f4?auto=format&fit=crop&q=80&w=800',
    features: ['Best for Batters', 'High Viscosity', 'Premium Quality']
  },

  // --- WHEAT CATEGORY ---
  {
    id: 'w1',
    name: 'Nutri Gate Premium MP Sharbati Wheat',
    category: 'Wheat',
    description: 'Premium whole wheat grains from Madhya Pradesh, known for sweetness and soft rotis.',
    aiGeneratedDescription: "Nutri Gate brings you the renowned Sharbati Wheat, directly sourced from the Sehore region of Madhya Pradesh. These golden grains are slightly larger, heavier, and have a naturally sweeter taste compared to regular varieties. When ground, they produce a flour that absorbs more water, ensuring your Rotis remain incredibly soft, fresh, and fluffy for longer periods. 100% sortex clean and free from impurities.",
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800',
    features: ['Sehore Sharbati', 'Naturally Sweet', 'Whole Grain']
  },

  // --- MULTIGRAINS CATEGORY ---
  {
    id: 'm1',
    name: 'Nutri Gate 7-Grain Multigrain Mix',
    category: 'Multigrains',
    description: 'A powerful blend of seven super-grains for a complete nutritional profile.',
    aiGeneratedDescription: "Upgrade your daily diet with Nutri Gate 7-Grain Multigrain Mix. We have scientifically blended Wheat, Oats, Ragi (Finger Millet), Jowar (Sorghum), Bajra (Pearl Millet), Maize, and Chana (Chickpea) to create a superfood powerhouse. High in dietary fiber, low in glycemic index, and packed with essential minerals, this mix supports heart health and digestion without compromising on taste. Perfect for making healthy rotis or baking breads.",
    image: 'https://images.unsplash.com/photo-1505253758473-96b701d2cd03?auto=format&fit=crop&q=80&w=800',
    features: ['7 Super Grains', 'High Fiber', 'Low GI']
  },

  // --- OIL CATEGORY ---
  {
    id: 'o1',
    name: 'Nutri Gate Rice Bran Oil',
    category: 'Oil',
    description: 'Heart-healthy physically refined oil rich in Oryzanol.',
    aiGeneratedDescription: "Nutri Gate Rice Bran Oil is the gold standard for healthy cooking. Extracted from the nutritious outer brown layer of rice, it is physically refined to retain maximum Oryzanol—a powerful antioxidant known to promote heart health and reduce cholesterol. With a high smoke point, it is ideal for deep frying, sautéing, and everyday Indian cooking, as it absorbs less into food, keeping your meals lighter and healthier.",
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    features: ['High Oryzanol', 'Heart Healthy', 'High Smoke Point']
  },
  {
    id: 'o2',
    name: 'Nutri Gate Cold Pressed Groundnut Oil',
    category: 'Oil',
    description: 'Traditional wood-pressed peanut oil with authentic aroma.',
    aiGeneratedDescription: "Return to your roots with Nutri Gate Cold Pressed Groundnut Oil. Extracted using the traditional 'Lakdi Ghani' (Wood Press) method at low temperatures, this oil retains the natural nutty aroma, flavor, and essential nutrients of premium peanuts. It is completely free from chemical solvents and refining agents. Rich in MUFA (Mono Unsaturated Fatty Acids), it is a stable and healthy choice for all types of cooking.",
    image: 'https://images.unsplash.com/photo-1474979266404-7cadd259c366?auto=format&fit=crop&q=80&w=800',
    features: ['Wood Pressed', 'Chemical Free', 'Rich Aroma']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Kumar',
    role: 'Distributor, Pune',
    content: 'Nutri Gate has consistently delivered the highest quality basmati. My customers love the aroma and length of the grain.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 't2',
    name: 'Sarah Jenkins',
    role: 'Chef, Mumbai',
    content: 'The consistency in their pulses is remarkable. The unpolished Toor Dal brings an authentic taste to my signature Dal Tadka.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 't3',
    name: 'Anita Desai',
    role: 'Home Maker',
    content: 'Healthy, clean, and reasonably priced. I switched to NutriSupra products a year ago and haven\'t looked back.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1486328228599-85db4443971f?auto=format&fit=crop&q=80&w=800', // Field
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800', // Farmer
  'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&q=80&w=800', // Rice
  'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800', // Spices
  'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?auto=format&fit=crop&q=80&w=800', // Market
  'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&q=80&w=800', // Cooking
];