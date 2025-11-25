import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { heroSlides, mockProducts, categories } from '../mockData';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <div className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="w-full h-full bg-black bg-opacity-30 flex items-center justify-center">
                <div className="text-center text-white px-4 max-w-3xl">
                  <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
                    {slide.title}
                  </h2>
                  <p className="text-xl md:text-2xl mb-2 font-light tracking-wide">
                    {slide.subtitle}
                  </p>
                  <p className="text-lg mb-8 opacity-90">{slide.description}</p>
                  <button className="bg-white text-black px-8 py-3 font-bold tracking-wider hover:bg-gray-200 transition-all transform hover:scale-105">
                    {slide.cta}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white bg-opacity-70 hover:bg-opacity-100 rounded-full transition-all hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white bg-opacity-70 hover:bg-opacity-100 rounded-full transition-all hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-white w-8'
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-8 tracking-tight">SHOP BY CATEGORY</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative overflow-hidden cursor-pointer h-96"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition-all flex items-end justify-center pb-8">
                <h3 className="text-white text-2xl font-bold tracking-wider">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight">NEW ARRIVALS</h2>
          <a href="#" className="text-sm font-bold hover:underline">
            VIEW ALL
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Banner Section */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div
              className="h-96 bg-cover bg-center relative overflow-hidden group cursor-pointer"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1502904550040-7534597429ae?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHw0fHxhdGhsZXRpY3xlbnwwfHx8fDE3NjQwMzM3Nzl8MA&ixlib=rb-4.1.0&q=85)',
              }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-4xl font-bold mb-4">RUNNING GEAR</h3>
                  <button className="bg-white text-black px-6 py-3 font-bold hover:bg-gray-200 transition-colors">
                    SHOP NOW
                  </button>
                </div>
              </div>
            </div>
            <div
              className="h-96 bg-cover bg-center relative overflow-hidden group cursor-pointer"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxhdGhsZXRpY3xlbnwwfHx8fDE3NjQwMzM3Nzl8MA&ixlib=rb-4.1.0&q=85)',
              }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-4xl font-bold mb-4">TEAM SPORTS</h3>
                  <button className="bg-white text-black px-6 py-3 font-bold hover:bg-gray-200 transition-colors">
                    EXPLORE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sale Section */}
      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold mb-4 tracking-tight">UP TO 50% OFF</h2>
          <p className="text-xl mb-8 opacity-90">End of Season Sale - Limited Time Only</p>
          <button className="bg-white text-black px-8 py-3 font-bold tracking-wider hover:bg-gray-200 transition-all transform hover:scale-105">
            SHOP SALE
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;