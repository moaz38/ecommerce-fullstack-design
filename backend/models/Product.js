const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  images: [String],
  description: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  oldPrice: { type: Number },
  countInStock: { type: Number, required: true, default: 0 },
  rating: { type: Number, required: true, default: 0 },
  numReviews: { type: Number, required: true, default: 0 },
  supplier: {
    name: { type: String, default: "Guanjoi Trading LLC" },
    location: { type: String, default: "Germany, Berlin" },
    verified: { type: Boolean, default: true }
  },
  specs: {
    material: { type: String },
    design: { type: String },
    customization: { type: String }
  }
}, {
  timestamps: true,
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;