const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect('mongodb://localhost:27017/shopping-kids', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Schemas
const UserSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: { type: String, enum: ['parent', 'child'] },
  points: { type: Number, default: 0 }
});

const VideoSchema = new mongoose.Schema({
  title: String,
  url: String,
  approved: { type: Boolean, default: false }
});

const ItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String
});

const User = mongoose.model('User', UserSchema);
const Video = mongoose.model('Video', VideoSchema);
const Item = mongoose.model('Item', ItemSchema);

// Routes

// Register
app.post('/api/register', async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

// Login (simple, not secure—use JWT in production)
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username, password });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  res.json(user);
});

// Get items (shopping products)
app.get('/api/items', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// Add item (admin/parent only in real app)
app.post('/api/items', async (req, res) => {
  const item = await Item.create(req.body);
  res.json(item);
});

// Get educational videos (only approved)
app.get('/api/videos', async (req, res) => {
  const videos = await Video.find({ approved: true });
  res.json(videos);
});

// Add video (parent uploads, child requests approval)
app.post('/api/videos', async (req, res) => {
  const video = await Video.create(req.body);
  res.json(video);
});

// Approve video (parent only)
app.post('/api/videos/:id/approve', async (req, res) => {
  const video = await Video.findByIdAndUpdate(req.params.id, { approved: true }, { new: true });
  res.json(video);
});

// Gamification: Add points to user
app.post('/api/users/:id/add-points', async (req, res) => {
  const { points } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { $inc: { points } }, { new: true });
  res.json(user);
});

app.listen(4000, () => console.log('Backend running on http://localhost:4000/'));