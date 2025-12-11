export interface FashionProduct {
  _id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: "Men" | "Women" | "Kids";
  images: string[];
  rating?: number;
  reviews?: number;
  sizes?: string[];
  colors?: string[];
}

export interface FashionCategory {
  id: string;
  name: "Men" | "Women" | "Kids";
  slug: string;
  emoji: string;
  description: string;
  image: string;
}

export const fashionCategories: FashionCategory[] = [
  {
    id: "men",
    name: "Men",
    slug: "men",
    emoji: "👨",
    description: "Premium men's fashion collection",
    image:
      "https://images.unsplash.com/photo-1617127365659-c0bbe3b994cb?w=500&h=300&fit=crop",
  },
  {
    id: "women",
    name: "Women",
    slug: "women",
    emoji: "👩",
    description: "Elegant women's fashion collection",
    image:
      "https://images.unsplash.com/photo-1595777707802-41f74ecdeaff?w=500&h=300&fit=crop",
  },
  {
    id: "kids",
    name: "Kids",
    slug: "kids",
    emoji: "👶",
    description: "Cute and comfortable kids' fashion",
    image:
      "https://images.unsplash.com/photo-1503836779353-7e2dcdb7d092?w=500&h=300&fit=crop",
  },
];

export const fashionProducts: FashionProduct[] = [
  {
    _id: "men-1",
    title: "Classic Blue Denim Jacket",
    description: "Premium quality denim jacket perfect for casual wear",
    price: 1999,
    originalPrice: 2499,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=500&fit=crop",
    ],
    rating: 4.5,
    reviews: 128,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Blue", "Black", "Gray"],
  },
  {
    _id: "men-2",
    title: "Formal White Shirt",
    description: "Crisp white formal shirt for office and occasions",
    price: 899,
    originalPrice: 1299,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1596356867444-92ee16e7e4b3?w=400&h=500&fit=crop",
    ],
    rating: 4.7,
    reviews: 245,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Blue", "Pink"],
  },
  {
    _id: "men-3",
    title: "Black Cotton T-Shirt",
    description: "Comfortable everyday cotton t-shirt",
    price: 499,
    originalPrice: 799,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
    ],
    rating: 4.3,
    reviews: 312,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White", "Gray", "Navy"],
  },
  {
    _id: "men-4",
    title: "Chinos Trousers",
    description: "Stylish chinos for casual and smart casual wear",
    price: 1299,
    originalPrice: 1699,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1473080169938-8721f8db63d1?w=400&h=500&fit=crop",
    ],
    rating: 4.4,
    reviews: 189,
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: ["Beige", "Navy", "Gray", "Olive"],
  },
  {
    _id: "women-1",
    title: "Elegant Evening Gown",
    description: "Beautiful evening dress for special occasions",
    price: 3499,
    originalPrice: 4999,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1566708107347-bfb340d41e11?w=400&h=500&fit=crop",
    ],
    rating: 4.8,
    reviews: 94,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Red", "Blue", "Gold"],
  },
  {
    _id: "women-2",
    title: "Casual Summer Dress",
    description: "Light and breathable summer dress",
    price: 1299,
    originalPrice: 1899,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1572804419446-a1b08b3d3c4b?w=400&h=500&fit=crop",
    ],
    rating: 4.6,
    reviews: 267,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Yellow", "Blue", "Pink", "White"],
  },
  {
    _id: "women-3",
    title: "Designer Saree",
    description: "Traditional saree with modern design",
    price: 2499,
    originalPrice: 3499,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1590701896066-f3b0a78d49ad?w=400&h=500&fit=crop",
    ],
    rating: 4.7,
    reviews: 156,
    sizes: ["One Size"],
    colors: ["Maroon", "Gold", "Blue", "Purple"],
  },
  {
    _id: "women-4",
    title: "Denim Jacket with Straps",
    description: "Trendy denim jacket for layering",
    price: 1699,
    originalPrice: 2299,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1577307842519-8e4d9b39e78f?w=400&h=500&fit=crop",
    ],
    rating: 4.5,
    reviews: 198,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Blue", "Black", "Gray"],
  },
  {
    _id: "kids-1",
    title: "Colorful Play T-Shirt",
    description: "Fun and colorful t-shirt for kids",
    price: 399,
    originalPrice: 699,
    category: "Kids",
    images: [
      "https://images.unsplash.com/photo-1609186297674-57f1e7e8fda6?w=400&h=500&fit=crop",
    ],
    rating: 4.6,
    reviews: 187,
    sizes: ["2Y", "3Y", "4Y", "5Y", "6Y", "8Y"],
    colors: ["Multicolor", "Red", "Blue"],
  },
  {
    _id: "kids-2",
    title: "School Uniform Set",
    description: "Complete school uniform set",
    price: 1199,
    originalPrice: 1699,
    category: "Kids",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc19f45e519?w=400&h=500&fit=crop",
    ],
    rating: 4.7,
    reviews: 242,
    sizes: ["5Y", "6Y", "8Y", "10Y", "12Y"],
    colors: ["Navy", "Gray"],
  },
  {
    _id: "kids-3",
    title: "Princess Dress",
    description: "Charming princess dress for special occasions",
    price: 1499,
    originalPrice: 2299,
    category: "Kids",
    images: [
      "https://images.unsplash.com/photo-1519007178183-faf9c935f10f?w=400&h=500&fit=crop",
    ],
    rating: 4.8,
    reviews: 156,
    sizes: ["2Y", "3Y", "4Y", "5Y", "6Y"],
    colors: ["Pink", "Purple", "Blue"],
  },
  {
    _id: "kids-4",
    title: "Comfortable Joggers",
    description: "Soft and cozy joggers for everyday wear",
    price: 799,
    originalPrice: 1199,
    category: "Kids",
    images: [
      "https://images.unsplash.com/photo-1519695366748-a2fbe932c490?w=400&h=500&fit=crop",
    ],
    rating: 4.5,
    reviews: 203,
    sizes: ["3Y", "4Y", "5Y", "6Y", "8Y", "10Y"],
    colors: ["Gray", "Black", "Navy", "Blue"],
  },
];

export const getProductsByCategory = (
  category: "Men" | "Women" | "Kids",
): FashionProduct[] => {
  return fashionProducts.filter((product) => product.category === category);
};

export const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString("en-IN")}`;
};
