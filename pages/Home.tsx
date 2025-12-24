
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[65vh] md:h-[75vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1920" 
            alt="ITLU Store Front" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <span className="inline-flex items-center px-4 py-1 rounded-full bg-itlu-green/30 text-white text-sm font-bold tracking-widest mb-6 border border-white/20 backdrop-blur-md">
            <Leaf className="w-4 h-4 mr-2" />
            PURE INDIAN VEGETARIAN
          </span>
          <h1 className="text-5xl md:text-8xl text-white mb-6 leading-tight">
            ITLU <span className="text-itlu-orange">USA</span>
          </h1>
          <p className="text-xl text-gray-100 mb-10 leading-relaxed font-light max-w-2xl mx-auto">
            Experience authentic flavors in a modern setting. The ultimate destination for Pure Vegetarian Indian Cuisine.
          </p>
          <Link 
            to="/menu" 
            className="inline-flex bg-itlu-gradient text-white px-10 py-4 rounded-full text-lg font-bold shadow-2xl hover:scale-105 transition-all items-center justify-center gap-2 group"
          >
            VIEW FULL MENU
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Popular Dishes Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Popular This Week</h2>
            <div className="w-24 h-1 bg-itlu-orange mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Featured Dish 1 */}
            <Link to="/menu" className="relative h-[400px] rounded-3xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=1000" 
                alt="Masala Dosa" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-all duration-500 flex items-center justify-center">
                <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-3xl font-bold text-white mb-2">Signature Dosa</h3>
                  <p className="text-white/80 font-bold tracking-widest">VIEW FULL MENU</p>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white group-hover:opacity-0 transition-opacity">
                <p className="text-sm font-bold tracking-widest bg-itlu-orange px-3 py-1 rounded-full inline-block mb-2">BEST SELLER</p>
                <h3 className="text-2xl font-bold">Classic Masala Dosa</h3>
              </div>
            </Link>

            {/* Featured Dish 2 */}
            <Link to="/menu" className="relative h-[400px] rounded-3xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1000" 
                alt="Thali" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-all duration-500 flex items-center justify-center">
                <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-3xl font-bold text-white mb-2">Royal Thalis</h3>
                  <p className="text-white/80 font-bold tracking-widest">VIEW FULL MENU</p>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white group-hover:opacity-0 transition-opacity">
                <p className="text-sm font-bold tracking-widest bg-itlu-green px-3 py-1 rounded-full inline-block mb-2">LUNCH SPECIAL</p>
                <h3 className="text-2xl font-bold">ITLU Executive Thali</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
