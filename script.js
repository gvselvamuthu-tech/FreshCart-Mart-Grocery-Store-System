// Demo frontend prices.
// Replace with API/backend data for real-time pricing.

const products = [
  { id: 1, name: "Fresh Red Apples", brand: "Fresh Farms", category: "Fruits & Vegetables", weight: "1 kg", image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=900&q=80", mrp: 180, price: 149, rating: 4.7, reviews: 245, stock: true, description: "Crisp, juicy apples packed with natural sweetness and freshness for healthy snacking." },
  { id: 2, name: "Golden Bananas", brand: "Fresh Farms", category: "Fruits & Vegetables", weight: "1 bunch", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80", mrp: 90, price: 72, rating: 4.5, reviews: 182, stock: true, description: "Naturally ripened bananas with soft texture and rich flavor ideal for breakfast and smoothies." },
  { id: 3, name: "Sweet Oranges", brand: "Citrus Valley", category: "Fruits & Vegetables", weight: "1 kg", image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=900&q=80", mrp: 150, price: 129, rating: 4.6, reviews: 198, stock: true, description: "Vibrant and juicy oranges bursting with vitamin C and refreshing taste." },
  { id: 4, name: "Alphonso Mangoes", brand: "Mango House", category: "Fruits & Vegetables", weight: "1 kg", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80", mrp: 260, price: 219, rating: 4.8, reviews: 310, stock: true, description: "Premium Indian mangoes rich in aroma, sweetness, and seasonal flavor." },
  { id: 5, name: "Seedless Grapes", brand: "Farm Fresh", category: "Fruits & Vegetables", weight: "500 g", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80", mrp: 120, price: 99, rating: 4.5, reviews: 160, stock: true, description: "Sweet and crunchy grapes picked for juicy bites and easy snacking." },
  { id: 6, name: "Fresh Watermelon", brand: "Farm Fresh", category: "Fruits & Vegetables", weight: "1 pc", image: "https://images.unsplash.com/photo-1621504450181-5d356f61d307?auto=format&fit=crop&w=900&q=80", mrp: 190, price: 169, rating: 4.6, reviews: 132, stock: true, description: "Hydrating, sweet, and seedless watermelon for hot days and refreshing fruit bowls." },
  { id: 7, name: "Pomegranate", brand: "Fruit Basket", category: "Fruits & Vegetables", weight: "1 pc", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80", mrp: 200, price: 179, rating: 4.7, reviews: 201, stock: true, description: "Juicy pomegranate packed with rich flavor and antioxidants." },
  { id: 8, name: "Papaya", brand: "Fruit Basket", category: "Fruits & Vegetables", weight: "1 pc", image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=900&q=80", mrp: 130, price: 109, rating: 4.4, reviews: 118, stock: true, description: "Soft, sweet papaya known for its tropical aroma and smooth texture." },
  { id: 9, name: "Garden Tomatoes", brand: "Green Harvest", category: "Fruits & Vegetables", weight: "500 g", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80", mrp: 80, price: 66, rating: 4.5, reviews: 140, stock: true, description: "Fresh, ripe tomatoes ideal for salads, curries, and everyday cooking." },
  { id: 10, name: "Potatoes", brand: "Green Harvest", category: "Fruits & Vegetables", weight: "1 kg", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80", mrp: 70, price: 58, rating: 4.4, reviews: 187, stock: true, description: "Versatile potatoes perfect for curries, fries, and home-cooked meals." },
  { id: 11, name: "Onions", brand: "Green Harvest", category: "Fruits & Vegetables", weight: "1 kg", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80", mrp: 65, price: 49, rating: 4.3, reviews: 143, stock: true, description: "Fresh onions for daily cooking, flavoring, and wholesome meals." },
  { id: 12, name: "Carrots", brand: "Green Harvest", category: "Fruits & Vegetables", weight: "500 g", image: "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80", mrp: 72, price: 59, rating: 4.6, reviews: 143, stock: true, description: "Crunchy carrots full of sweetness and nutrition for soups and salads." },
  { id: 13, name: "Green Beans", brand: "Farm Fresh", category: "Fruits & Vegetables", weight: "500 g", image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80", mrp: 95, price: 79, rating: 4.5, reviews: 109, stock: true, description: "Tender green beans packed with freshness and perfect for sautéed dishes." },
  { id: 14, name: "Brinjal", brand: "Farm Fresh", category: "Fruits & Vegetables", weight: "500 g", image: "https://images.unsplash.com/photo-1557844352-761f2565b576?auto=format&fit=crop&w=900&q=80", mrp: 80, price: 65, rating: 4.4, reviews: 94, stock: true, description: "Fresh brinjal for classic curries and healthy home-style recipes." },
  { id: 15, name: "Cabbage", brand: "Green Harvest", category: "Fruits & Vegetables", weight: "1 pc", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80", mrp: 60, price: 49, rating: 4.3, reviews: 88, stock: true, description: "Clean, crisp cabbage ideal for salads, stir-fries, and hearty meals." },
  { id: 16, name: "Cauliflower", brand: "Farm Fresh", category: "Fruits & Vegetables", weight: "1 pc", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=900&q=80", mrp: 100, price: 84, rating: 4.6, reviews: 117, stock: true, description: "Fresh white cauliflower for curries, soups, and healthy roasting." },
  { id: 17, name: "Spinach", brand: "Fresh Farms", category: "Fruits & Vegetables", weight: "250 g", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80", mrp: 55, price: 45, rating: 4.5, reviews: 122, stock: true, description: "Leafy spinach loaded with nutrients for smoothies and daily nutrition." },
  { id: 18, name: "Cucumber", brand: "Fresh Farms", category: "Fruits & Vegetables", weight: "500 g", image: "https://images.unsplash.com/photo-1449300079323-02e209d1d3f5?auto=format&fit=crop&w=900&q=80", mrp: 68, price: 54, rating: 4.4, reviews: 114, stock: true, description: "Cool and crunchy cucumbers perfect for salads and refreshing bites." },
  { id: 19, name: "Green Chillies", brand: "Farm Fresh", category: "Fruits & Vegetables", weight: "100 g", image: "https://images.unsplash.com/photo-1582515073490-39981397c445?auto=format&fit=crop&w=900&q=80", mrp: 35, price: 29, rating: 4.7, reviews: 90, stock: true, description: "Fresh green chillies to add heat and flavor to every meal." },
  { id: 20, name: "Fresh Lemons", brand: "Citrus Valley", category: "Fruits & Vegetables", weight: "250 g", image: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=900&q=80", mrp: 45, price: 35, rating: 4.5, reviews: 74, stock: true, description: "Tangy lemons for flavorful food, drinks, and easy kitchen use." },

  { id: 21, name: "Farm Fresh Milk", brand: "Daily Dairy", category: "Dairy & Breakfast", weight: "1 L", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=900&q=80", mrp: 65, price: 62, rating: 4.7, reviews: 270, stock: true, description: "Rich and wholesome milk sourced for daily nutrition and fresh taste." },
  { id: 22, name: "Homemade Curd", brand: "Daily Dairy", category: "Dairy & Breakfast", weight: "500 g", image: "https://images.unsplash.com/photo-1488477181946-6428e0291777?auto=format&fit=crop&w=900&q=80", mrp: 55, price: 49, rating: 4.6, reviews: 188, stock: true, description: "Creamy curd with a pleasant tang, ideal for breakfast and meals." },
  { id: 23, name: "Salted Butter", brand: "Milky Way", category: "Dairy & Breakfast", weight: "500 g", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=80", mrp: 310, price: 279, rating: 4.8, reviews: 240, stock: true, description: "Smooth salted butter for toast, cooking, and wholesome baking." },
  { id: 24, name: "Cheddar Cheese", brand: "Milky Way", category: "Dairy & Breakfast", weight: "200 g", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=80", mrp: 220, price: 199, rating: 4.7, reviews: 210, stock: true, description: "Sharp and creamy cheddar for sandwiches, salads, and snacks." },
  { id: 25, name: "Paneer Cubes", brand: "Milky Way", category: "Dairy & Breakfast", weight: "200 g", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=900&q=80", mrp: 110, price: 99, rating: 4.6, reviews: 220, stock: true, description: "Soft paneer cubes perfect for gravies, tikkas, and quick meals." },
  { id: 26, name: "Free Range Eggs", brand: "Farm Basket", category: "Dairy & Breakfast", weight: "6 pcs", image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?auto=format&fit=crop&w=900&q=80", mrp: 90, price: 79, rating: 4.6, reviews: 176, stock: true, description: "Fresh eggs with rich yolk and dependable quality for daily cooking." },
  { id: 27, name: "Whole Wheat Bread", brand: "Bakery Fresh", category: "Dairy & Breakfast", weight: "400 g", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80", mrp: 80, price: 69, rating: 4.5, reviews: 170, stock: true, description: "Soft whole wheat bread baked fresh for healthy breakfasts and sandwiches." },
  { id: 28, name: "Brown Bread", brand: "Bakery Fresh", category: "Dairy & Breakfast", weight: "400 g", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80", mrp: 90, price: 78, rating: 4.4, reviews: 150, stock: true, description: "Wholesome brown bread for a richer taste and everyday toast." },
  { id: 29, name: "Cornflakes", brand: "Morning Munch", category: "Dairy & Breakfast", weight: "500 g", image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=900&q=80", mrp: 170, price: 149, rating: 4.5, reviews: 142, stock: true, description: "Crisp cornflakes that make for a quick and energizing breakfast." },
  { id: 30, name: "Oats", brand: "Morning Munch", category: "Dairy & Breakfast", weight: "1 kg", image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80", mrp: 180, price: 159, rating: 4.6, reviews: 161, stock: true, description: "Nutritious oats for wholesome porridge, smoothies, and healthy bowls." },
  { id: 31, name: "Fruit Jam", brand: "Breakfast Basket", category: "Dairy & Breakfast", weight: "300 g", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80", mrp: 120, price: 99, rating: 4.4, reviews: 118, stock: true, description: "Classic fruit jam for sandwiches, toast, and quick breakfast spreads." },
  { id: 32, name: "Pure Honey", brand: "Breakfast Basket", category: "Dairy & Breakfast", weight: "250 g", image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=900&q=80", mrp: 260, price: 229, rating: 4.8, reviews: 192, stock: true, description: "Natural honey with rich floral notes for breakfast and wellness routines." },

  { id: 33, name: "Basmati Rice", brand: "Golden Harvest", category: "Rice & Grains", weight: "5 kg", image: "https://images.unsplash.com/photo-1586201375761-83865001a7c6?auto=format&fit=crop&w=900&q=80", mrp: 620, price: 549, rating: 4.7, reviews: 245, stock: true, description: "Long-grain basmati rice prized for fragrance, elegance, and perfect texture." },
  { id: 34, name: "Ponni Rice", brand: "Golden Harvest", category: "Rice & Grains", weight: "5 kg", image: "https://images.unsplash.com/photo-1586201375761-83865001a7c6?auto=format&fit=crop&w=900&q=80", mrp: 360, price: 319, rating: 4.5, reviews: 224, stock: true, description: "Classic ponni rice ideal for daily meals and fluffy cooking results." },
  { id: 35, name: "Brown Rice", brand: "Daily Grain", category: "Rice & Grains", weight: "1 kg", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80", mrp: 180, price: 155, rating: 4.6, reviews: 138, stock: true, description: "Nutritious brown rice with earthy flavor and wholesome goodness." },
  { id: 36, name: "Idli Rice", brand: "Daily Grain", category: "Rice & Grains", weight: "5 kg", image: "https://images.unsplash.com/photo-1586201375761-83865001a7c6?auto=format&fit=crop&w=900&q=80", mrp: 430, price: 389, rating: 4.6, reviews: 134, stock: true, description: "Soft, starchy rice suitable for idlis, dosas, and other breakfast favourites." },
  { id: 37, name: "Wheat Flour", brand: "Daily Grain", category: "Rice & Grains", weight: "5 kg", image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=900&q=80", mrp: 340, price: 299, rating: 4.5, reviews: 128, stock: true, description: "Fine wheat flour perfect for rotis, breads, and home-baked delights." },
  { id: 38, name: "Atta", brand: "Daily Grain", category: "Rice & Grains", weight: "5 kg", image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=900&q=80", mrp: 320, price: 285, rating: 4.6, reviews: 146, stock: true, description: "Stone-ground atta for soft rotis and balanced daily nutrition." },
  { id: 39, name: "Maida", brand: "Daily Grain", category: "Rice & Grains", weight: "2 kg", image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=900&q=80", mrp: 180, price: 156, rating: 4.3, reviews: 92, stock: true, description: "Refined flour for breads, fritters, and bakery preparations." },
  { id: 40, name: "Semolina Rava", brand: "Daily Grain", category: "Rice & Grains", weight: "1 kg", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80", mrp: 130, price: 112, rating: 4.4, reviews: 92, stock: true, description: "Creamy semolina suited for upma, halwa, and traditional breakfast dishes." },
  { id: 41, name: "Toor Dal", brand: "Pulse Basket", category: "Rice & Grains", weight: "1 kg", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80", mrp: 170, price: 149, rating: 4.7, reviews: 180, stock: true, description: "Protein-rich toor dal used in comforting daily curries and soups." },
  { id: 42, name: "Moong Dal", brand: "Pulse Basket", category: "Rice & Grains", weight: "1 kg", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80", mrp: 180, price: 159, rating: 4.6, reviews: 133, stock: true, description: "Clean and wholesome moong dal for sweet and savory recipes." },
  { id: 43, name: "Chana Dal", brand: "Pulse Basket", category: "Rice & Grains", weight: "1 kg", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80", mrp: 160, price: 139, rating: 4.5, reviews: 121, stock: true, description: "Quick-cooking chana dal with nutty flavor and steady nutrition." },
  { id: 44, name: "Rajma", brand: "Pulse Basket", category: "Rice & Grains", weight: "1 kg", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80", mrp: 200, price: 179, rating: 4.7, reviews: 112, stock: true, description: "Premium rajma beans for rich curries and warming family meals." },

  { id: 45, name: "Turmeric Powder", brand: "Spice Garden", category: "Masala & Cooking", weight: "200 g", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80", mrp: 70, price: 59, rating: 4.6, reviews: 132, stock: true, description: "Aromatic turmeric for curries, sauces, and vibrant everyday recipes." },
  { id: 46, name: "Chilli Powder", brand: "Spice Garden", category: "Masala & Cooking", weight: "200 g", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80", mrp: 95, price: 79, rating: 4.5, reviews: 154, stock: true, description: "Bold chilli powder for heat, color, and comforting home-style meals." },
  { id: 47, name: "Coriander Powder", brand: "Spice Garden", category: "Masala & Cooking", weight: "200 g", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80", mrp: 90, price: 75, rating: 4.4, reviews: 116, stock: true, description: "Ground coriander with warm, citrus notes perfect for gravies and spice blends." },
  { id: 48, name: "Garam Masala", brand: "Spice Garden", category: "Masala & Cooking", weight: "100 g", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80", mrp: 140, price: 119, rating: 4.8, reviews: 141, stock: true, description: "An aromatic blend of spices for richness and balanced warmth." },
  { id: 49, name: "Black Pepper", brand: "Spice Garden", category: "Masala & Cooking", weight: "100 g", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80", mrp: 160, price: 139, rating: 4.7, reviews: 104, stock: true, description: "Freshly ground pepper with a strong, pungent finish for savory dishes." },
  { id: 50, name: "Jeera", brand: "Spice Garden", category: "Masala & Cooking", weight: "100 g", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80", mrp: 90, price: 77, rating: 4.5, reviews: 88, stock: true, description: "Fragrant cumin seeds for depth, aroma, and vibrant seasoning." },
  { id: 51, name: "Mustard Seeds", brand: "Spice Garden", category: "Masala & Cooking", weight: "100 g", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80", mrp: 70, price: 59, rating: 4.4, reviews: 84, stock: true, description: "Classic mustard seeds used for tempering and tangy flavor boosts." },
  { id: 52, name: "Table Salt", brand: "Kitchen Essentials", category: "Masala & Cooking", weight: "1 kg", image: "https://images.unsplash.com/photo-1615485925836-6d58d1d43af8?auto=format&fit=crop&w=900&q=80", mrp: 40, price: 32, rating: 4.3, reviews: 64, stock: true, description: "Fine salt for everyday cooking and quick kitchen seasoning." },
  { id: 53, name: "Sugar", brand: "Kitchen Essentials", category: "Masala & Cooking", weight: "1 kg", image: "https://images.unsplash.com/photo-1585051480187-7f84d33f87bc?auto=format&fit=crop&w=900&q=80", mrp: 70, price: 57, rating: 4.5, reviews: 92, stock: true, description: "Refined sugar for tea, desserts, and daily household recipes." },
  { id: 54, name: "Cooking Oil", brand: "Pure Gold", category: "Masala & Cooking", weight: "1 L", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80", mrp: 190, price: 169, rating: 4.7, reviews: 212, stock: true, description: "Light and healthy cooking oil for everyday meals and frying." },
  { id: 55, name: "Coconut Oil", brand: "Pure Gold", category: "Masala & Cooking", weight: "500 ml", image: "https://images.unsplash.com/photo-1615485925836-6d58d1d43af8?auto=format&fit=crop&w=900&q=80", mrp: 260, price: 229, rating: 4.7, reviews: 102, stock: true, description: "Rich coconut oil ideal for cooking, grooming, and wellness routines." },
  { id: 56, name: "Pure Ghee", brand: "Pure Gold", category: "Masala & Cooking", weight: "500 g", image: "https://images.unsplash.com/photo-1585051480187-7f84d33f87bc?auto=format&fit=crop&w=900&q=80", mrp: 420, price: 379, rating: 4.8, reviews: 196, stock: true, description: "Aromatic ghee made for traditional recipes and everyday indulgence." },

  { id: 57, name: "Butter Cookies", brand: "BiteTime", category: "Snacks", weight: "500 g", image: "https://images.unsplash.com/photo-1499636136210-6d10c5f4f3ee?auto=format&fit=crop&w=900&q=80", mrp: 180, price: 149, rating: 4.5, reviews: 170, stock: true, description: "Crisp and buttery cookies made for tea-time comfort and quick bites." },
  { id: 58, name: "Chocolate Cookies", brand: "BiteTime", category: "Snacks", weight: "400 g", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80", mrp: 170, price: 149, rating: 4.4, reviews: 146, stock: true, description: "Soft baked cookies with rich cocoa flavor in every crunchy bite." },
  { id: 59, name: "Classic Potato Chips", brand: "Crunchy", category: "Snacks", weight: "150 g", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80", mrp: 60, price: 49, rating: 4.3, reviews: 224, stock: true, description: "Golden potato chips with a crispy finish and punchy seasoning." },
  { id: 60, name: "Banana Chips", brand: "Crunchy", category: "Snacks", weight: "200 g", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80", mrp: 90, price: 79, rating: 4.5, reviews: 116, stock: true, description: "Thin, crunchy banana chips for tasty evening snacks and munching." },
  { id: 61, name: "Masala Namkeen", brand: "Crunchy", category: "Snacks", weight: "250 g", image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80", mrp: 95, price: 79, rating: 4.5, reviews: 148, stock: true, description: "Savory namkeen with burst of spice and satisfying crunch." },
  { id: 62, name: "Air Popcorn", brand: "Snack Basket", category: "Snacks", weight: "200 g", image: "https://images.unsplash.com/photo-1529419412599-7bb870e118e9?auto=format&fit=crop&w=900&q=80", mrp: 120, price: 99, rating: 4.4, reviews: 104, stock: true, description: "Light popcorn for movie nights, healthy snacking, and quick bites." },
  { id: 63, name: "Milk Chocolate", brand: "ChocoJoy", category: "Snacks", weight: "100 g", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80", mrp: 120, price: 99, rating: 4.6, reviews: 210, stock: true, description: "Smooth milk chocolate made for sweet cravings and guilt-free indulgence." },
  { id: 64, name: "Dark Chocolate", brand: "ChocoJoy", category: "Snacks", weight: "100 g", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80", mrp: 140, price: 119, rating: 4.7, reviews: 134, stock: true, description: "Velvety dark chocolate for rich cocoa flavor and slow savoring." },
  { id: 65, name: "Dry Fruits Mix", brand: "Snack Basket", category: "Snacks", weight: "250 g", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80", mrp: 330, price: 299, rating: 4.8, reviews: 118, stock: true, description: "A premium trail mix of nuts and dried fruits for a quick energy boost." },
  { id: 66, name: "Roasted Almonds", brand: "Snack Basket", category: "Snacks", weight: "200 g", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80", mrp: 290, price: 249, rating: 4.7, reviews: 126, stock: true, description: "Delightfully roasted almonds for cravings, snacking, and daily nutrition." },

  { id: 67, name: "Premium Tea", brand: "Tea Valley", category: "Beverages", weight: "500 g", image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80", mrp: 290, price: 249, rating: 4.6, reviews: 214, stock: true, description: "Classic premium tea leaves with a smooth, comforting aroma." },
  { id: 68, name: "Instant Coffee", brand: "Coffee Co.", category: "Beverages", weight: "200 g", image: "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=900&q=80", mrp: 340, price: 299, rating: 4.7, reviews: 200, stock: true, description: "Rich instant coffee perfect for calm mornings and quick energy boosts." },
  { id: 69, name: "Green Tea", brand: "Tea Valley", category: "Beverages", weight: "250 g", image: "https://images.unsplash.com/photo-1464226184884-fa520f5d0b5d?auto=format&fit=crop&w=900&q=80", mrp: 260, price: 229, rating: 4.6, reviews: 160, stock: true, description: "Refreshing green tea with a light flavor profile and daily wellness appeal." },
  { id: 70, name: "Orange Fruit Juice", brand: "Sip Fresh", category: "Beverages", weight: "1 L", image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=900&q=80", mrp: 140, price: 119, rating: 4.5, reviews: 120, stock: true, description: "Citrus fruit juice with sharp flavor and a refreshing finish." },
  { id: 71, name: "Apple Juice", brand: "Sip Fresh", category: "Beverages", weight: "1 L", image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=900&q=80", mrp: 130, price: 109, rating: 4.4, reviews: 126, stock: true, description: "Smooth apple juice for a naturally sweet, easy refreshment." },
  { id: 72, name: "Cola Soft Drink", brand: "Spark Pop", category: "Beverages", weight: "600 ml", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80", mrp: 90, price: 75, rating: 4.2, reviews: 132, stock: true, description: "Classic fizzy soft drink for easy chilling and quick refreshment." },
  { id: 73, name: "Health Drink", brand: "Vitality Plus", category: "Beverages", weight: "500 g", image: "https://images.unsplash.com/photo-1574170602528-20d8be0850c0?auto=format&fit=crop&w=900&q=80", mrp: 410, price: 359, rating: 4.6, reviews: 143, stock: true, description: "Balanced nutrition drink for energy, recovery, and everyday wellness." },
  { id: 74, name: "Packaged Water", brand: "Pure Sip", category: "Beverages", weight: "1 L", image: "https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=900&q=80", mrp: 40, price: 29, rating: 4.5, reviews: 96, stock: true, description: "Clean and refreshing water for hydration at home and on the go." },

  { id: 75, name: "Herbal Shampoo", brand: "Care Plus", category: "Personal Care", weight: "650 ml", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80", mrp: 390, price: 329, rating: 4.5, reviews: 180, stock: true, description: "Gentle herbal shampoo for strong, soft, and shiny hair care." },
  { id: 76, name: "Conditioner", brand: "Care Plus", category: "Personal Care", weight: "400 ml", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80", mrp: 330, price: 289, rating: 4.4, reviews: 172, stock: true, description: "Smooth conditioner that keeps hair soft, nourished, and easy to manage." },
  { id: 77, name: "Bath Soap", brand: "Care Plus", category: "Personal Care", weight: "4 x 100 g", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80", mrp: 180, price: 149, rating: 4.4, reviews: 154, stock: true, description: "Refreshing bath soap for a fresh, clean, and soothing daily wash." },
  { id: 78, name: "Face Wash", brand: "Glow Care", category: "Personal Care", weight: "150 ml", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80", mrp: 260, price: 229, rating: 4.6, reviews: 188, stock: true, description: "Gentle face wash designed to cleanse skin and keep it fresh." },
  { id: 79, name: "Toothpaste", brand: "Fresh Smile", category: "Personal Care", weight: "200 g", image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=900&q=80", mrp: 110, price: 89, rating: 4.5, reviews: 119, stock: true, description: "Refreshing toothpaste that protects enamel while keeping breath fresh." },
  { id: 80, name: "Toothbrush", brand: "Fresh Smile", category: "Personal Care", weight: "1 pc", image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=900&q=80", mrp: 90, price: 69, rating: 4.3, reviews: 86, stock: true, description: "Soft bristled toothbrush for daily oral care and gentle cleaning." },
  { id: 81, name: "Hair Oil", brand: "Glow Care", category: "Personal Care", weight: "200 ml", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80", mrp: 230, price: 199, rating: 4.7, reviews: 170, stock: true, description: "Nourishing hair oil that strengthens roots and adds shine." },
  { id: 82, name: "Deodorant", brand: "Glow Care", category: "Personal Care", weight: "150 ml", image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=900&q=80", mrp: 250, price: 219, rating: 4.5, reviews: 92, stock: true, description: "Long-lasting deodorant for freshness throughout busy days." },
  { id: 83, name: "Body Lotion", brand: "Glow Care", category: "Personal Care", weight: "250 ml", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80", mrp: 280, price: 239, rating: 4.6, reviews: 110, stock: true, description: "Lightweight body lotion to keep skin moisturized and soft." },
  { id: 84, name: "Hand Wash", brand: "Care Plus", category: "Personal Care", weight: "500 ml", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80", mrp: 120, price: 99, rating: 4.4, reviews: 118, stock: true, description: "Refreshing liquid hand wash that gently cleans and hydrates." },

  { id: 85, name: "Laundry Detergent", brand: "HomeCare", category: "Household", weight: "2 kg", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80", mrp: 280, price: 239, rating: 4.6, reviews: 170, stock: true, description: "Powerful laundry detergent for brighter, fresher clothes." },
  { id: 86, name: "Dishwash Liquid", brand: "HomeCare", category: "Household", weight: "500 ml", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80", mrp: 120, price: 99, rating: 4.5, reviews: 126, stock: true, description: "Grease-cutting dishwash that leaves utensils sparkling clean." },
  { id: 87, name: "Floor Cleaner", brand: "HomeCare", category: "Household", weight: "1 L", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80", mrp: 220, price: 189, rating: 4.4, reviews: 99, stock: true, description: "Effective floor cleaner that cuts grime and leaves surfaces fresh." },
  { id: 88, name: "Toilet Cleaner", brand: "HomeCare", category: "Household", weight: "500 ml", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80", mrp: 180, price: 149, rating: 4.5, reviews: 109, stock: true, description: "Targeted cleaner for hygienic and sparkling bathrooms." },
  { id: 89, name: "Garbage Bags", brand: "HomeCare", category: "Household", weight: "30 pcs", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80", mrp: 120, price: 99, rating: 4.3, reviews: 74, stock: true, description: "Strong and leak-resistant bags for easy household disposal." },
  { id: 90, name: "Tissues", brand: "HomeCare", category: "Household", weight: "200 pcs", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80", mrp: 140, price: 119, rating: 4.4, reviews: 102, stock: true, description: "Soft tissues for neat and convenient everyday hygiene use." },
  { id: 91, name: "Paper Towels", brand: "HomeCare", category: "Household", weight: "6 rolls", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80", mrp: 180, price: 149, rating: 4.6, reviews: 95, stock: true, description: "Absorbent paper towels built for quick cleanup and kitchen convenience." },
  { id: 92, name: "Cleaning Brush", brand: "HomeCare", category: "Household", weight: "1 pc", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80", mrp: 110, price: 89, rating: 4.3, reviews: 68, stock: true, description: "Sturdy brush for hard-to-reach corners and household cleaning tasks." }
];

const categoryData = [
  { name: "All", emoji: "🛒" },
  { name: "Fruits & Vegetables", emoji: "🥬" },
  { name: "Dairy & Breakfast", emoji: "🥛" },
  { name: "Rice & Grains", emoji: "🍚" },
  { name: "Masala & Cooking", emoji: "🌶️" },
  { name: "Snacks", emoji: "🍪" },
  { name: "Beverages", emoji: "☕" },
  { name: "Personal Care", emoji: "🧴" },
  { name: "Household", emoji: "🧹" }
];

const categoryImages = {
  "Fruits & Vegetables": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80",
  "Dairy & Breakfast": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=500&q=80",
  "Rice & Grains": "https://images.unsplash.com/photo-1586201375761-83865001a7c6?auto=format&fit=crop&w=500&q=80",
  "Masala & Cooking": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80",
  "Snacks": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80",
  "Beverages": "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=500&q=80",
  "Personal Care": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80",
  "Household": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=500&q=80"
};

const state = {
  currentCategory: "All",
  sortBy: "popular",
  searchTerm: "",
  filters: {
    brands: [],
    priceRange: "all",
    minRating: 0,
    minDiscount: 0,
    inStockOnly: false
  },
  cart: loadFromStorage("freshcart-cart", []),
  wishlist: loadFromStorage("freshcart-wishlist", []),
  recentSearches: loadFromStorage("freshcart-recent-searches", []),
  selectedProduct: null,
  checkoutStep: 1,
  loginOpen: false,
  modalOpen: false,
  accountMode: "login"
};

const elements = {
  productGrid: document.getElementById("productGrid"),
  cartItems: document.getElementById("cartItems"),
  cartCount: document.getElementById("cartCount"),
  subtotal: document.getElementById("subtotal"),
  delivery: document.getElementById("delivery"),
  total: document.getElementById("total"),
  save: document.getElementById("saveAmount"),
  searchInput: document.getElementById("searchInput"),
  searchSuggestions: document.getElementById("searchSuggestions"),
  categoryNav: document.getElementById("categoryNav"),
  categoryGrid: document.getElementById("categoryGrid"),
  filterSidebar: document.getElementById("filterSidebar"),
  modal: document.getElementById("modal"),
  modalBackdrop: document.getElementById("modalBackdrop"),
  modalBody: document.getElementById("modalBody"),
  cartPanel: document.getElementById("cartPanel"),
  wishlistModal: document.getElementById("wishlistModal"),
  wishlistList: document.getElementById("wishlistList"),
  loginModal: document.getElementById("loginModal"),
  checkoutModal: document.getElementById("checkoutModal"),
  orderSuccessModal: document.getElementById("orderSuccessModal"),
  orderTrackingModal: document.getElementById("orderTrackingModal"),
  toast: document.getElementById("toast"),
  sortSelect: document.getElementById("sortSelect"),
  filterToggle: document.getElementById("filterToggle"),
  checkoutForm: document.getElementById("checkoutForm"),
  loginForm: document.getElementById("loginForm"),
  orderTrackingStatus: document.getElementById("orderTrackingStatus")
};

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getProductById(id) {
  return products.find((product) => product.id === Number(id));
}

function getDiscount(product) {
  return Math.round(((product.mrp - product.price) / product.mrp) * 100);
}

function renderCategoryTabs() {
  const tabs = categoryData
    .map((category) => {
      const isActive = category.name === state.currentCategory;
      return `
        <button class="category-tab ${isActive ? "active" : ""}" data-category="${category.name}" aria-label="Filter by ${category.name}">
          ${category.emoji} ${category.name}
        </button>
      `;
    })
    .join("");

  elements.categoryNav.innerHTML = tabs;

  document.querySelectorAll(".category-tab").forEach((button) => {
    button.addEventListener("click", () => {
      filterCategory(button.dataset.category);
    });
  });
}

function renderCategoryCards() {
  const cards = categoryData.slice(1).map((category) => `
    <button class="category-card" data-category="${category.name}" aria-label="Open ${category.name}">
      <img src="${categoryImages[category.name]}" alt="${category.name}" loading="lazy" onerror="this.src='https://placehold.co/500x500?text=Category'" />
      <h3>${category.name}</h3>
    </button>
  `).join("");

  elements.categoryGrid.innerHTML = cards;

  document.querySelectorAll(".category-card").forEach((button) => {
    button.addEventListener("click", () => {
      filterCategory(button.dataset.category);
    });
  });
}

function getFilteredProducts() {
  let result = products.filter((product) => {
    const matchesCategory = state.currentCategory === "All" || product.category === state.currentCategory;
    const matchesSearch = !state.searchTerm || [product.name, product.brand, product.category].some((field) => field.toLowerCase().includes(state.searchTerm.toLowerCase()));
    const matchesBrand = !state.filters.brands.length || state.filters.brands.includes(product.brand);
    const matchesPrice =
      state.filters.priceRange === "all" ||
      (state.filters.priceRange === "under-100" && product.price < 100) ||
      (state.filters.priceRange === "100-200" && product.price >= 100 && product.price <= 200) ||
      (state.filters.priceRange === "over-200" && product.price > 200);
    const matchesRating = product.rating >= state.filters.minRating;
    const matchesDiscount = getDiscount(product) >= state.filters.minDiscount;
    const matchesStock = !state.filters.inStockOnly || product.stock;

    return matchesCategory && matchesSearch && matchesBrand && matchesPrice && matchesRating && matchesDiscount && matchesStock;
  });

  if (state.sortBy === "price-low") result = [...result].sort((a, b) => a.price - b.price);
  if (state.sortBy === "price-high") result = [...result].sort((a, b) => b.price - a.price);
  if (state.sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
  if (state.sortBy === "discount") result = [...result].sort((a, b) => getDiscount(b) - getDiscount(a));
  if (state.sortBy === "popular") result = [...result].sort((a, b) => b.reviews - a.reviews);
  if (state.sortBy === "new") result = [...result].sort((a, b) => b.id - a.id);

  return result;
}

function renderProducts() {
  const visibleProducts = getFilteredProducts();

  if (!visibleProducts.length) {
    elements.productGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-icon">🔍</div>
        <h3>No products found</h3>
        <p>Try another product or category.</p>
      </div>
    `;
    return;
  }

  elements.productGrid.innerHTML = visibleProducts.map((product) => {
    const discount = getDiscount(product);
    const inWishlist = state.wishlist.includes(product.id);
    return `
      <article class="product-card" aria-label="${product.name}">
        <div class="product-visual">
          <span class="badge">${discount}% OFF</span>
          <button class="wishlist-heart ${inWishlist ? "active" : ""}" data-wishlist-id="${product.id}" aria-label="Add ${product.name} to wishlist">
            ${inWishlist ? "♥" : "♡"}
          </button>
          <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/500x500?text=Product'" />
        </div>
        <div class="product-body">
          <h3 class="product-name">${product.name}</h3>
          <div class="product-meta">${product.brand} • ${product.weight}</div>
          <div class="product-rating">⭐ ${product.rating} (${product.reviews})</div>
          <div class="price-row">
            <strong>₹${product.price}</strong>
            <span class="mrp">₹${product.mrp}</span>
          </div>
          <button class="product-details-btn" data-product-id="${product.id}">View Details</button>
          <button class="add-cart-btn" data-cart-id="${product.id}">Add to Cart</button>
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".add-cart-btn").forEach((button) => {
    button.addEventListener("click", () => addToCart(Number(button.dataset.cartId)));
  });

  document.querySelectorAll(".product-details-btn").forEach((button) => {
    button.addEventListener("click", () => openProductDetails(Number(button.dataset.productId)));
  });

  document.querySelectorAll(".wishlist-heart").forEach((button) => {
    button.addEventListener("click", () => toggleWishlist(Number(button.dataset.wishlistId)));
  });
}

function renderCart() {
  if (!state.cart.length) {
    elements.cartItems.innerHTML = `
      <div class="empty-cart">
        <div class="empty-icon">🛒</div>
        <h4>Your cart is empty</h4>
        <p>Looks like you haven't added anything yet.</p>
        <button class="primary-btn" onclick="closeCart(); document.getElementById('productGrid').scrollIntoView({behavior:'smooth'});">Start Shopping</button>
      </div>
    `;
    elements.subtotal.textContent = "₹0";
    elements.delivery.textContent = "₹0";
    elements.total.textContent = "₹0";
    elements.save.textContent = "₹0";
    elements.cartCount.textContent = "0";
    return;
  }

  elements.cartItems.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://placehold.co/500x500?text=Product'" />
      </div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="price-line">₹${item.price}</div>
        <div class="cart-item-controls">
          <div class="cart-item-qty">
            <button type="button" aria-label="Decrease quantity" onclick="changeQuantity(${item.id}, -1)">−</button>
            <span>${item.quantity}</span>
            <button type="button" aria-label="Increase quantity" onclick="changeQuantity(${item.id}, 1)">+</button>
          </div>
          <button class="remove-link" type="button" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join("");

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 499 ? 0 : 40;
  const discount = state.cart.reduce((sum, item) => sum + (item.mrp - item.price) * item.quantity, 0);
  const total = subtotal + deliveryFee;

  elements.subtotal.textContent = `₹${subtotal}`;
  elements.delivery.textContent = deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`;
  elements.total.textContent = `₹${total}`;
  elements.save.textContent = `₹${discount}`;
  elements.cartCount.textContent = String(state.cart.reduce((sum, item) => sum + item.quantity, 0));
}

function updateCartBadge() {
  const totalItems = state.cart.reduce((total, item) => total + item.quantity, 0);
  elements.cartCount.textContent = String(totalItems);
}

function addToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  saveToStorage("freshcart-cart", state.cart);
  renderCart();
  openCart();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveToStorage("freshcart-cart", state.cart);
  renderCart();
  showToast("Product removed from cart");
}

function changeQuantity(productId, change) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveToStorage("freshcart-cart", state.cart);
  renderCart();
}

function updateWishlistStorage() {
  saveToStorage("freshcart-wishlist", state.wishlist);
}

function toggleWishlist(productId) {
  const product = getProductById(productId);
  if (!product) return;

  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    showToast("Removed from wishlist");
  } else {
    state.wishlist.push(productId);
    showToast("Added to wishlist ❤️");
  }

  updateWishlistStorage();
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  if (!state.wishlist.length) {
    elements.wishlistList.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">♡</div>
        <h3>Your wishlist is empty</h3>
        <p>Save products you love for later.</p>
      </div>
    `;
    return;
  }

  const wishlistProducts = state.wishlist.map((id) => getProductById(id)).filter(Boolean);

  elements.wishlistList.innerHTML = wishlistProducts.map((product) => `
    <div class="wishlist-item">
      <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/500x500?text=Product'" />
      <div class="info">
        <h4>${product.name}</h4>
        <div class="meta">${product.brand} • ${product.weight}</div>
        <div class="meta">₹${product.price}</div>
      </div>
      <button type="button" onclick="addToCart(${product.id}); closeWishlist();">Add</button>
    </div>
  `).join("");
}

function openCart() {
  elements.cartPanel.classList.add("open");
}

function closeCart() {
  elements.cartPanel.classList.remove("open");
}

function openWishlist() {
  renderWishlist();
  elements.wishlistModal.classList.add("show");
  elements.modalBackdrop.classList.add("show");
}

function closeWishlist() {
  elements.wishlistModal.classList.remove("show");
  elements.modalBackdrop.classList.remove("show");
}

function openProductDetails(productId) {
  const product = getProductById(productId);
  if (!product) return;

  state.selectedProduct = product;
  const discount = getDiscount(product);

  elements.modalBody.innerHTML = `
    <div class="detail-view">
      <div class="detail-visual">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/500x500?text=Product'" />
      </div>
      <div class="detail-info">
        <h2>${product.name}</h2>
        <div class="detail-rating">
          <span>⭐ ${product.rating}</span>
          <span>(${product.reviews} reviews)</span>
        </div>
        <div class="meta-line"><strong>${product.weight}</strong></div>
        <div class="detail-price">
          <strong>₹${product.price}</strong>
          <span class="detail-mrp">₹${product.mrp}</span>
          <span class="discount-tag">${discount}% OFF</span>
        </div>
        <div class="detail-desc">${product.description}</div>
        <div class="quantity-row">
          <div class="qty-box">
            <button type="button" onclick="adjustDetailQuantity(-1)">−</button>
            <span id="detailQty">1</span>
            <button type="button" onclick="adjustDetailQuantity(1)">+</button>
          </div>
        </div>
        <div class="detail-actions">
          <button class="primary-btn" type="button" onclick="addSelectedProductToCart()">Add to Cart</button>
          <button class="outline-btn" type="button" onclick="showToast('Demo mode: checkout started');">Buy Now</button>
        </div>
      </div>
    </div>
  `;

  elements.modal.classList.add("show");
  elements.modalBackdrop.classList.add("show");
}

function closeModal() {
  elements.modal.classList.remove("show");
  elements.modalBackdrop.classList.remove("show");
}

function adjustDetailQuantity(change) {
  const qtyEl = document.getElementById("detailQty");
  if (!qtyEl) return;

  let quantity = Number(qtyEl.textContent || 1);
  quantity = Math.max(1, quantity + change);
  qtyEl.textContent = String(quantity);
}

function addSelectedProductToCart() {
  const qtyEl = document.getElementById("detailQty");
  if (!state.selectedProduct) return;

  const quantity = Number(qtyEl?.textContent || 1);
  const existing = state.cart.find((item) => item.id === state.selectedProduct.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({ ...state.selectedProduct, quantity });
  }

  saveToStorage("freshcart-cart", state.cart);
  renderCart();
  closeModal();
  showToast(`${state.selectedProduct.name} added to cart`);
}

function openLogin() {
  elements.loginModal.classList.add("show");
  elements.modalBackdrop.classList.add("show");
}

function closeLogin() {
  elements.loginModal.classList.remove("show");
  elements.modalBackdrop.classList.remove("show");
}

function switchAuthMode(mode) {
  state.accountMode = mode;
  const loginTitle = document.getElementById("loginTitle");
  const toggleText = document.getElementById("authToggleText");
  const submitText = document.getElementById("loginSubmitText");

  if (mode === "login") {
    loginTitle.textContent = "Login";
    toggleText.textContent = "Don't have an account?";
    submitText.textContent = "Login";
  } else {
    loginTitle.textContent = "Create Account";
    toggleText.textContent = "Already have an account?";
    submitText.textContent = "Create Account";
  }
}

function handleLogin(event) {
  event.preventDefault();
  const form = event.target;
  const fields = new FormData(form);
  const email = fields.get("mobileOrEmail");
  const password = fields.get("password");

  if (!email || !password) {
    showToast("Please complete the form");
    return;
  }

  showToast("Login successful — Demo Mode");
  closeLogin();
  form.reset();
}

function openCheckout() {
  if (!state.cart.length) {
    showToast("Your cart is empty");
    return;
  }
  elements.checkoutModal.classList.add("show");
  elements.modalBackdrop.classList.add("show");
}

function closeCheckout() {
  elements.checkoutModal.classList.remove("show");
  elements.modalBackdrop.classList.remove("show");
}

function nextCheckoutStep() {
  state.checkoutStep += 1;
  renderCheckoutStep();
}

function prevCheckoutStep() {
  state.checkoutStep = Math.max(1, state.checkoutStep - 1);
  renderCheckoutStep();
}

function renderCheckoutStep() {
  const stepTitles = ["Delivery Address", "Delivery Slot", "Payment"];
  const stepBars = document.querySelectorAll(".step-pill");
  stepBars.forEach((step, index) => {
    step.classList.toggle("active", index + 1 === state.checkoutStep);
  });

  const section = document.getElementById("checkoutStepSection");
  if (state.checkoutStep === 1) {
    section.innerHTML = `
      <div class="form-grid">
        <div class="form-field"><label>Full Name</label><input type="text" name="fullName" placeholder="John Doe" /></div>
        <div class="form-field"><label>Mobile Number</label><input type="tel" name="mobile" placeholder="9876543210" /></div>
        <div class="form-field" style="grid-column: 1 / -1;"><label>House / Flat</label><input type="text" name="house" placeholder="12, Green Avenue" /></div>
        <div class="form-field" style="grid-column: 1 / -1;"><label>Street</label><input type="text" name="street" placeholder="Main Road" /></div>
        <div class="form-field"><label>Area</label><input type="text" name="area" placeholder="Peelamedu" /></div>
        <div class="form-field"><label>City</label><input type="text" name="city" placeholder="Coimbatore" /></div>
        <div class="form-field"><label>State</label><input type="text" name="state" placeholder="Tamil Nadu" /></div>
        <div class="form-field"><label>Pincode</label><input type="text" name="pincode" placeholder="641004" /></div>
      </div>
    `;
  }

  if (state.checkoutStep === 2) {
    section.innerHTML = `
      <div class="payment-grid">
        <label class="payment-option"><input type="radio" name="timeSlot" checked /><span>Today 6 PM – 8 PM</span></label>
        <label class="payment-option"><input type="radio" name="timeSlot" /><span>Tomorrow 8 AM – 10 AM</span></label>
        <label class="payment-option"><input type="radio" name="timeSlot" /><span>Tomorrow 10 AM – 12 PM</span></label>
        <label class="payment-option"><input type="radio" name="timeSlot" /><span>Tomorrow 12 PM – 2 PM</span></label>
      </div>
    `;
  }

  if (state.checkoutStep === 3) {
    section.innerHTML = `
      <div class="payment-grid">
        <label class="payment-option"><input type="radio" name="paymentMethod" checked /><span>UPI</span></label>
        <label class="payment-option"><input type="radio" name="paymentMethod" /><span>Credit / Debit Card</span></label>
        <label class="payment-option"><input type="radio" name="paymentMethod" /><span>Net Banking</span></label>
        <label class="payment-option"><input type="radio" name="paymentMethod" /><span>Cash on Delivery</span></label>
      </div>
    `;
  }

  const actionWrap = document.getElementById("checkoutActionWrap");
  actionWrap.innerHTML = state.checkoutStep < 3
    ? `
      <button class="outline-btn" type="button" onclick="prevCheckoutStep()">Back</button>
      <button class="primary-btn" type="button" onclick="nextCheckoutStep()">Continue</button>
    `
    : `
      <button class="outline-btn" type="button" onclick="prevCheckoutStep()">Back</button>
      <button class="primary-btn" type="button" onclick="placeOrder()">Place Order</button>
    `;

  const stepLabel = document.getElementById("checkoutStepTitle");
  stepLabel.textContent = stepTitles[state.checkoutStep - 1];
}

function placeOrder() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 499 ? 0 : 40;
  const total = subtotal + deliveryFee;

  const orderId = `FC${new Date().toISOString().slice(0, 10).replace(/-/g, "")}${String(Math.floor(Math.random() * 9000) + 1000)}`;

  document.getElementById("orderId").textContent = orderId;
  document.getElementById("deliveryTiming").textContent = "Today, 6 PM – 8 PM";
  document.getElementById("estimatedTotal").textContent = `₹${total}`;

  state.cart = [];
  saveToStorage("freshcart-cart", state.cart);
  renderCart();
  closeCheckout();
  elements.orderSuccessModal.classList.add("show");
  elements.modalBackdrop.classList.add("show");
}

function closeOrderSuccess() {
  elements.orderSuccessModal.classList.remove("show");
  elements.modalBackdrop.classList.remove("show");
}

function trackOrder() {
  closeOrderSuccess();
  elements.orderTrackingModal.classList.add("show");
  elements.modalBackdrop.classList.add("show");
}

function closeTracking() {
  elements.orderTrackingModal.classList.remove("show");
  elements.modalBackdrop.classList.remove("show");
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2200);
}

function filterCategory(categoryName) {
  state.currentCategory = categoryName;
  renderCategoryTabs();
  renderProducts();
  document.querySelector("#productGrid")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setupSearch() {
  const recent = state.recentSearches.slice(0, 5);
  const suggestions = [...new Set([
    ...recent,
    ...products.map((product) => product.name),
    ...products.map((product) => product.brand),
    ...products.map((product) => product.category)
  ])].filter(Boolean).slice(0, 8);

  elements.searchSuggestions.innerHTML = suggestions
    .filter((item) => item.toLowerCase().includes(elements.searchInput.value.toLowerCase()))
    .slice(0, 6)
    .map((item) => `
      <button type="button" class="search-suggestion" data-search-term="${item}">
        <span>${item}</span>
        <span>↵</span>
      </button>
    `)
    .join("");

  document.querySelectorAll(".search-suggestion").forEach((button) => {
    button.addEventListener("click", () => {
      elements.searchInput.value = button.dataset.searchTerm;
      state.searchTerm = button.dataset.searchTerm;
      updateRecentSearches(button.dataset.searchTerm);
      renderProducts();
      elements.searchSuggestions.classList.add("hidden");
    });
  });
}

function updateRecentSearches(term) {
  if (!term.trim()) return;
  state.recentSearches = [term.trim(), ...state.recentSearches.filter((item) => item !== term.trim())].slice(0, 5);
  saveToStorage("freshcart-recent-searches", state.recentSearches);
}

function handleSearchInput() {
  const value = elements.searchInput.value.trim();
  state.searchTerm = value;

  if (!value) {
    elements.searchSuggestions.classList.add("hidden");
    renderProducts();
    return;
  }

  updateRecentSearches(value);
  setupSearch();
  elements.searchSuggestions.classList.remove("hidden");
  renderProducts();
}

function bindEvents() {
  elements.searchInput.addEventListener("input", handleSearchInput);
  document.getElementById("searchButton").addEventListener("click", () => {
    state.searchTerm = elements.searchInput.value.trim();
    renderProducts();
    elements.searchSuggestions.classList.add("hidden");
  });

  document.getElementById("wishlistButton").addEventListener("click", openWishlist);
  document.getElementById("loginButton").addEventListener("click", openLogin);
  document.getElementById("cartButton").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  document.getElementById("closeModal").addEventListener("click", closeModal);
  document.getElementById("closeWishlist").addEventListener("click", closeWishlist);
  document.getElementById("closeLogin").addEventListener("click", closeLogin);
  document.getElementById("closeCheckout").addEventListener("click", closeCheckout);
  document.getElementById("closeOrderSuccess").addEventListener("click", closeOrderSuccess);
  document.getElementById("closeTracking").addEventListener("click", closeTracking);
  document.getElementById("checkoutTrigger").addEventListener("click", openCheckout);
  document.getElementById("proceedCheckout").addEventListener("click", openCheckout);
  document.getElementById("trackOrderButton").addEventListener("click", trackOrder);
  elements.modalBackdrop.addEventListener("click", () => {
    closeModal();
    closeLogin();
    closeCheckout();
    closeOrderSuccess();
    closeTracking();
    closeWishlist();
  });

  elements.sortSelect.addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    renderProducts();
  });

  document.getElementById("filterBrandSelect").addEventListener("change", (event) => {
    const value = event.target.value;
    if (!value) return;
    if (!state.filters.brands.includes(value)) {
      state.filters.brands.push(value);
      renderProducts();
      renderFilterSummary();
    }
    event.target.value = "";
  });

  document.getElementById("clearFilters").addEventListener("click", () => {
    state.filters = {
      brands: [],
      priceRange: "all",
      minRating: 0,
      minDiscount: 0,
      inStockOnly: false
    };
    document.getElementById("priceFilter").value = "all";
    document.getElementById("ratingFilter").value = "0";
    document.getElementById("discountFilter").value = "0";
    document.getElementById("stockOnly").checked = false;
    renderProducts();
    renderFilterSummary();
  });

  document.getElementById("priceFilter").addEventListener("change", (event) => {
    state.filters.priceRange = event.target.value;
    renderProducts();
  });

  document.getElementById("ratingFilter").addEventListener("change", (event) => {
    state.filters.minRating = Number(event.target.value);
    renderProducts();
  });

  document.getElementById("discountFilter").addEventListener("change", (event) => {
    state.filters.minDiscount = Number(event.target.value);
    renderProducts();
  });

  document.getElementById("stockOnly").addEventListener("change", (event) => {
    state.filters.inStockOnly = event.target.checked;
    renderProducts();
  });

  elements.filterToggle.addEventListener("click", () => {
    elements.filterSidebar.classList.toggle("show");
  });

  elements.loginForm.addEventListener("submit", handleLogin);
  document.getElementById("createAccountLink").addEventListener("click", () => switchAuthMode("signup"));
  document.getElementById("loginLink").addEventListener("click", () => switchAuthMode("login"));

  document.getElementById("shopNowBtn").addEventListener("click", () => {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("dealButton").addEventListener("click", () => {
    const dealProducts = products.filter((product) => getDiscount(product) >= 15);
    state.currentCategory = "All";
    state.searchTerm = "";
    elements.searchInput.value = "";
    renderCategoryTabs();
    renderProductsByCustomList(dealProducts);
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("mobileHome").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.getElementById("mobileCategories").addEventListener("click", () => document.getElementById("categories").scrollIntoView({ behavior: "smooth" }));
  document.getElementById("mobileWishlist").addEventListener("click", openWishlist);
  document.getElementById("mobileCart").addEventListener("click", openCart);
  document.getElementById("mobileProfile").addEventListener("click", openLogin);
}

function renderProductsByCustomList(list) {
  const filtered = list;
  if (!filtered.length) {
    elements.productGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-icon">🔍</div>
        <h3>No products found</h3>
        <p>Try another product or category.</p>
      </div>
    `;
    return;
  }

  elements.productGrid.innerHTML = filtered.map((product) => {
    const discount = getDiscount(product);
    const inWishlist = state.wishlist.includes(product.id);
    return `
      <article class="product-card" aria-label="${product.name}">
        <div class="product-visual">
          <span class="badge">${discount}% OFF</span>
          <button class="wishlist-heart ${inWishlist ? "active" : ""}" data-wishlist-id="${product.id}" aria-label="Add ${product.name} to wishlist">
            ${inWishlist ? "♥" : "♡"}
          </button>
          <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/500x500?text=Product'" />
        </div>
        <div class="product-body">
          <h3 class="product-name">${product.name}</h3>
          <div class="product-meta">${product.brand} • ${product.weight}</div>
          <div class="product-rating">⭐ ${product.rating} (${product.reviews})</div>
          <div class="price-row">
            <strong>₹${product.price}</strong>
            <span class="mrp">₹${product.mrp}</span>
          </div>
          <button class="product-details-btn" data-product-id="${product.id}">View Details</button>
          <button class="add-cart-btn" data-cart-id="${product.id}">Add to Cart</button>
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".add-cart-btn").forEach((button) => {
    button.addEventListener("click", () => addToCart(Number(button.dataset.cartId)));
  });

  document.querySelectorAll(".product-details-btn").forEach((button) => {
    button.addEventListener("click", () => openProductDetails(Number(button.dataset.productId)));
  });

  document.querySelectorAll(".wishlist-heart").forEach((button) => {
    button.addEventListener("click", () => toggleWishlist(Number(button.dataset.wishlistId)));
  });
}

function renderFilterSummary() {
  const active = [];
  if (state.filters.brands.length) active.push(`${state.filters.brands.length} brands`);
  if (state.filters.priceRange !== "all") active.push(`Price ${state.filters.priceRange}`);
  if (state.filters.minRating) active.push(`Rating ${state.filters.minRating}+`);
  if (state.filters.minDiscount) active.push(`Discount ${state.filters.minDiscount}%+`);
  if (state.filters.inStockOnly) active.push("In stock");

  document.getElementById("activeFilters").textContent = active.length ? active.join(" • ") : "No filters";
}

function init() {
  renderCategoryTabs();
  renderCategoryCards();
  renderProducts();
  renderCart();
  renderWishlist();
  bindEvents();
  renderFilterSummary();
  setupSearch();
  updateCartBadge();
}

init();
