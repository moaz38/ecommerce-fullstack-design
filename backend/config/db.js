const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // .env file se MONGO_URI uthayega
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    // Agar error aaye to process band kar do
    process.exit(1);
  }
};

module.exports = connectDB;