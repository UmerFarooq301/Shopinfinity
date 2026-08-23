const DEMO_PRODUCTS = [
  {
    id: 1,
    name: "White Cotton Shalwar Kameez",
    category: "Men’s Traditional Wear",
    price: 35,
    rating: 4.5,
    images: [
      "https://images.pexels.com/photos/7685111/pexels-photo-7685111.jpeg",
      "https://images.pexels.com/photos/7685113/pexels-photo-7685113.jpeg",
      "https://placehold.co/600x600?text=Shalwar+Kameez"
    ]
  },
  {
    id: 2,
    name: "Black Silk Sherwani",
    category: "Men’s Traditional Wear",
    price: 120,
    rating: 4.7,
    images: [
      "https://images.pexels.com/photos/7645989/pexels-photo-7645989.jpeg",
      "https://images.pexels.com/photos/7645992/pexels-photo-7645992.jpeg",
      "https://placehold.co/600x600?text=Sherwani"
    ]
  },
  {
    id: 3,
    name: "Blue Kurta Pajama",
    category: "Men’s Traditional Wear",
    price: 40,
    rating: 4.3,
    images: [
      "https://images.pexels.com/photos/7447117/pexels-photo-7447117.jpeg",
      "https://images.pexels.com/photos/7447110/pexels-photo-7447110.jpeg",
      "https://placehold.co/600x600?text=Kurta+Pajama"
    ]
  },
  {
    id: 4,
    name: "Green Embroidered Sherwani",
    category: "Men’s Traditional Wear",
    price: 150,
    rating: 4.8,
    images: [
      "https://images.pexels.com/photos/7645995/pexels-photo-7645995.jpeg",
      "https://images.pexels.com/photos/7645998/pexels-photo-7645998.jpeg",
      "https://placehold.co/600x600?text=Sherwani+Green"
    ]
  },
  {
    id: 5,
    name: "Beige Cotton Kurta",
    category: "Men’s Traditional Wear",
    price: 30,
    rating: 4.2,
    images: [
      "https://images.pexels.com/photos/7720525/pexels-photo-7720525.jpeg",
      "https://images.pexels.com/photos/7720530/pexels-photo-7720530.jpeg",
      "https://placehold.co/600x600?text=Beige+Kurta"
    ]
  },
  {
    id: 6,
    name: "Maroon Sherwani with Embroidery",
    category: "Men’s Traditional Wear",
    price: 130,
    rating: 4.6,
    images: [
      "https://images.pexels.com/photos/7646000/pexels-photo-7646000.jpeg",
      "https://images.pexels.com/photos/7646003/pexels-photo-7646003.jpeg",
      "https://placehold.co/600x600?text=Maroon+Sherwani"
    ]
  },
  {
    id: 7,
    name: "Grey Cotton Shalwar Kameez",
    category: "Men’s Traditional Wear",
    price: 38,
    rating: 4.4,
    images: [
      "https://images.pexels.com/photos/7685115/pexels-photo-7685115.jpeg",
      "https://images.pexels.com/photos/7685117/pexels-photo-7685117.jpeg",
      "https://placehold.co/600x600?text=Grey+Shalwar+Kameez"
    ]
  },
  {
    id: 8,
    name: "Cream Kurta Pajama",
    category: "Men’s Traditional Wear",
    price: 36,
    rating: 4.3,
    images: [
      "https://images.pexels.com/photos/7447120/pexels-photo-7447120.jpeg",
      "https://images.pexels.com/photos/7447123/pexels-photo-7447123.jpeg",
      "https://placehold.co/600x600?text=Cream+Kurta+Pajama"
    ]
  },
  {
    id: 9,
    name: "Navy Blue Sherwani",
    category: "Men’s Traditional Wear",
    price: 125,
    rating: 4.7,
    images: [
      "https://images.pexels.com/photos/7646006/pexels-photo-7646006.jpeg",
      "https://images.pexels.com/photos/7646009/pexels-photo-7646009.jpeg",
      "https://placehold.co/600x600?text=Navy+Sherwani"
    ]
  },
  {
    id: 10,
    name: "Off-White Kurta Pajama",
    category: "Men’s Traditional Wear",
    price: 33,
    rating: 4.3,
    images: [
      "https://images.pexels.com/photos/7447125/pexels-photo-7447125.jpeg",
      "https://images.pexels.com/photos/7447128/pexels-photo-7447128.jpeg",
      "https://placehold.co/600x600?text=Off-White+Kurta+Pajama"
    ]
  },

  // Casual and Western Wear (10)
  {
    id: 11,
    name: "Slim Fit Blue Jeans",
    category: "Casual & Western Wear",
    price: 45,
    rating: 4.5,
    images: [
      "https://images.pexels.com/photos/4041681/pexels-photo-4041681.jpeg",
      "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg",
      "https://placehold.co/600x600?text=Blue+Jeans"
    ]
  },
  {
    id: 12,
    name: "White Casual Shirt",
    category: "Casual & Western Wear",
    price: 30,
    rating: 4.3,
    images: [
      "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg",
      "https://images.pexels.com/photos/428345/pexels-photo-428345.jpeg",
      "https://placehold.co/600x600?text=White+Shirt"
    ]
  },
  {
    id: 13,
    name: "Black Graphic T-Shirt",
    category: "Casual & Western Wear",
    price: 22,
    rating: 4.4,
    images: [
      "https://images.pexels.com/photos/1002637/pexels-photo-1002637.jpeg",
      "https://images.pexels.com/photos/1030924/pexels-photo-1030924.jpeg",
      "https://placehold.co/600x600?text=Black+T-Shirt"
    ]
  },
  {
    id: 14,
    name: "Red Hoodie",
    category: "Casual & Western Wear",
    price: 50,
    rating: 4.6,
    images: [
      "https://images.pexels.com/photos/1001919/pexels-photo-1001919.jpeg",
      "https://images.pexels.com/photos/428341/pexels-photo-428341.jpeg",
      "https://placehold.co/600x600?text=Red+Hoodie"
    ]
  },
  {
    id: 15,
    name: "Green Polo Shirt",
    category: "Casual & Western Wear",
    price: 28,
    rating: 4.2,
    images: [
      "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg",
      "https://images.pexels.com/photos/428339/pexels-photo-428339.jpeg",
      "https://placehold.co/600x600?text=Green+Polo"
    ]
  },
  {
    id: 16,
    name: "Grey Sweatshirt",
    category: "Casual & Western Wear",
    price: 35,
    rating: 4.3,
    images: [
      "https://images.pexels.com/photos/428342/pexels-photo-428342.jpeg",
      "https://images.pexels.com/photos/428343/pexels-photo-428343.jpeg",
      "https://placehold.co/600x600?text=Grey+Sweatshirt"
    ]
  },
  {
    id: 17,
    name: "Denim Jacket",
    category: "Casual & Western Wear",
    price: 60,
    rating: 4.5,
    images: [
      "https://images.pexels.com/photos/428324/pexels-photo-428324.jpeg",
      "https://images.pexels.com/photos/428325/pexels-photo-428325.jpeg",
      "https://placehold.co/600x600?text=Denim+Jacket"
    ]
  },
  {
    id: 18,
    name: "Khaki Chinos",
    category: "Casual & Western Wear",
    price: 40,
    rating: 4.4,
    images: [
      "https://images.pexels.com/photos/428326/pexels-photo-428326.jpeg",
      "https://images.pexels.com/photos/428327/pexels-photo-428327.jpeg",
      "https://placehold.co/600x600?text=Khaki+Chinos"
    ]
  },
  {
    id: 19,
    name: "White Sneakers",
    category: "Casual & Western Wear",
    price: 55,
    rating: 4.6,
    images: [
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
      "https://images.pexels.com/photos/19090/pexels-photo.jpg",
      "https://placehold.co/600x600?text=White+Sneakers"
    ]
  },
  {
    id: 20,
    name: "Casual Blazer – Navy",
    category: "Casual & Western Wear",
    price: 85,
    rating: 4.5,
    images: [
      "https://images.pexels.com/photos/428330/pexels-photo-428330.jpeg",
      "https://images.pexels.com/photos/428331/pexels-photo-428331.jpeg",
      "https://placehold.co/600x600?text=Casual+Blazer"
    ]
  },

// Women’s Clothing
{
  id: 21,
  name: "Black Cocktail Dress",
  category: "Women’s Clothing",
  price: 90,
  rating: 4.7,
  images: [
    "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg",
    "https://images.pexels.com/photos/1578993/pexels-photo-1578993.jpeg",
    "https://placehold.co/800x800?text=Black+Cocktail+Dress"
  ],
},
{
  id: 22,
  name: "Red Evening Gown",
  category: "Women’s Clothing",
  price: 120,
  rating: 4.8,
  images: [
    "https://images.pexels.com/photos/556735/pexels-photo-556735.jpeg",
    "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
    "https://placehold.co/800x800?text=Red+Evening+Gown"
  ],
},
{
  id: 23,
  name: "Floral Summer Dress",
  category: "Women’s Clothing",
  price: 40,
  rating: 4.5,
  images: [
    "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg",
    "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg",
    "https://placehold.co/800x800?text=Floral+Summer+Dress"
  ],
},
{
  id: 24,
  name: "Denim Jacket Dress",
  category: "Women’s Clothing",
  price: 70,
  rating: 4.4,
  images: [
    "https://images.pexels.com/photos/4937225/pexels-photo-4937225.jpeg",
    "https://images.pexels.com/photos/4937226/pexels-photo-4937226.jpeg",
    "https://placehold.co/800x800?text=Denim+Jacket+Dress"
  ],
},
{
  id: 25,
  name: "Casual Tunic Top",
  category: "Women’s Clothing",
  price: 30,
  rating: 4.3,
  images: [
    "https://images.pexels.com/photos/6311393/pexels-photo-6311393.jpeg",
    "https://images.pexels.com/photos/6311400/pexels-photo-6311400.jpeg",
    "https://placehold.co/800x800?text=Casual+Tunic+Top"
  ],
},
{
  id: 26,
  name: "White Linen Shirt Dress",
  category: "Women’s Clothing",
  price: 50,
  rating: 4.6,
  images: [
    "https://images.pexels.com/photos/6311385/pexels-photo-6311385.jpeg",
    "https://images.pexels.com/photos/6311374/pexels-photo-6311374.jpeg",
    "https://placehold.co/800x800?text=White+Linen+Shirt+Dress"
  ],
},
{
  id: 27,
  name: "Maxi Boho Dress",
  category: "Women’s Clothing",
  price: 60,
  rating: 4.5,
  images: [
    "https://images.pexels.com/photos/1979651/pexels-photo-1979651.jpeg",
    "https://images.pexels.com/photos/4283402/pexels-photo-4283402.jpeg",
    "https://placehold.co/800x800?text=Maxi+Boho+Dress"
  ],
},
{
  id: 28,
  name: "Black Leggings & Top Set",
  category: "Women’s Clothing",
  price: 35,
  rating: 4.2,
  images: [
    "https://images.pexels.com/photos/6311396/pexels-photo-6311396.jpeg",
    "https://images.pexels.com/photos/6311397/pexels-photo-6311397.jpeg",
    "https://placehold.co/800x800?text=Leggings+Top+Set"
  ],
},
{
  id: 29,
  name: "Floral Midi Skirt",
  category: "Women’s Clothing",
  price: 45,
  rating: 4.4,
  images: [
    "https://images.pexels.com/photos/6311388/pexels-photo-6311388.jpeg",
    "https://images.pexels.com/photos/6311389/pexels-photo-6311389.jpeg",
    "https://placehold.co/800x800?text=Floral+Midi+Skirt"
  ],
},
{
  id: 30,
  name: "Evening Gown – Navy Blue",
  category: "Women’s Clothing",
  price: 110,
  rating: 4.8,
  images: [
    "https://images.pexels.com/photos/6311381/pexels-photo-6311381.jpeg",
    "https://images.pexels.com/photos/6311378/pexels-photo-6311378.jpeg",
    "https://placehold.co/800x800?text=Navy+Evening+Gown"
  ],
},

// FootWear
// Footwear
{
  id: 31,
  name: "White Sneakers",
  category: "Footwear",
  price: 65,
  rating: 4.7,
  images: [
    "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
    "https://placehold.co/800x800?text=White+Sneakers"
  ],
},
{
  id: 32,
  name: "Black Leather Formal Shoes",
  category: "Footwear",
  price: 85,
  rating: 4.8,
  images: [
    "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
    "https://images.pexels.com/photos/19090/pexels-photo.jpg",
    "https://placehold.co/800x800?text=Leather+Formal+Shoes"
  ],
},
{
  id: 33,
  name: "Brown Loafers",
  category: "Footwear",
  price: 70,
  rating: 4.5,
  images: [
    "https://images.pexels.com/photos/19090/pexels-photo.jpg",
    "https://images.pexels.com/photos/1080210/pexels-photo-1080210.jpeg",
    "https://placehold.co/800x800?text=Brown+Loafers"
  ],
},
{
  id: 34,
  name: "High Heel Sandals",
  category: "Footwear",
  price: 55,
  rating: 4.6,
  images: [
    "https://images.pexels.com/photos/267320/pexels-photo-267320.jpeg",
    "https://images.pexels.com/photos/1894666/pexels-photo-1894666.jpeg",
    "https://placehold.co/800x800?text=High+Heel+Sandals"
  ],
},
{
  id: 35,
  name: "Running Sports Shoes",
  category: "Footwear",
  price: 75,
  rating: 4.7,
  images: [
    "https://images.pexels.com/photos/19090/pexels-photo.jpg",
    "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    "https://placehold.co/800x800?text=Running+Shoes"
  ],
},
{
  id: 36,
  name: "Casual Flip Flops",
  category: "Footwear",
  price: 20,
  rating: 4.2,
  images: [
    "https://images.pexels.com/photos/1001435/pexels-photo-1001435.jpeg",
    "https://images.pexels.com/photos/709825/pexels-photo-709825.jpeg",
    "https://placehold.co/800x800?text=Flip+Flops"
  ],
},
{
  id: 37,
  name: "Ankle Boots",
  category: "Footwear",
  price: 95,
  rating: 4.8,
  images: [
    "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    "https://images.pexels.com/photos/1478442/pexels-photo-1478442.jpeg",
    "https://placehold.co/800x800?text=Ankle+Boots"
  ],
},
{
  id: 38,
  name: "Formal Oxford Shoes",
  category: "Footwear",
  price: 100,
  rating: 4.9,
  images: [
    "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
    "https://images.pexels.com/photos/1080210/pexels-photo-1080210.jpeg",
    "https://placehold.co/800x800?text=Oxford+Shoes"
  ],
},
{
  id: 39,
  name: "Casual Canvas Shoes",
  category: "Footwear",
  price: 45,
  rating: 4.3,
  images: [
    "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg",
    "https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg",
    "https://placehold.co/800x800?text=Canvas+Shoes"
  ],
},
{
  id: 40,
  name: "Leather Sandals",
  category: "Footwear",
  price: 60,
  rating: 4.4,
  images: [
    "https://images.pexels.com/photos/19090/pexels-photo.jpg",
    "https://images.pexels.com/photos/267320/pexels-photo-267320.jpeg",
    "https://placehold.co/800x800?text=Leather+Sandals"
  ],
},

// Watches and Accessories
// Watches & Accessories
{
  id: 41,
  name: "Classic Leather Strap Watch",
  category: "Watches & Accessories",
  price: 120,
  rating: 4.8,
  images: [
    "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg",
    "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg",
    "https://placehold.co/800x800?text=Leather+Strap+Watch"
  ],
},
{
  id: 42,
  name: "Gold Luxury Watch",
  category: "Watches & Accessories",
  price: 250,
  rating: 4.9,
  images: [
    "https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg",
    "https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg",
    "https://placehold.co/800x800?text=Gold+Luxury+Watch"
  ],
},
{
  id: 43,
  name: "Smart Fitness Band",
  category: "Watches & Accessories",
  price: 75,
  rating: 4.6,
  images: [
    "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg",
    "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg",
    "https://placehold.co/800x800?text=Smart+Fitness+Band"
  ],
},
{
  id: 44,
  name: "Silver Chain Bracelet",
  category: "Watches & Accessories",
  price: 45,
  rating: 4.4,
  images: [
    "https://images.pexels.com/photos/157382/pexels-photo-157382.jpeg",
    "https://images.pexels.com/photos/157382/pexels-photo-157382.jpeg",
    "https://placehold.co/800x800?text=Silver+Bracelet"
  ],
},
{
  id: 45,
  name: "Diamond Stud Earrings",
  category: "Watches & Accessories",
  price: 180,
  rating: 4.9,
  images: [
    "https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg",
    "https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg",
    "https://placehold.co/800x800?text=Diamond+Earrings"
  ],
},
{
  id: 46,
  name: "Casual Sunglasses",
  category: "Watches & Accessories",
  price: 55,
  rating: 4.5,
  images: [
    "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg",
    "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg",
    "https://placehold.co/800x800?text=Sunglasses"
  ],
},
{
  id: 47,
  name: "Luxury Pearl Necklace",
  category: "Watches & Accessories",
  price: 220,
  rating: 4.8,
  images: [
    "https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg",
    "https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg",
    "https://placehold.co/800x800?text=Pearl+Necklace"
  ],
},
{
  id: 48,
  name: "Digital Sports Watch",
  category: "Watches & Accessories",
  price: 95,
  rating: 4.6,
  images: [
    "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg",
    "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg",
    "https://placehold.co/800x800?text=Sports+Watch"
  ],
},
{
  id: 49,
  name: "Handmade Beaded Bracelet",
  category: "Watches & Accessories",
  price: 35,
  rating: 4.3,
  images: [
    "https://images.pexels.com/photos/1192136/pexels-photo-1192136.jpeg",
    "https://images.pexels.com/photos/1192136/pexels-photo-1192136.jpeg",
    "https://placehold.co/800x800?text=Beaded+Bracelet"
  ],
},
{
  id: 50,
  name: "Rose Gold Ladies Watch",
  category: "Watches & Accessories",
  price: 140,
  rating: 4.7,
  images: [
    "https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg",
    "https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg",
    "https://placehold.co/800x800?text=Rose+Gold+Watch"
  ],
},

// Electronics and Gadgets
{
    id: 51,
    name: "Portable Bluetooth Speaker",
    category: "Electronics & Gadgets",
    price: 90,
    rating: 4.4,
    images: [
      "https://images.pexels.com/photos/3394659/pexels-photo-3394659.jpeg",  // speaker
      "https://images.pexels.com/photos/374052/pexels-photo-374052.jpeg"
    ]
  },
  {
    id: 52,
    name: "Smart Home Assistant",
    category: "Electronics & Gadgets",
    price: 120,
    rating: 4.5,
    images: [
      "https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg",
      "https://images.pexels.com/photos/374073/pexels-photo-374073.jpeg"
    ]
  },
  {
    id: 53,
    name: "Wireless Earbuds",
    category: "Electronics & Gadgets",
    price: 130,
    rating: 4.6,
    images: [
      "https://images.pexels.com/photos/3394722/pexels-photo-3394722.jpeg",
      "https://images.pexels.com/photos/374071/pexels-photo-374071.jpeg"
    ]
  },
  {
    id: 54,
    name: "4K Action Camera",
    category: "Electronics & Gadgets",
    price: 300,
    rating: 4.7,
    images: [
      "https://images.pexels.com/photos/1118446/pexels-photo-1118446.jpeg",
      "https://images.pexels.com/photos/798916/pexels-photo-798916.jpeg"
    ]
  },
  {
    id: 55,
    name: "Gaming Console",
    category: "Electronics & Gadgets",
    price: 450,
    rating: 4.8,
    images: [
      "https://images.pexels.com/photos/845572/pexels-photo-845572.jpeg",
      "https://images.pexels.com/photos/4429110/pexels-photo-4429110.jpeg"
    ]
  },
  {
    id: 56,
    name: "Noise Cancelling Headphones",
    category: "Electronics & Gadgets",
    price: 200,
    rating: 4.7,
    images: [
      "https://images.pexels.com/photos/3394662/pexels-photo-3394662.jpeg",
      "https://images.pexels.com/photos/374070/pexels-photo-374070.jpeg"
    ]
  },
  {
    id: 57,
    name: "Tablet Pro 11",
    category: "Electronics & Gadgets",
    price: 600,
    rating: 4.7,
    images: [
      "https://images.pexels.com/photos/5082577/pexels-photo-5082577.jpeg",
      "https://images.pexels.com/photos/3524658/pexels-photo-3524658.jpeg"
    ]
  },
  {
    id: 58,
    name: "Portable Projector",
    category: "Electronics & Gadgets",
    price: 350,
    rating: 4.5,
    images: [
      "https://images.pexels.com/photos/709811/pexels-photo-709811.jpeg",
      "https://images.pexels.com/photos/37818/pexels-photo-37818.jpeg"
    ]
  },
  {
    id: 59,
    name: "VR Headset",
    category: "Electronics & Gadgets",
    price: 280,
    rating: 4.6,
    images: [
      "https://images.pexels.com/photos/365818/pexels-photo-365818.jpeg",
      "https://images.pexels.com/photos/258859/pexels-photo-258859.jpeg"
    ]
  },
  {
    id: 60,
    name: "Smartphone G12",
    category: "Electronics & Gadgets",
    price: 750,
    rating: 4.8,
    images: [
      "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg",
      "https://images.pexels.com/photos/607813/pexels-photo-607813.jpeg"
    ]
  },
];


export default DEMO_PRODUCTS;
