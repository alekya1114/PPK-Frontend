import sambar from "@/assets/food-sambar.jpg";
import paneer from "@/assets/food-paneer.jpg";
import chicken from "@/assets/food-chicken.jpg";
import dal from "@/assets/food-dal.jpg";
import mutton from "@/assets/food-mutton.jpg";
import veg from "@/assets/food-veg.jpg";
import chefLakshmi from "@/assets/chef-lakshmi.jpg";
import chefPadma from "@/assets/chef-padma.jpg";
import chefRadha from "@/assets/chef-radha.jpg";

export type Dish = {
  id: string;
  name: string;
  image: string;
  chefId: string;
  category: "veg" | "non-veg";
  type: "curry" | "combo" | "rice" | "bread";
  price: number;
  spice: "Mild" | "Medium" | "Spicy";
  servingSize: string;
  available: boolean;
  bestseller?: boolean;
  organic?: boolean;
  rating: number;
  reviews: number;
  favorites: number;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fiber: number;
    fats: number;
    sodium: number;
    vitamins: string[];
  };
  benefits: string[];
  description: string;
};

export type Chef = {
  id: string;
  name: string;
  photo: string;
  location: string;
  rating: number;
  orders: number;
  specialty: string;
  verified: boolean;
  message: string;
  kitchenPhotos: string[];
};

export const chefs: Chef[] = [
  {
    id: "lakshmi",
    name: "Lakshmi Amma",
    photo: chefLakshmi,
    location: "Jubilee Hills, Hyderabad",
    rating: 4.9,
    orders: 1240,
    specialty: "South Indian & Andhra",
    verified: true,
    message:
      "I cook every meal the way I cook for my own children — with clean hands, fresh ingredients, and a lot of love.",
    kitchenPhotos: [chefLakshmi, sambar, dal],
  },
  {
    id: "padma",
    name: "Padma Amma",
    photo: chefPadma,
    location: "Indiranagar, Bengaluru",
    rating: 4.8,
    orders: 980,
    specialty: "Traditional Vegetarian",
    verified: true,
    message: "Food made without hurry heals. I keep my kitchen simple, seasonal and honest.",
    kitchenPhotos: [chefPadma, veg, paneer],
  },
  {
    id: "radha",
    name: "Radha Amma",
    photo: chefRadha,
    location: "Adyar, Chennai",
    rating: 4.7,
    orders: 760,
    specialty: "Chettinad & Coastal",
    verified: true,
    message: "Spice is a story. Every curry I cook carries my grandmother's hand.",
    kitchenPhotos: [chefRadha, chicken, mutton],
  },
];

export const dishes: Dish[] = [
  {
    id: "sambar-veg",
    name: "Drumstick Sambar",
    image: sambar,
    chefId: "lakshmi",
    category: "veg",
    type: "curry",
    price: 149,
    spice: "Medium",
    servingSize: "300g",
    available: true,
    bestseller: true,
    organic: true,
    rating: 4.9,
    reviews: 214,
    favorites: 512,
    nutrition: { calories: 180, protein: 9, carbs: 22, fiber: 6, fats: 5, sodium: 320, vitamins: ["A", "C", "K"] },
    benefits: ["High in fiber", "Supports digestive health", "Rich in plant protein"],
    description:
      "Slow-simmered tamarind lentil stew with drumsticks, tomato and hand-ground sambar powder. Grandmother's recipe.",
  },
  {
    id: "paneer-butter",
    name: "Paneer Butter Masala",
    image: paneer,
    chefId: "padma",
    category: "veg",
    type: "curry",
    price: 219,
    spice: "Mild",
    servingSize: "300g",
    available: true,
    rating: 4.8,
    reviews: 187,
    favorites: 402,
    nutrition: { calories: 320, protein: 16, carbs: 14, fiber: 3, fats: 22, sodium: 480, vitamins: ["A", "D", "B12"] },
    benefits: ["Rich in protein", "Good source of calcium", "Supports bone health"],
    description: "Fresh homemade paneer in a silky tomato-cashew gravy, finished with a touch of butter and kasuri methi.",
  },
  {
    id: "chicken-country",
    name: "Country Chicken Curry",
    image: chicken,
    chefId: "radha",
    category: "non-veg",
    type: "curry",
    price: 279,
    spice: "Spicy",
    servingSize: "300g",
    available: true,
    bestseller: true,
    rating: 4.9,
    reviews: 302,
    favorites: 680,
    nutrition: { calories: 380, protein: 28, carbs: 8, fiber: 2, fats: 24, sodium: 520, vitamins: ["B6", "B12"] },
    benefits: ["Rich in protein", "High in iron", "Supports immunity"],
    description: "Free-range country chicken in a fiery coconut-and-poppy-seed gravy. Cooked in stone ground masala.",
  },
  {
    id: "dal-tadka",
    name: "Ghee Dal Tadka",
    image: dal,
    chefId: "lakshmi",
    category: "veg",
    type: "curry",
    price: 129,
    spice: "Mild",
    servingSize: "300g",
    available: true,
    organic: true,
    rating: 4.7,
    reviews: 156,
    favorites: 289,
    nutrition: { calories: 240, protein: 14, carbs: 30, fiber: 8, fats: 7, sodium: 300, vitamins: ["B1", "Folate"] },
    benefits: ["High in fiber", "Rich in plant protein", "Supports heart health"],
    description: "Yellow moong-toor dal tempered with cumin, garlic and pure cow ghee. Comfort in a bowl.",
  },
  {
    id: "mutton-andhra",
    name: "Andhra Mutton Curry",
    image: mutton,
    chefId: "radha",
    category: "non-veg",
    type: "curry",
    price: 349,
    spice: "Spicy",
    servingSize: "300g",
    available: true,
    bestseller: true,
    rating: 4.9,
    reviews: 241,
    favorites: 590,
    nutrition: { calories: 420, protein: 32, carbs: 6, fiber: 2, fats: 30, sodium: 560, vitamins: ["B12", "Zinc"] },
    benefits: ["High in iron", "Rich in protein", "Supports immunity"],
    description: "Tender mutton slow-cooked in Guntur chilies, black stone flower and roasted coconut. Not for the faint-hearted.",
  },
  {
    id: "aviyal",
    name: "Kerala Aviyal",
    image: veg,
    chefId: "padma",
    category: "veg",
    type: "curry",
    price: 179,
    spice: "Mild",
    servingSize: "300g",
    available: true,
    organic: true,
    rating: 4.6,
    reviews: 98,
    favorites: 176,
    nutrition: { calories: 210, protein: 6, carbs: 18, fiber: 7, fats: 12, sodium: 260, vitamins: ["A", "C", "E"] },
    benefits: ["Rich in vitamins", "Supports immunity", "High in fiber"],
    description: "Seven seasonal vegetables in a coconut-curd gravy, finished with curry leaves and coconut oil.",
  },
];

export const addOns = [
  { id: "chapati", name: "Fresh Chapati (2 pcs)", price: 40 },
  { id: "rice", name: "Steamed Basmati Rice", price: 60 },
  { id: "jeera-rice", name: "Jeera Rice", price: 80 },
  { id: "combo", name: "Curd + Pickle Combo", price: 30 },
];

export const reviews = [
  { name: "Ananya S.", rating: 5, text: "Sambar tasted exactly like my grandmother's. First bite and I called my mom.", dish: "Drumstick Sambar" },
  { name: "Ravi K.", rating: 5, text: "The Andhra mutton is the real deal. Spicy, slow cooked, no shortcuts.", dish: "Andhra Mutton Curry" },
  { name: "Meera J.", rating: 4, text: "Paneer is fresh, not rubbery. Portion is generous and gravy is not oily.", dish: "Paneer Butter Masala" },
  { name: "Karthik R.", rating: 5, text: "Dal + rice + ghee = perfect weekday lunch. Delivered warm.", dish: "Ghee Dal Tadka" },
];

export function getDish(id: string) {
  return dishes.find((d) => d.id === id);
}
export function getChef(id: string) {
  return chefs.find((c) => c.id === id);
}
