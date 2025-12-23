const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// --- IMPORTS ---
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes'); // <--- YE MISSING THA (ADD KAREIN)

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// --- ROUTES ---
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes); // <--- YE BHI ADD KAREIN (Ab /register chalega)

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});