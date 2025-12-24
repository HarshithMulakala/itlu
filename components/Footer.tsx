
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Logo className="h-16 mb-6" />
            <p className="text-gray-500 max-w-sm leading-relaxed">
              Experience the soul of India through our pure vegetarian delights. 
              From the bustling streets of Mumbai to the serene coasts of the South, 
              we bring authentic flavors to your plate.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6 tracking-wide">VISIT US</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li>1890 W Germann Rd # 1,</li>
              <li>Chandler, AZ 85286</li>
              <li className="pt-2">Mon - Sun: 11:00 AM - 10:00 PM</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6 tracking-wide">CONTACT</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li>info@itluusa.com</li>
              <li>(555) 123-4567</li>
              <li>@itluusa</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© 2024 ITLU USA - Pure Indian Vegetarian. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-itlu-orange">Privacy Policy</a>
            <a href="#" className="hover:text-itlu-orange">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
