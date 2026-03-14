export type ProductVariant = {
  size: string
  color: string
}

export type Product = {
  id: string
  name: string
  price: string
  description: string
  category: string
  images: string[]
  variants: ProductVariant[]
}

export const products: Product[] = [
  // Campus Essentials
  {
    id: 'campus-tee',
    name: 'Campus Graphic Tee',
    price: '৳3,360',
    description: 'Soft cotton tee with bold Tanora print.',
    category: 'Campus Essentials',
    images: [
      'https://via.placeholder.com/420x360/FF6B6B/FFFFFF?text=Campus+Tee+1',
      'https://via.placeholder.com/420x360/4ECDC4/FFFFFF?text=Campus+Tee+2',
      'https://via.placeholder.com/420x360/45B7D1/FFFFFF?text=Campus+Tee+3',
    ],
    variants: [
      { size: 'S', color: 'Black' },
      { size: 'M', color: 'Black' },
      { size: 'L', color: 'Black' },
      { size: 'XL', color: 'Navy' },
    ],
  },
  {
    id: 'campus-hoodie',
    name: 'Campus Hoodie',
    price: '৳4,800',
    description: 'Comfortable hoodie perfect for study sessions.',
    category: 'Campus Essentials',
    images: [
      'https://via.placeholder.com/420x360/96CEB4/FFFFFF?text=Campus+Hoodie+1',
      'https://via.placeholder.com/420x360/FECA57/000000?text=Campus+Hoodie+2',
    ],
    variants: [
      { size: 'M', color: 'Grey' },
      { size: 'L', color: 'Grey' },
      { size: 'XL', color: 'Black' },
    ],
  },

  // Formal Wear for Men
  {
    id: 'formal-shirt-men',
    name: 'Men\'s Formal Shirt',
    price: '৳3,600',
    description: 'Classic formal shirt for professional campus life.',
    category: 'Formal Wear for Men',
    images: [
      'https://via.placeholder.com/420x360/FFEAA7/000000?text=Formal+Shirt+1',
      'https://via.placeholder.com/420x360/DDA0DD/FFFFFF?text=Formal+Shirt+2',
      'https://via.placeholder.com/420x360/98D8C8/FFFFFF?text=Formal+Shirt+3',
    ],
    variants: [
      { size: 'M', color: 'White' },
      { size: 'L', color: 'White' },
      { size: 'XL', color: 'Light Blue' },
      { size: 'XXL', color: 'Navy' },
    ],
  },
  {
    id: 'formal-pants-men',
    name: 'Men\'s Formal Pants',
    price: '৳4,200',
    description: 'Tailored formal pants for presentations and interviews.',
    category: 'Formal Wear for Men',
    images: [
      'https://via.placeholder.com/420x360/B8E6B8/000000?text=Formal+Pants+1',
      'https://via.placeholder.com/420x360/FFB6C1/FFFFFF?text=Formal+Pants+2',
    ],
    variants: [
      { size: '30', color: 'Black' },
      { size: '32', color: 'Black' },
      { size: '34', color: 'Navy' },
      { size: '36', color: 'Grey' },
    ],
  },

  // Formal Wear for Women
  {
    id: 'formal-sharee-women',
    name: 'Women\'s Formal Sharee',
    price: '৳5,400',
    description: 'Elegant sharee for formal occasions and presentations.',
    category: 'Formal Wear for Women',
    images: [
      'https://via.placeholder.com/420x360/E8A0BF/FFFFFF?text=Formal+Sharee+1',
      'https://via.placeholder.com/420x360/F7DC6F/000000?text=Formal+Sharee+2',
      'https://via.placeholder.com/420x360/BB8FCE/FFFFFF?text=Formal+Sharee+3',
    ],
    variants: [
      { size: 'Free Size', color: 'Red' },
      { size: 'Free Size', color: 'Blue' },
      { size: 'Free Size', color: 'Green' },
    ],
  },
  {
    id: 'formal-dress-women',
    name: 'Women\'s Formal Dress',
    price: '৳4,800',
    description: 'Professional dress perfect for campus events.',
    category: 'Formal Wear for Women',
    images: [
      'https://via.placeholder.com/420x360/F8C471/000000?text=Formal+Dress+1',
      'https://via.placeholder.com/420x360/85C1E9/FFFFFF?text=Formal+Dress+2',
    ],
    variants: [
      { size: 'S', color: 'Black' },
      { size: 'M', color: 'Black' },
      { size: 'L', color: 'Navy' },
    ],
  },

  // Campus Casuals for Men
  {
    id: 'casual-tee-men',
    name: 'Men\'s Casual Tee',
    price: '৳2,400',
    description: 'Comfortable casual tee for everyday campus wear.',
    category: 'Campus Casuals for Men',
    images: [
      'https://via.placeholder.com/420x360/FF7675/FFFFFF?text=Casual+Tee+1',
      'https://via.placeholder.com/420x360/74B9FF/FFFFFF?text=Casual+Tee+2',
    ],
    variants: [
      { size: 'M', color: 'White' },
      { size: 'L', color: 'White' },
      { size: 'XL', color: 'Grey' },
    ],
  },
  {
    id: 'casual-pants-men',
    name: 'Men\'s Casual Pants',
    price: '৳3,600',
    description: 'Relaxed fit pants for casual campus days.',
    category: 'Campus Casuals for Men',
    images: [
      'https://via.placeholder.com/420x360/A29BFE/FFFFFF?text=Casual+Pants+1',
      'https://via.placeholder.com/420x360/FD79A8/FFFFFF?text=Casual+Pants+2',
    ],
    variants: [
      { size: '30', color: 'Blue' },
      { size: '32', color: 'Blue' },
      { size: '34', color: 'Black' },
    ],
  },

  // Campus Casuals for Women
  {
    id: 'casual-top-women',
    name: 'Women\'s Casual Top',
    price: '৳2,400',
    description: 'Stylish casual top for campus comfort.',
    category: 'Campus Casuals for Women',
    images: [
      'https://via.placeholder.com/420x360/E17055/FFFFFF?text=Casual+Top+1',
      'https://via.placeholder.com/420x360/00B894/FFFFFF?text=Casual+Top+2',
    ],
    variants: [
      { size: 'S', color: 'Pink' },
      { size: 'M', color: 'Pink' },
      { size: 'L', color: 'Blue' },
    ],
  },
  {
    id: 'casual-skirt-women',
    name: 'Women\'s Casual Skirt',
    price: '৳3,000',
    description: 'Comfortable casual skirt for campus wear.',
    category: 'Campus Casuals for Women',
    images: [
      'https://via.placeholder.com/420x360/FDCB6E/000000?text=Casual+Skirt+1',
      'https://via.placeholder.com/420x360/E84393/FFFFFF?text=Casual+Skirt+2',
    ],
    variants: [
      { size: 'S', color: 'Floral' },
      { size: 'M', color: 'Floral' },
      { size: 'L', color: 'Solid Blue' },
    ],
  },

  // Underwears for Men
  {
    id: 'boxer-briefs-men',
    name: 'Men\'s Boxer Briefs (Pack of 3)',
    price: '৳1,800',
    description: 'Comfortable underwear for all-day comfort.',
    category: 'Underwears for Men',
    images: [
      'https://via.placeholder.com/420x360/6C5CE7/FFFFFF?text=Boxer+Briefs+1',
      'https://via.placeholder.com/420x360/A39FBB/FFFFFF?text=Boxer+Briefs+2',
    ],
    variants: [
      { size: 'M', color: 'Black' },
      { size: 'L', color: 'Black' },
      { size: 'XL', color: 'Navy' },
    ],
  },
  {
    id: 'vest-men',
    name: 'Men\'s Cotton Vest',
    price: '৳1,200',
    description: 'Breathable cotton vest for everyday wear.',
    category: 'Underwears for Men',
    images: [
      'https://via.placeholder.com/420x360/00CEC9/FFFFFF?text=Cotton+Vest+1',
      'https://via.placeholder.com/420x360/FAB1A0/000000?text=Cotton+Vest+2',
    ],
    variants: [
      { size: 'M', color: 'White' },
      { size: 'L', color: 'White' },
      { size: 'XL', color: 'Grey' },
    ],
  },

  // Underwears for Women
  {
    id: 'bra-women',
    name: 'Women\'s Cotton Bra',
    price: '৳1,500',
    description: 'Comfortable and supportive cotton bra.',
    category: 'Underwears for Women',
    images: [
      'https://via.placeholder.com/420x360/E84393/FFFFFF?text=Cotton+Bra+1',
      'https://via.placeholder.com/420x360/F7DC6F/000000?text=Cotton+Bra+2',
    ],
    variants: [
      { size: '34B', color: 'Black' },
      { size: '36B', color: 'Black' },
      { size: '38B', color: 'Nude' },
    ],
  },
  {
    id: 'panty-women',
    name: 'Women\'s Cotton Panty (Pack of 5)',
    price: '৳1,200',
    description: 'Soft and comfortable cotton panties.',
    category: 'Underwears for Women',
    images: [
      'https://via.placeholder.com/420x360/BB8FCE/FFFFFF?text=Cotton+Panty+1',
      'https://via.placeholder.com/420x360/98D8C8/000000?text=Cotton+Panty+2',
    ],
    variants: [
      { size: 'M', color: 'Assorted' },
      { size: 'L', color: 'Assorted' },
      { size: 'XL', color: 'Assorted' },
    ],
  },

  // Footwears for Men
  {
    id: 'sneakers-men',
    name: 'Men\'s Campus Sneakers',
    price: '৳6,000',
    description: 'Comfortable sneakers perfect for campus walks.',
    category: 'Footwears for Men',
    images: [
      'https://via.placeholder.com/420x360/2D3436/FFFFFF?text=Campus+Sneakers+1',
      'https://via.placeholder.com/420x360/636E72/FFFFFF?text=Campus+Sneakers+2',
    ],
    variants: [
      { size: '8', color: 'White' },
      { size: '9', color: 'White' },
      { size: '10', color: 'Black' },
    ],
  },
  {
    id: 'formal-shoes-men',
    name: 'Men\'s Formal Shoes',
    price: '৳7,200',
    description: 'Classic formal shoes for presentations.',
    category: 'Footwears for Men',
    images: [
      'https://via.placeholder.com/420x360/34495E/FFFFFF?text=Formal+Shoes+1',
      'https://via.placeholder.com/420x360/2C3E50/FFFFFF?text=Formal+Shoes+2',
    ],
    variants: [
      { size: '8', color: 'Black' },
      { size: '9', color: 'Black' },
      { size: '10', color: 'Brown' },
    ],
  },

  // Footwears for Women
  {
    id: 'sneakers-women',
    name: 'Women\'s Campus Sneakers',
    price: '৳5,400',
    description: 'Stylish and comfortable sneakers for women.',
    category: 'Footwears for Women',
    images: [
      'https://via.placeholder.com/420x360/EC4899/FFFFFF?text=Women+Sneakers+1',
      'https://via.placeholder.com/420x360/8B5CF6/FFFFFF?text=Women+Sneakers+2',
    ],
    variants: [
      { size: '6', color: 'Pink' },
      { size: '7', color: 'Pink' },
      { size: '8', color: 'White' },
    ],
  },
  {
    id: 'heels-women',
    name: 'Women\'s Formal Heels',
    price: '৳6,000',
    description: 'Elegant heels for formal campus occasions.',
    category: 'Footwears for Women',
    images: [
      'https://via.placeholder.com/420x360/DC2626/FFFFFF?text=Formal+Heels+1',
      'https://via.placeholder.com/420x360/7C3AED/FFFFFF?text=Formal+Heels+2',
    ],
    variants: [
      { size: '6', color: 'Black' },
      { size: '7', color: 'Black' },
      { size: '8', color: 'Nude' },
    ],
  },

  // Room Essentials
  {
    id: 'study-lamp',
    name: 'LED Study Lamp',
    price: '৳2,400',
    description: 'Adjustable LED lamp perfect for late-night study sessions.',
    category: 'Room Essentials for Campus Lover',
    images: [
      'https://via.placeholder.com/420x360/F59E0B/FFFFFF?text=Study+Lamp+1',
      'https://via.placeholder.com/420x360/EF4444/FFFFFF?text=Study+Lamp+2',
    ],
    variants: [
      { size: 'Standard', color: 'White' },
      { size: 'Standard', color: 'Black' },
    ],
  },
  {
    id: 'water-bottle',
    name: 'Insulated Water Bottle',
    price: '৳1,200',
    description: 'Keep your drinks hot or cold during long classes.',
    category: 'Room Essentials for Campus Lover',
    images: [
      'https://via.placeholder.com/420x360/10B981/FFFFFF?text=Water+Bottle+1',
      'https://via.placeholder.com/420x360/3B82F6/FFFFFF?text=Water+Bottle+2',
    ],
    variants: [
      { size: '500ml', color: 'Blue' },
      { size: '500ml', color: 'Green' },
      { size: '500ml', color: 'Pink' },
    ],
  },
  {
    id: 'notebook-set',
    name: 'Campus Notebook Set',
    price: '৳600',
    description: 'High-quality notebooks for notes and assignments.',
    category: 'Room Essentials for Campus Lover',
    images: [
      'https://via.placeholder.com/420x360/8B5CF6/FFFFFF?text=Notebook+Set+1',
      'https://via.placeholder.com/420x360/EC4899/FFFFFF?text=Notebook+Set+2',
    ],
    variants: [
      { size: 'A5', color: 'Assorted' },
    ],
  },

  // Formal Combos
  {
    id: 'student-formal-combo',
    name: 'Student Formal Combo',
    price: '৳8,400',
    description: 'Complete formal outfit for students: Shirt + Pants + Tie.',
    category: 'Formal Combo for Students',
    images: [
      'https://via.placeholder.com/420x360/1F2937/FFFFFF?text=Student+Combo+1',
      'https://via.placeholder.com/420x360/374151/FFFFFF?text=Student+Combo+2',
    ],
    variants: [
      { size: 'M', color: 'Complete Set' },
      { size: 'L', color: 'Complete Set' },
    ],
  },
  {
    id: 'teacher-formal-combo',
    name: 'Teacher Formal Combo',
    price: '৳12,000',
    description: 'Professional formal suit for teachers and professors.',
    category: 'Formal Combo for Teachers',
    images: [
      'https://via.placeholder.com/420x360/059669/FFFFFF?text=Teacher+Combo+1',
      'https://via.placeholder.com/420x360/0D9488/FFFFFF?text=Teacher+Combo+2',
    ],
    variants: [
      { size: 'M', color: 'Complete Suit' },
      { size: 'L', color: 'Complete Suit' },
      { size: 'XL', color: 'Complete Suit' },
    ],
  },
  {
    id: 'women-formal-combo',
    name: 'Women Formal Combo',
    price: '৳9,600',
    description: 'Elegant formal outfit for women: Sharee + Accessories.',
    category: 'Formal Combo for Women',
    images: [
      'https://via.placeholder.com/420x360/C2410C/FFFFFF?text=Women+Combo+1',
      'https://via.placeholder.com/420x360/B91C1C/FFFFFF?text=Women+Combo+2',
    ],
    variants: [
      { size: 'Free Size', color: 'Complete Set' },
    ],
  },

  // Street Casual (keeping some existing)
  {
    id: 'everyday-hoodie',
    name: 'Everyday Hoodie',
    price: '৳5,760',
    description: 'Cozy fleece hoodie made for study sessions.',
    category: 'Street Casual',
    images: [
      'https://via.placeholder.com/420x360/6B7280/FFFFFF?text=Everyday+Hoodie+1',
      'https://via.placeholder.com/420x360/4B5563/FFFFFF?text=Everyday+Hoodie+2',
    ],
    variants: [
      { size: 'M', color: 'Grey' },
      { size: 'L', color: 'Grey' },
      { size: 'XL', color: 'Charcoal' },
    ],
  },
  {
    id: 'street-jacket',
    name: 'Street Jacket',
    price: '৳7,920',
    description: 'Lightweight jacket with an urban edge.',
    category: 'Street Casual',
    images: [
      'https://via.placeholder.com/420x360/1F2937/FFFFFF?text=Street+Jacket+1',
      'https://via.placeholder.com/420x360/374151/FFFFFF?text=Street+Jacket+2',
    ],
    variants: [
      { size: 'M', color: 'Black' },
      { size: 'L', color: 'Black' },
      { size: 'XL', color: 'Olive' },
    ],
  },
]

