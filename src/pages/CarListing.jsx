import React, { useState } from "react";
import { motion } from "framer-motion";
import { Gauge, Zap, Calendar, Heart } from "lucide-react";

const cars = [
  {
    model: "Honda Civic",
    image: "/images/car1.png",
    description: "Sleek, efficient, and reliable — perfect for city driving.",
    price: "$25,000",
    year: "2024",
    power: "180 HP",
    speed: "0-60 in 7.5s",
  },
  {
    model: "Tesla Model S",
    image: "/images/car4.png",
    description: "Luxury electric sedan with cutting-edge technology.",
    price: "$89,000",
    year: "2024",
    power: "670 HP",
    speed: "0-60 in 3.1s",
  },
  {
    model: "BMW M3",
    image: "/images/car3.png",
    description: "Sporty performance combined with timeless design.",
    price: "$70,000",
    year: "2024",
    power: "503 HP",
    speed: "0-60 in 3.8s",
  },
  {
    model: "Porsche 911",
    image: "/images/car5.jpg",
    description: "Iconic sports car with legendary performance.",
    price: "$115,000",
    year: "2024",
    power: "443 HP",
    speed: "0-60 in 3.5s",
  },
];

export default function CarShowcase() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (index) => {
    setFavorites((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen pt-28 pb-16 px-6 md:px-12 bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-50">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-500 drop-shadow-sm">
          SkyDrive Collection
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Discover our premium selection of luxury vehicles designed to elevate your driving experience
        </p>
      </div>

      {/* Car Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {cars.map((car, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative bg-white/90 backdrop-blur-xl border border-sky-200 rounded-3xl shadow-xl hover:shadow-2xl hover:shadow-sky-300/50 transition-all duration-500 overflow-hidden"
          >
            {/* Favorite Button */}
            <button
              onClick={() => toggleFavorite(index)}
              className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
            >
              <Heart
                className={`w-6 h-6 transition-all ${
                  favorites.includes(index)
                    ? "fill-red-500 text-red-500"
                    : "text-gray-400"
                }`}
              />
            </button>

            {/* Car Image */}
            <div className="relative h-64 bg-gradient-to-br from-sky-100 to-cyan-100 overflow-hidden">
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full flex items-center justify-center"
              >
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>
              
              {/* Glowing effect */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-sky-400/20 to-transparent blur-xl"></div>
            </div>

            {/* Car Details */}
            <div className="p-6 space-y-4">
              {/* Title & Price */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    {car.model}
                  </h3>
                  <p className="text-gray-600 text-sm">{car.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-sky-600">{car.price}</p>
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-sky-100">
                <div className="flex flex-col items-center p-3 bg-sky-50 rounded-xl">
                  <Calendar className="w-5 h-5 text-sky-600 mb-1" />
                  <span className="text-xs text-gray-500">Year</span>
                  <span className="text-sm font-semibold text-gray-900">{car.year}</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-cyan-50 rounded-xl">
                  <Zap className="w-5 h-5 text-cyan-600 mb-1" />
                  <span className="text-xs text-gray-500">Power</span>
                  <span className="text-sm font-semibold text-gray-900">{car.power}</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-blue-50 rounded-xl">
                  <Gauge className="w-5 h-5 text-blue-600 mb-1" />
                  <span className="text-xs text-gray-500">Speed</span>
                  <span className="text-sm font-semibold text-gray-900">{car.speed}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button className="flex-1 bg-gradient-to-r from-sky-500 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:scale-105 hover:shadow-lg hover:shadow-sky-400/50 transition-all duration-300">
                  Reserve Now
                </button>
                <button className="px-6 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300">
                  Details
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
