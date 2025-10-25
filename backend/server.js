const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  isAdmin: { type: Boolean, default: false },
});
const User = mongoose.model('User', userSchema);

const restaurantSchema = new mongoose.Schema({
  name: String,
  menu: [{ name: String, price: Number }],
});
const Restaurant = mongoose.model('Restaurant', restaurantSchema);

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{ name: String, price: Number, quantity: Number }],
  total: Number,
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', orderSchema);

// Middleware for auth
const auth = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if(!token) return res.status(401).json({ msg: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch(e) { res.status(401).json({ msg: 'Invalid token' }); }
};

// --- Routes --- //
// Signup
app.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 8);
  const user = new User({ name, email, password: hashed });
  await user.save();
  res.json({ msg: 'User created' });
});

// Login
app.post('/login', async (req,res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if(!user) return res.status(400).json({ msg: 'User not found' });
  const isMatch = await bcrypt.compare(password, user.password);
  if(!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET);
  res.json({ token, user: { name: user.name, email: user.email, isAdmin: user.isAdmin } });
});

// Get restaurants
app.get('/restaurants', async (req,res) => {
  const restaurants = await Restaurant.find();
  res.json(restaurants);
});

// Admin: add restaurant/menu
app.post('/restaurants', auth, async (req,res) => {
  if(!req.user.isAdmin) return res.status(403).json({ msg: 'Admin only' });
  const restaurant = new Restaurant(req.body);
  await restaurant.save();
  res.json(restaurant);
});

// Place order
app.post('/orders', auth, async (req,res) => {
  const { items } = req.body;
  const total = items.reduce((a,i)=>a+i.price*i.quantity,0);
  const order = new Order({ user: req.user.id, items, total });
  await order.save();
  res.json(order);
});

// Get user orders
app.get('/orders', auth, async (req,res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt:-1 });
  res.json(orders);
});

// Admin: Update menu of a restaurant
app.put('/restaurants/:id/menu', auth, async (req,res)=>{
  if(!req.user.isAdmin) return res.status(403).json({ msg:'Admin only' });
  const { menu } = req.body;  // menu = [{name, price}, ...]
  const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, { menu }, { new:true });
  res.json(restaurant);
});

// Admin: delete menu item
app.delete('/restaurants/:id/menu/:index', auth, async (req,res)=>{
  if(!req.user.isAdmin) return res.status(403).json({ msg:'Admin only' });
  const restaurant = await Restaurant.findById(req.params.id);
  if(!restaurant) return res.status(404).json({ msg:'Restaurant not found' });
  restaurant.menu.splice(req.params.index, 1);
  await restaurant.save();
  res.json(restaurant);
});

// --- Seed Admin User & Restaurant --- //
const seedData = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@food.com' });
    if(!adminExists){
      const hashed = await bcrypt.hash('admin123', 8);
      await User.create({ name:'Admin', email:'admin@food.com', password:hashed, isAdmin:true });
      console.log('Admin user created: admin@food.com / admin123');
    }

    const restExists = await Restaurant.findOne({ name:'Tasty Bites' });
    if(!restExists){
      await Restaurant.create({
        name:'Tasty Bites',
        menu:[
          { name:'Burger', price:5 },
          { name:'Pizza', price:8 },
          { name:'Pasta', price:7 }
        ]
      });
      console.log('Restaurant Tasty Bites created with menu');
    }
  } catch(e){ console.log(e); }
};
seedData();

// ✅ ADD THIS BLOCK — right before app.listen()
if (process.env.NODE_ENV === 'production') {
  const buildPath = path.join(__dirname, '..', 'frontend', 'build');
  app.use(express.static(buildPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
  });
}

// ✅ Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log('Server running on '+PORT));
