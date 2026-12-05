// Adolf Kicks product data.
// image: real photo URL (Unsplash / Pexels, free commercial license).
// When you photograph your actual stock, replace the URL with "images/products/your-file.jpg"

const products = [
  // KIDS
  { id: 1, name: "Kids Blue Runner", category: "kids", gender: "boys", type: "sneaker", price: 250, sizes: [1,2,3,4,5], image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80", description: "Lightweight blue sneaker for active kids. Durable outsole, breathable mesh upper." },
  { id: 2, name: "Kids Pink Sparkle", category: "kids", gender: "girls", type: "sneaker", price: 270, sizes: [1,2,3,4,5], image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&q=80", description: "Pink sneaker with velcro straps. Designed for school and play." },
  { id: 3, name: "Kids Cartoon Crocs", category: "kids", gender: "unisex", type: "crocs", price: 180, sizes: [1,2,3,4,5], image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80", description: "Waterproof Crocs with cartoon charms. Easy to clean." },
  { id: 4, name: "Kids Sport Trainer", category: "kids", gender: "unisex", type: "sports", price: 300, sizes: [1,2,3,4,5], image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80", description: "Grippy trainer for running and games." },

  // ADULTS
  { id: 5, name: "Classic White Sneaker", category: "adults", gender: "unisex", type: "sneaker", price: 650, sizes: [5,6,7,8,9,10,11], image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80", description: "Timeless white leather sneaker. Pairs with anything." },
  { id: 6, name: "Black Street Runner", category: "adults", gender: "boys", type: "sneaker", price: 700, sizes: [6,7,8,9,10,11], image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80", description: "Bold black streetwear sneaker with cushioned sole." },
  { id: 7, name: "Rose Gold Lady", category: "adults", gender: "girls", type: "sneaker", price: 680, sizes: [5,6,7,8,9], image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=600&q=80", description: "Rose gold finish for everyday wear." },
  { id: 8, name: "Retro High-Top", category: "adults", gender: "unisex", type: "sneaker", price: 750, sizes: [6,7,8,9,10], image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&q=80", description: "High-top silhouette with vintage detailing." },

  // ADULT CROCS
  { id: 9, name: "Classic Black Crocs", category: "adults", gender: "unisex", type: "crocs", price: 350, sizes: [6,7,8,9,10,11], image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=600&q=80", description: "Original Crocs in black. Waterproof and lightweight." },
  { id: 10, name: "Navy Comfort Crocs", category: "adults", gender: "unisex", type: "crocs", price: 370, sizes: [6,7,8,9,10], image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&q=80", description: "Navy Crocs with pivoting heel strap." },
  { id: 11, name: "Pink Beach Crocs", category: "adults", gender: "girls", type: "crocs", price: 380, sizes: [5,6,7,8,9], image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80", description: "Bright pink Crocs for beach and leisure." },

  // SPORTS
  { id: 12, name: "Pro Running Shoe", category: "adults", gender: "unisex", type: "sports", price: 900, sizes: [6,7,8,9,10,11], image: "https://images.pexels.com/photos/12739974/pexels-photo-12739974.jpeg?w=600", description: "Running shoe with responsive cushioning." },
  { id: 13, name: "Football Boots", category: "adults", gender: "boys", type: "sports", price: 950, sizes: [6,7,8,9,10], image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=600&q=80", description: "Firm-ground boots for match day." },
  { id: 14, name: "Basketball High", category: "adults", gender: "boys", type: "sports", price: 1000, sizes: [7,8,9,10,11], image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80", description: "High-top basketball shoe with ankle support." },
  { id: 15, name: "Gym Training Shoe", category: "adults", gender: "unisex", type: "sports", price: 800, sizes: [6,7,8,9,10], image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80", description: "Versatile gym shoe for lifting and cardio." },
  { id: 16, name: "Kids Sports Cleat", category: "kids", gender: "unisex", type: "sports", price: 320, sizes: [1,2,3,4,5], image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80", description: "Junior cleat for football and athletics." },

  // BOYS
  { id: 17, name: "Boys Red Racer", category: "boys", gender: "boys", type: "sneaker", price: 550, sizes: [3,4,5,6,7], image: "https://images.pexels.com/photos/18188521/pexels-photo-18188521.jpeg?w=600", description: "Red racer sneaker with velcro straps." },
  { id: 18, name: "Boys Grey Trainer", category: "boys", gender: "boys", type: "sneaker", price: 500, sizes: [3,4,5,6,7], image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80", description: "Grey everyday trainer for school and weekends." },

  // GIRLS
  { id: 19, name: "Girls Purple Glitter", category: "girls", gender: "girls", type: "sneaker", price: 560, sizes: [3,4,5,6,7], image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&q=80", description: "Purple glitter sneaker that sparkles with every step." },
  { id: 20, name: "Girls White Casual", category: "girls", gender: "girls", type: "sneaker", price: 520, sizes: [3,4,5,6,7], image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80", description: "Clean white casual sneaker, easy to style." }
];

window.products = products;
