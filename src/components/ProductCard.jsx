// Hooks
import { useState } from "react";

// Icons
import { Heart, ShoppingBag, Star } from "lucide-react";

const ProductCard = ({ id, img, name, price, rating }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  return (
    <div className="flex flex-col h-full group">
      <div className="relative flex-1 overflow-hidden p-6">
        <img
          src={img}
          alt={name}
          width={300}
          height={300}
          className="w-full h-auto object-cover transition-transform group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />

        <div className="absolute top-4 right-4 grid gap-3">
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            aria-label="add to favorites"
            className="bg-white/90 p-2 rounded-full shadow-sm hover:bg-gray-200"
          >
            <Heart
              stroke="#555"
              fill={isFavorite ? "#f9bf29" : "transparent"}
              className="transition-colors"
            />
          </button>
          <button
            aria-label="add to cart"
            className="bg-white p-2 rounded-full shadow-sm hover:bg-gray-200"
          >
            <ShoppingBag stroke="#555" className="transition-colors" />
          </button>
        </div>
      </div>
      <div className="border-t border-gray-300/50 p-4">
        <h3 className="mb-1 text-lg font-medium">{name}</h3>
        <div className="flex items-center gap-1 mb-2">
          <Star
            fill="#f9bf29"
            stroke="#f9bf29"
            className="transition-colors"
            size={16}
          />
          <span className="text-sm text-gray-600">
            {rating.toFixed(1)} <span className="sr-only">rating</span>
          </span>
        </div>
        <p className="text-primaryClr font-semibold">${price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductCard;
