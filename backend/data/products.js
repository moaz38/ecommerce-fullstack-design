const products = [
  {
    name: "Canon Camera EOS 2000, Black 10x zoom",
    image: "/Image/tech/6.png", 
    description: "High quality camera for professional photography.",
    brand: "Canon",
    category: "Tech",
    price: 998.00,
    countInStock: 10,
    rating: 4.5,
    numReviews: 12,
    supplier: { name: "Guanjoi Trading LLC", location: "Germany, Berlin", verified: true }
  },
  {
    name: "GoPro HERO6 4K Action Camera",
    image: "/Image/tech/8.png",
    description: "Action camera for sports and outdoor.",
    brand: "GoPro",
    category: "Tech",
    price: 99.50,
    countInStock: 15,
    rating: 5.0,
    numReviews: 154,
    supplier: { name: "Best factory LLC", location: "China, Shenzhen", verified: true }
  },
  {
    name: "Apple iPhone 12 Pro Max",
    image: "/Image/tech/image 86.png",
    description: "Latest iPhone with super retina display.",
    brand: "Apple",
    category: "Smartphones",
    price: 1120.00,
    countInStock: 5,
    rating: 4.8,
    numReviews: 50,
    supplier: { name: "Apple Store", location: "USA", verified: true }
  },
  {
    name: "Blue Denim Jeans",
    image: "/Image/cloth/image 26.png",
    description: "Comfortable jeans for daily wear.",
    brand: "Levi's",
    category: "Clothes",
    price: 34.00,
    countInStock: 100,
    rating: 4.2,
    numReviews: 20
  },
  {
    name: "Modern Sofa",
    image: "/Image/interior/1.png",
    description: "Soft sofa for living room.",
    brand: "IKEA",
    category: "Interior",
    price: 150.00,
    countInStock: 3,
    rating: 4.0,
    numReviews: 8
  }
];

module.exports = products;