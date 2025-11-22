export const crops = [
  {
    id: 1,
    name: "Wheat (Sharbati)",
    price: 2200,
    originalPrice: 2500,
    mandiPrice: 2100,
    discount: "12% off",
    unit: "Quintal",
    quantity: 50,
    location: "Bhopal, MP",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=80",
    farmer: "Ramesh Kumar",
    type: "Grains",
    tag: "Hot Deal"
  },
  {
    id: 2,
    name: "Organic Tomatoes",
    price: 15,
    originalPrice: 20,
    mandiPrice: 12,
    discount: "25% off",
    unit: "kg",
    quantity: 200,
    location: "Nashik, MH",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80",
    farmer: "Suresh Patil",
    type: "Vegetables",
    tag: "Fresh"
  },
  {
    id: 3,
    name: "Basmati Rice",
    price: 4500,
    originalPrice: 5000,
    mandiPrice: 4200,
    discount: "10% off",
    unit: "Quintal",
    quantity: 30,
    location: "Karnal, HR",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
    farmer: "Rajinder Singh",
    type: "Grains",
    tag: "Premium"
  },
  {
    id: 4,
    name: "Fresh Potatoes",
    price: 12,
    originalPrice: 15,
    mandiPrice: 10,
    discount: "20% off",
    unit: "kg",
    quantity: 500,
    location: "Agra, UP",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80",
    farmer: "Amit Yadav",
    type: "Vegetables",
    tag: "Best Value"
  },
  {
    id: 5,
    name: "Cotton",
    price: 6000,
    originalPrice: 6500,
    mandiPrice: 5800,
    discount: "8% off",
    unit: "Quintal",
    quantity: 20,
    location: "Amravati, MH",
    image: "https://images.unsplash.com/photo-1595126730967-a93dd425d4d5?auto=format&fit=crop&w=400&q=80",
    farmer: "Vijay Deshmukh",
    type: "Cash Crops",
    tag: "Hot Deal"
  }
];

export const mandiPrices = [
  { id: 1, crop: "Rice", market: "Punjab Mandi", todayPrice: 3600, yesterdayPrice: 3650, trend: "down", change: "-50", changePercent: "-1.37%" },
  { id: 2, crop: "Wheat", market: "Delhi Mandi", todayPrice: 2150, yesterdayPrice: 2100, trend: "up", change: "+50", changePercent: "+2.38%" },
  { id: 3, crop: "Onion", market: "Nashik Mandi", todayPrice: 1200, yesterdayPrice: 1260, trend: "down", change: "-60", changePercent: "-4.76%" },
  { id: 4, crop: "Potato", market: "Agra Mandi", todayPrice: 900, yesterdayPrice: 880, trend: "up", change: "+20", changePercent: "+2.27%" },
  { id: 5, crop: "Soybean", market: "Indore Mandi", todayPrice: 4200, yesterdayPrice: 4200, trend: "stable", change: "0", changePercent: "0%" },
  { id: 6, crop: "Cotton", market: "Amravati Mandi", todayPrice: 6000, yesterdayPrice: 5850, trend: "up", change: "+150", changePercent: "+2.56%" },
  { id: 7, crop: "Tomato", market: "Pune Mandi", todayPrice: 15, yesterdayPrice: 18, trend: "down", change: "-3", changePercent: "-16.67%" },
  { id: 8, crop: "Sugarcane", market: "Lucknow Mandi", todayPrice: 3200, yesterdayPrice: 3200, trend: "stable", change: "0", changePercent: "0%" },
];

export const weatherData = {
  temp: 28,
  condition: "Sunny",
  humidity: 65,
  wind: "12 km/h",
  location: "New Delhi"
};

export const buyers = [
  { id: 1, name: "BigBasket", type: "Retailer" },
  { id: 2, name: "Local Mandi Trader", type: "Trader" }
];

export const seeds = [
  {
    id: 1,
    name: "Hybrid Wheat Seeds (HD-2967)",
    price: 1200,
    originalPrice: 1500,
    discount: "20% off",
    weight: "40 kg",
    brand: "Mahyco",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=80",
    description: "High yielding variety suitable for North India."
  },
  {
    id: 2,
    name: "Bt Cotton Seeds",
    price: 800,
    originalPrice: 950,
    discount: "15% off",
    weight: "450 g",
    brand: "Nuziveedu",
    image: "https://images.unsplash.com/photo-1595126730967-a93dd425d4d5?auto=format&fit=crop&w=400&q=80",
    description: "Pest resistant cotton seeds for better yield."
  },
  {
    id: 3,
    name: "Hybrid Tomato Seeds",
    price: 450,
    originalPrice: 500,
    discount: "10% off",
    weight: "10 g",
    brand: "Syngenta",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80",
    description: "Disease resistant variety with long shelf life."
  }
];

export const pesticides = [
  {
    id: 1,
    name: "Neem Oil (Organic)",
    price: 350,
    originalPrice: 400,
    discount: "12% off",
    volume: "1 L",
    brand: "KisanKraft",
    image: "https://plus.unsplash.com/premium_photo-1661962692059-55d5a4319814?auto=format&fit=crop&w=400&q=80",
    description: "Effective against aphids, mites, and whiteflies."
  },
  {
    id: 2,
    name: "Glyphosate 41% SL",
    price: 550,
    originalPrice: 700,
    discount: "21% off",
    volume: "1 L",
    brand: "Roundup",
    image: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=400&q=80",
    description: "Systemic herbicide for weed control."
  },
  {
    id: 3,
    name: "Imidacloprid 17.8% SL",
    price: 280,
    originalPrice: 320,
    discount: "12% off",
    volume: "100 ml",
    brand: "Confidor",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80",
    description: "Systemic insecticide for sucking pests."
  }
];
