
import React, { useState, useRef, useEffect } from 'react';
import { Search, Flame, Leaf, Info } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS } from '../constants';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const categoryRefs = useRef<{ [key: string]: HTMLElement | null }>({});
  const categoryBarRef = useRef<HTMLDivElement | null>(null);
  const categoryButtonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const filteredItems = MENU_ITEMS.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scrollToCategory = (id: string) => {
    const element = categoryRefs.current[id];
    if (element) {
      // Offset calculation for sticky header (80px) + category bar (64px) = 144px
      const offset = 150; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      // Delay active state to ensure it doesn't flicker while scrolling
      setTimeout(() => setActiveCategory(id), 100);
    }
  };

  useEffect(() => {
    const options = {
      rootMargin: '-160px 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveCategory(entry.target.id);
        }
      });
    }, options);

    (Object.values(categoryRefs.current) as Array<HTMLElement | null>).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  // Keep the active category pill visible within the horizontal (sticky) category bar
  useEffect(() => {
    const bar = categoryBarRef.current;
    const btn = categoryButtonRefs.current[activeCategory];
    if (!bar || !btn) return;

    // If it's already fully visible, do nothing.
    const barRect = bar.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const fullyVisible = btnRect.left >= barRect.left && btnRect.right <= barRect.right;
    if (fullyVisible) return;

    // Scroll it into view (centered) for a nicer UX.
    // (Safari/older browsers may ignore "inline", but still scroll correctly.)
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [activeCategory]);

  return (
    <div className="pt-20 bg-gray-50 min-h-screen pb-20">
      {/* Search & Header */}
      <div className="bg-white border-b border-gray-100 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold">Our <span className="text-itlu-orange">Menu</span></h1>
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Find your favorite dish..."
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-2xl border-none focus:ring-2 focus:ring-itlu-orange outline-none transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        {/* Sticky Category Bar */}
        <div className="border-t border-gray-50 bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              ref={categoryBarRef}
              className="flex items-center overflow-x-auto py-4 gap-4 no-scrollbar category-scroll"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  ref={(el) => {
                    categoryButtonRefs.current[cat.id] = el;
                  }}
                  onClick={() => scrollToCategory(cat.id)}
                  className={`px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all border-2 ${
                    activeCategory === cat.id 
                      ? 'bg-itlu-gradient text-white border-transparent shadow-lg' 
                      : 'bg-white text-gray-400 border-gray-100 hover:border-itlu-orange hover:text-itlu-orange'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {searchQuery ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
            {filteredItems.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <Info className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-xl font-light">We couldn't find any dishes matching that search.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-32">
            {CATEGORIES.map((category) => {
              const categoryItems = MENU_ITEMS.filter(item => item.category === category.id);
              if (categoryItems.length === 0) return null;
              
              return (
                <section 
                  key={category.id} 
                  id={category.id}
                  ref={(el) => { categoryRefs.current[category.id] = el; }}
                  className="scroll-mt-40"
                >
                  <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">{category.name}</h2>
                    <div className="w-20 h-1 bg-itlu-green mx-auto mb-4"></div>
                    <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">{categoryItems.length} Authentic Dishes</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {categoryItems.map((item) => (
                      <MenuItemCard key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const MenuItemCard: React.FC<{ item: any }> = ({ item }) => (
  <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-50 flex flex-col h-full group">
    {/* Image Container */}
    <div className="relative h-64 w-full overflow-hidden">
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        onError={(e) => {
          // Prevent infinite loop if placeholder is missing for some reason
          e.currentTarget.onerror = null;
          e.currentTarget.src = '/food-placeholder.svg';
        }}
      />
      <div className="absolute top-4 right-4 flex gap-2">
        {item.isSpicy && (
          <div className="bg-red-500/90 backdrop-blur-md p-2 rounded-full shadow-lg">
            <Flame className="w-4 h-4 text-white" />
          </div>
        )}
        {item.category === 'jain-food' && (
          <div className="bg-itlu-green/90 backdrop-blur-md p-2 rounded-full shadow-lg">
            <Leaf className="w-4 h-4 text-white" />
          </div>
        )}
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
        <span className="text-white text-2xl font-bold">{item.price}</span>
      </div>
    </div>

    {/* Content */}
    <div className="p-8 flex flex-col flex-grow">
      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-itlu-orange transition-colors">
        {item.name}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed font-light line-clamp-3">
        {item.description}
      </p>
    </div>
  </div>
);

export default Menu;
