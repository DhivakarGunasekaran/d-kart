const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

/**
 * Connect to MongoDB
 * Uses in-memory MongoDB server if MONGO_URI is not set or connection fails
 * This allows the app to run without installing MongoDB locally
 */
const connectDB = async () => {
  try {
    // Try connecting to configured MongoDB first
    const uri = process.env.MONGO_URI;
    if (uri && uri !== 'mongodb://localhost:27017/ecommerce') {
      await mongoose.connect(uri);
      console.log(`✅ MongoDB Connected: ${mongoose.connection.host}`);
      return;
    }
  } catch (err) {
    console.log('⚠️  Could not connect to external MongoDB, falling back to in-memory...');
  }

  // Fallback: use in-memory MongoDB server
  try {
    console.log('📦 Starting in-memory MongoDB server...');
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
    console.log(`✅ In-Memory MongoDB Connected`);
    console.log('⚠️  Data will be lost when the server stops. Use a real MongoDB for persistence.');

    // Auto-seed the database when using in-memory mode
    await seedDatabase();
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

/**
 * Seed the database with sample data (for in-memory mode)
 */
const seedDatabase = async () => {
  const User = require('../models/User');
  const Product = require('../models/Product');
  const Review = require('../models/Review');

  // Check if already seeded
  const userCount = await User.countDocuments();
  if (userCount > 0) return;

  console.log('🌱 Auto-seeding database...');

  const placeholderImg = (text, bg = '6366f1', fg = 'ffffff') =>
    `https://placehold.co/600x600/${bg}/${fg}?text=${encodeURIComponent(text)}`;

  // Create admin user
  const adminUser = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
    phone: '+1234567890',
    address: { street: '123 Admin St', city: 'New York', state: 'NY', zip: '10001', country: 'US' }
  });

  // Create test user
  const testUser = await User.create({
    name: 'John Doe',
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
    phone: '+1987654321',
    address: { street: '456 User Ave', city: 'Los Angeles', state: 'CA', zip: '90001', country: 'US' }
  });

  const sampleProducts = [
    { name: 'Organic Bananas', description: 'Fresh, socially responsible and organic bananas. Perfectly ripened.', price: 2.99, comparePrice: 3.99, category: 'Produce', brand: 'Nature Farms', stock: 100, images: [{ url: '/media/banana.png' }], featured: true, ratings: 4.8, numReviews: 128 },
    { name: 'Whole Milk', description: 'Rich, creamy whole milk from pasture-raised cows. Gallon size.', price: 3.49, comparePrice: 4.49, category: 'Dairy', brand: 'Happy Cows', stock: 50, images: [{ url: '/media/milk.png' }], featured: true, ratings: 4.7, numReviews: 89 },
    { name: 'Farm Fresh Eggs', description: 'One dozen large, grade A brown eggs from free-range hens.', price: 4.99, comparePrice: 5.99, category: 'Dairy', brand: 'Sunrise Farms', stock: 80, images: [{ url: '/media/Egg.png' }], featured: true, ratings: 4.9, numReviews: 245 },
    { name: 'Artisan Sourdough Bread', description: 'Freshly baked sourdough loop with a crisp crust and chewy interior.', price: 5.99, comparePrice: 6.99, category: 'Bakery', brand: 'Oven Bake', stock: 30, images: [{ url: '/media/bread.png' }], featured: true, ratings: 4.8, numReviews: 156 },
    { name: 'Avocados', description: 'Ripe and ready to eat Hass avocados. Pack of 4.', price: 4.50, comparePrice: 5.50, category: 'Produce', brand: 'Green Earth', stock: 65, images: [{ url: placeholderImg('Avocado', '86efac', '14532d') }], featured: false, ratings: 4.5, numReviews: 87 },
    { name: 'Organic Spinach', description: 'Pre-washed baby spinach leaves. Great for salads or smoothies.', price: 3.29, comparePrice: 4.29, category: 'Produce', brand: 'Nature Farms', stock: 45, images: [{ url: placeholderImg('Spinach', 'bbf7d0', '166534') }], featured: false, ratings: 4.6, numReviews: 112 },
    { name: 'Cheddar Cheese Block', description: 'Sharp cheddar cheese block aged to perfection.', price: 6.49, comparePrice: 7.49, category: 'Dairy', brand: 'Wisconsin Dairy', stock: 40, images: [{ url: placeholderImg('Cheese', 'fde047', 'a16207') }], featured: false, ratings: 4.7, numReviews: 76 },
    { name: 'Fresh Chicken Breast', description: 'Boneless, skinless chicken breast. Raised without antibiotics.', price: 9.99, comparePrice: 12.99, category: 'Meat', brand: 'Premium Meats', stock: 25, images: [{ url: '/media/Chicken.png' }], featured: true, ratings: 4.4, numReviews: 203 },
    { name: 'Ground Beef 80/20', description: 'Fresh ground beef, 80% lean, 20% fat. Perfect for burgers.', price: 7.99, comparePrice: 9.99, category: 'Meat', brand: 'Premium Meats', stock: 35, images: [{ url: placeholderImg('Ground+Beef', 'fecaca', '991b1b') }], featured: false, ratings: 4.5, numReviews: 154 },
    { name: 'Jasmine Rice', description: 'Premium fragrant jasmine white rice. 5lb bag.', price: 11.99, comparePrice: 14.99, category: 'Pantry', brand: 'Asian Harvest', stock: 60, images: [{ url: placeholderImg('Rice', 'f8fafc', '475569') }], featured: false, ratings: 4.8, numReviews: 321 },
    { name: 'Extra Virgin Olive Oil', description: 'Cold-pressed extra virgin olive oil. 500ml glass bottle.', price: 14.99, comparePrice: 18.99, category: 'Pantry', brand: 'Mediterra', stock: 40, images: [{ url: '/media/olive+oil.png' }], featured: true, ratings: 4.9, numReviews: 210 },
    { name: 'Organic Pasta', description: 'Italian penne pasta made with organic durum wheat semolina.', price: 2.49, comparePrice: 3.49, category: 'Pantry', brand: 'Roma Brands', stock: 90, images: [{ url: placeholderImg('Pasta', 'fef08a', 'a16207') }], featured: false, ratings: 4.6, numReviews: 95 },
    { name: 'Marinara Tomato Sauce', description: 'Classic marinara sauce with San Marzano tomatoes and basil.', price: 4.99, comparePrice: 5.99, category: 'Pantry', brand: 'Nonna', stock: 55, images: [{ url: placeholderImg('Sauce', 'fca5a5', 'b91c1c') }], featured: false, ratings: 4.7, numReviews: 178 },
    { name: 'Coffee Beans - Dark Roast', description: 'Fair-trade, single-origin dark roast Arabica coffee beans.', price: 12.99, comparePrice: 15.99, category: 'Beverages', brand: 'Morning Brew', stock: 40, images: [{ url: '/media/Coffee.png' }], featured: true, ratings: 4.8, numReviews: 312 },
    { name: 'Orange Juice', description: '100% pure squeezed orange juice, not from concentrate.', price: 4.49, comparePrice: 5.49, category: 'Beverages', brand: 'Citrus Grove', stock: 50, images: [{ url: placeholderImg('Juice', 'fdba74', 'c2410c') }], featured: false, ratings: 4.5, numReviews: 134 },
    { name: 'Bottled Spring Water', description: 'Natural spring water. 24-pack of 16.9 oz bottles.', price: 5.99, comparePrice: 7.99, category: 'Beverages', brand: 'Crystal Springs', stock: 120, images: [{ url: placeholderImg('Water', 'bfdbfe', '1e3a8a') }], featured: false, ratings: 4.6, numReviews: 245 },
    { name: 'Chocolate Chip Cookies', description: 'Freshly baked chocolate chip cookies. Pack of 12.', price: 4.99, comparePrice: 5.99, category: 'Snacks', brand: 'Sweet Treats', stock: 35, images: [{ url: placeholderImg('Cookies', 'fde047', '713f12') }], featured: false, ratings: 4.8, numReviews: 189 },
    { name: 'Potato Chips', description: 'Classic sea salt potato chips. Party size bag.', price: 3.99, comparePrice: 4.99, category: 'Snacks', brand: 'Crunch Co', stock: 80, images: [{ url: placeholderImg('Chips', 'fef08a', 'a16207') }], featured: false, ratings: 4.4, numReviews: 145 },
    { name: 'Dish Soap', description: 'Ultra grease-fighting dish soap with lemon scent.', price: 3.49, comparePrice: 4.49, category: 'Household', brand: 'Sparkle', stock: 65, images: [{ url: placeholderImg('Soap', 'fef08a', 'ca8a04') }], featured: false, ratings: 4.5, numReviews: 78 },
    { name: 'Paper Towels', description: 'Absorbent 2-ply paper towels. Pack of 6 rolls.', price: 8.99, comparePrice: 10.99, category: 'Household', brand: 'CleanHome', stock: 25, images: [{ url: placeholderImg('Towels', 'f8fafc', '475569') }], featured: false, ratings: 4.3, numReviews: 67 },
  ];

  await Product.insertMany(sampleProducts.map(p => ({ ...p, createdBy: adminUser._id })));

  // Sample reviews
  await Review.insertMany([
    { user: testUser._id, product: (await Product.findOne({ name: 'Organic Bananas' }))._id, rating: 5, comment: 'Very fresh and perfectly ripe. Great quality.' },
    { user: testUser._id, product: (await Product.findOne({ name: 'Whole Milk' }))._id, rating: 5, comment: 'Tastes pure and delicious!' },
    { user: testUser._id, product: (await Product.findOne({ name: 'Farm Fresh Eggs' }))._id, rating: 4, comment: 'Nice large eggs, very fresh.' },
  ]);

  console.log('✅ Database seeded: 20 products, 2 users, 3 reviews');
  console.log('   Admin: admin@example.com / admin123');
  console.log('   User:  user@example.com / user123');
};

module.exports = connectDB;
