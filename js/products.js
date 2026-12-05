// ===== ADOLF KICKS PRODUCT DATA =====
// To add a product: copy an object, change id, name, price, category, emoji
// Categories: kids, adults, boys, girls, unisex
// Types: sneaker, crocs, sports

const products = [
  // KIDS SNEAKERS
  { id: 1, name: "Kids Blue Runner", category: "kids", gender: "boys", type: "sneaker", price: 250, sizes: [1,2,3,4,5], emoji: "👟", description: "Lightweight blue sneaker for active kids. Durable sole and breathable mesh." },
  { id: 2, name: "Kids Pink Sparkle", category: "kids", gender: "girls", type: "sneaker", price: 270, sizes: [1,2,3,4,5], emoji: "👟", description: "Sparkly pink sneaker with velcro straps. Perfect for school and play." },
  { id: 3, name: "Kids Cartoon Crocs", category: "kids", gender: "unisex", type: "crocs", price: 180, sizes: [1,2,3,4,5], emoji: "🐊", description: "Fun cartoon-themed Crocs. Waterproof and easy to clean." },
  { id: 4, name: "Kids Sport Trainer", category: "kids", gender: "unisex", type: "sports", price: 300, sizes: [1,2,3,4,5], emoji: "👟", description: "Sporty trainer with grippy sole for running and games." },

  // ADULT SNEAKERS
  { id: 5, name: "Classic White Sneaker", category: "adults", gender: "unisex", type: "sneaker", price: 650, sizes: [5,6,7,8,9,10,11], emoji: "👟", description: "Timeless white sneaker. Pairs with everything, built to last." },
  { id: 6, name: "Black Street Runner", category: "adults", gender: "boys", type: "sneaker", price: 700, sizes: [6,7,8,9,10,11], emoji: "👟", description: "Bold black streetwear sneaker with cushioned sole." },
  { id: 7, name: "Rose Gold Lady", category: "adults", gender: "girls", type: "sneaker", price: 680, sizes: [5,6,7,8,9], emoji: "👟", description: "Elegant rose gold sneaker for everyday glamour." },
  { id: 8, name: "Retro High-Top", category: "adults", gender: "unisex", type: "sneaker", price: 750, sizes: [6,7,8,9,10], emoji: "👟", description: "Retro high-top with vintage styling and modern comfort." },

  // ADULT CROCS
  { id: 9, name: "Classic Black Crocs", category: "adults", gender: "unisex", type: "crocs", price: 350, sizes: [6,7,8,9,10,11], emoji: "🐊", description: "The original Crocs in classic black. Waterproof, lightweight, comfy." },
  { id: 10, name: "Navy Comfort Crocs", category: "adults", gender: "unisex", type: "crocs", price: 370, sizes: [6,7,8,9,10], emoji: "🐊", description: "Navy blue Crocs with pivoting heel strap for a secure fit." },
  { id: 11, name: "Pink Beach Crocs", category: "adults", gender: "girls", type: "crocs", price: 380, sizes: [5,6,7,8,9], emoji: "🐊", description: "Bright pink Crocs, perfect for beach days and lounging." },

  // SPORTS SHOES
  { id: 12, name: "Pro Running Shoe", category: "adults", gender: "unisex", type: "sports", price: 900, sizes: [6,7,8,9,10,11], emoji: "👟", description: "High-performance running shoe with responsive cushioning." },
  { id: 13, name: "Football Boots", category: "adults", gender: "boys", type: "sports", price: 950, sizes: [6,7,8,9,10], emoji: "👟", description: "Firm-ground football boots for match day performance." },
  { id: 14, name: "Basketball High", category: "adults", gender: "boys", type: "sports", price: 1000, sizes: [7,8,9,10,11], emoji: "👟", description: "High-top basketball shoe with ankle support and grip." },
  { id: 15, name: "Gym Training Shoe", category: "adults", gender: "unisex", type: "sports", price: 800, sizes: [6,7,8,9,10], emoji: "👟", description: "Versatile gym shoe for lifting and cardio workouts." },
  { id: 16, name: "Kids Sports Cleat", category: "kids", gender: "unisex", type: "sports", price: 320, sizes: [1,2,3,4,5], emoji: "👟", description: "Junior sports cleat for football and athletics." },

  // BOYS SNEAKERS
  { id: 17, name: "Boys Red Racer", category: "boys", gender: "boys", type: "sneaker", price: 550, sizes: [3,4,5,6,7], emoji: "👟", description: "Red racer sneaker with velcro straps. Fast and fun." },
  { id: 18, name: "Boys Grey Trainer", category: "boys", gender: "boys", type: "sneaker", price: 500, sizes: [3,4,5,6,7], emoji: "👟", description: "Grey everyday trainer for school and weekends." },

  // GIRLS SNEAKERS
  { id: 19, name: "Girls Purple Glitter", category: "girls", gender: "girls", type: "sneaker", price: 560, sizes: [3,4,5,6,7], emoji: "👟", description: "Purple glitter sneaker that sparkles with every step." },
  { id: 20, name: "Girls White Casual", category: "girls", gender: "girls", type: "sneaker", price: 520, sizes: [3,4,5,6,7], emoji: "👟", description: "Clean white casual sneaker, easy to style." }
];

// Expose globally for other scripts
window.products = products;
