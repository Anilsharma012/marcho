import React, { useState, useMemo } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { allProducts, formatPrice } from "../data/localProducts";
import { Button } from "./ui/button";
import { toast } from "sonner";

export default function FashionProductsListing() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (productId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId);
      toast.success("Removed from favorites");
    } else {
      newFavorites.add(productId);
      toast.success("Added to favorites");
    }
    setFavorites(newFavorites);
  };

  const handleAddToCart = (productId: string) => {
    const product = allProducts.find((p) => p.id === productId);
    if (product) {
      toast.success(`${product.title} added to cart`);
    }
  };

  const getTimeAgo = (date: string) => {
    const now = new Date();
    const then = new Date(date);
    const diff = now.getTime() - then.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return "today";
    if (days === 1) return "yesterday";
    return `${days}d ago`;
  };

  const products = useMemo(
    () => allProducts.sort(() => 0.5 - Math.random()).slice(0, 12),
    [],
  );

  return (
    <section className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Trending Fashion Collections
          </h2>
          <p className="text-gray-600">Discover our latest fashion items</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
          {products.map((product) => {
            const isFav = favorites.has(product.id);
            return (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden group"
              >
                {/* Image */}
                <div className="relative overflow-hidden bg-gray-100 aspect-square">
                  <img
                    src={product.images[0] || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg";
                    }}
                  />

                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-pink-50 transition"
                  >
                    <Heart
                      size={18}
                      className={
                        isFav ? "fill-pink-500 text-pink-500" : "text-gray-400"
                      }
                    />
                  </button>

                  {/* Rating Badge */}
                  {product.rating && (
                    <div className="absolute top-3 left-3 bg-white/90 rounded-lg px-2 py-1 flex items-center gap-1">
                      <Star
                        size={14}
                        className="fill-yellow-400 text-yellow-400"
                      />
                      <span className="text-xs font-semibold text-gray-900">
                        {product.rating}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-3">
                  {/* Title */}
                  <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-1">
                    {product.title}
                  </h3>

                  {/* Category */}
                  <p className="text-xs text-gray-500 mb-2">
                    {product.category} • {product.subcategory}
                  </p>

                  {/* Price */}
                  <div className="mb-2">
                    <p className="text-lg font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  {/* Rating & Reviews */}
                  {product.reviews > 0 && (
                    <div className="text-xs text-gray-500 mb-3">
                      {product.reviews} reviews
                    </div>
                  )}

                  {/* Sizes */}
                  {product.sizes && product.sizes.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs text-gray-600 mb-1">Sizes:</p>
                      <div className="flex flex-wrap gap-1">
                        {product.sizes.slice(0, 2).map((size) => (
                          <span
                            key={size}
                            className="px-2 py-0.5 text-xs border border-gray-300 rounded"
                          >
                            {size}
                          </span>
                        ))}
                        {product.sizes.length > 2 && (
                          <span className="px-2 py-0.5 text-xs border border-gray-300 rounded">
                            +{product.sizes.length - 2}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Add to Cart Button */}
                  <Button
                    onClick={() => handleAddToCart(product.id)}
                    className="w-full bg-pink-500 hover:bg-pink-600 text-white text-sm py-2"
                  >
                    <ShoppingCart size={14} className="mr-1" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
