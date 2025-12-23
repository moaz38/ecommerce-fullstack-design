const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const products = require('./data/products');

dotenv.config();

// Password: moaz123# (Encoded as moaz123%23)
const MONGO_URI = "mongodb+srv://muhammadmoaz087_db_user:moaz123%23@cluster0.m037hgd.mongodb.net/ecommerce_internship?retryWrites=true&w=majority";

const importData = async () => {
  try {
    console.log("Connecting to Cloud Database...");
    
    // Connect to MongoDB Atlas
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB Connected!");

    // 1. Purana Data Saaf karo
    console.log("Deleting old data...");
    await Product.deleteMany();

    // 2. Naya Data Dalo
    console.log("Importing new data...");
    await Product.insertMany(products);

    console.log('✅ Data Imported Successfully! 🌱');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();