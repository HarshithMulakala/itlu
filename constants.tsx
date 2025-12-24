
import { MenuCategory, MenuItem } from './types';

export const CATEGORIES: MenuCategory[] = [
  { id: 'starters', name: 'STARTERS' },
  { id: 'thalis', name: 'THALIS (LUNCH)' },
  { id: 'dosa', name: 'DOSA' },
  { id: 'street-bites', name: 'STREET BITES' },
  { id: 'veg-curries', name: 'VEG CURRIES' },
  { id: 'breads', name: 'BREADS' },
  { id: 'chaat', name: 'CHAAT' },
  { id: 'biryani-pulao', name: 'BIRYANI/PULAO' },
  { id: 'desserts', name: 'DESSERTS' },
  { id: 'mocktails', name: 'MOCKTAILS' },
  { id: 'paan', name: 'PAAN' },
  { id: 'indo-chinese', name: 'INDO CHINESE' },
  { id: 'tandoor', name: 'TANDOOR' },
  { id: 'beverages', name: 'BEVERAGES' },
  { id: 'jain-food', name: 'JAIN FOOD' },
];

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  { id: 's1', category: 'starters', name: 'Samosa(2 pcs)', description: 'Crispy Indian pastry filled with spiced potatoes peas', price: '$5.99', image: 'https://itlu-menu.s3.eu-north-1.amazonaws.com/menu-items/1764966103346-206863279.jpeg' },
  { id: 's2', category: 'starters', name: 'Veg Cutlet(3 pcs)', description: 'Crispy mixed vegetable cutlets', price: '$5.99', image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2023/06/cutlet-recipe-veg-cutlet.jpg' },
  { id: 's3', category: 'starters', name: 'Babycorn Manchurian', description: 'Indo-Chinese crispy babycorn in spicy sauce', price: '$12.99', isSpicy: true, image: 'https://tandoor.com.sg/wp-content/uploads/2025/06/indian-baby-corn-manchurian-recipe-1750146954.jpg' },
  { id: 's4', category: 'starters', name: 'Curry Leaf Gobi', description: 'Curry leaf infused crispy cauliflower', price: '$12.99', image: 'https://www.feastingathome.com/wp-content/uploads/2019/10/aloo-gobi-10.jpg' },
  { id: 's5', category: 'starters', name: 'Paneer Manchurian', description: 'Cottage cheese cubes tossed in Manchurian sauce', price: '$12.99', image: 'https://www.awesomecuisine.com/wp-content/uploads/2008/02/Paneer_Manchurian.jpg' },
  { id: 's6', category: 'starters', name: 'Curry Leaf Mushroom', description: 'Crispy mushrooms with curry leaf tempering', price: '$12.99', image: 'https://i.ytimg.com/vi/n9TvQ7-1bZE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA5BektlVYeUMv5403z41OVvSrgqw' },
  { id: 's7', category: 'starters', name: 'Welcome Soup', description: 'Chef\'s special welcome soup', price: '$6.99', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600' },

  // THALIS
  { id: 't1', category: 'thalis', name: 'The ITLU Executive Thali', description: 'Comprehensive meal with 2 curries, dal, rice, naan, raita, salad, and dessert.', price: '$16.99', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600' },
  { id: 't2', category: 'thalis', name: 'South Indian Thali', description: 'Authentic meal with sambar, rasam, 2 poriyals, rice, papad, curd, and sweet.', price: '$15.99', image: 'https://source.unsplash.com/featured/600x400/?south-indian-thali' },
  { id: 't3', category: 'thalis', name: 'North Indian Mini Thali', description: 'Dal, one subji, rice, roti, and dessert.', price: '$13.99', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=600' },

  // DOSA
  { id: 'd1', category: 'dosa', name: 'Classic Masala Dosa', description: 'Crispy rice crepe filled with tempered potato masala.', price: '$12.49', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600' },
  { id: 'd2', category: 'dosa', name: 'Mysore Masala Dosa', description: 'Dosa spread with spicy garlic chutney and potato filling.', price: '$13.49', isSpicy: true, image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&q=80&w=600' },
  { id: 'd3', category: 'dosa', name: 'Paneer Cheese Dosa', description: 'Rich dosa filled with grated paneer and melted cheese.', price: '$14.49', image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=600' },
  { id: 'd4', category: 'dosa', name: 'Paper Plain Dosa', description: 'Ultra-thin, large crispy dosa served with sambar and chutneys.', price: '$11.49', image: 'https://source.unsplash.com/featured/600x400/?paper-dosa' },
  { id: 'd5', category: 'dosa', name: 'Ghee Roast Dosa', description: 'Dosa roasted with premium clarified butter for extra crunch.', price: '$12.99', image: 'https://source.unsplash.com/featured/600x400/?ghee-roast-dosa' },

  // STREET BITES
  { id: 'sb1', category: 'street-bites', name: 'Vada Pav (2 pcs)', description: 'The Mumbai burger - spicy potato fritters in soft buns with chutneys.', price: '$8.99', isSpicy: true, image: 'https://source.unsplash.com/featured/600x400/?vada-pav' },
  { id: 'sb2', category: 'street-bites', name: 'Pav Bhaji', description: 'Spiced vegetable mash served with buttered soft bread rolls.', price: '$11.99', image: 'https://source.unsplash.com/featured/600x400/?pav-bhaji' },
  { id: 'sb3', category: 'street-bites', name: 'Samosa (2 pcs)', description: 'Hand-crafted pastry shells filled with spiced potatoes and peas.', price: '$6.99', image: 'https://source.unsplash.com/featured/600x400/?samosa' },

  // VEG CURRIES
  { id: 'vc1', category: 'veg-curries', name: 'Paneer Butter Masala', description: 'Paneer cubes in a rich, creamy tomato and butter gravy.', price: '$14.99', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600' },
  { id: 'vc2', category: 'veg-curries', name: 'Dal Makhani', description: 'Black lentils slow-cooked overnight with cream and butter.', price: '$13.99', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600' },
  { id: 'vc3', category: 'veg-curries', name: 'Kadai Paneer', description: 'Paneer tossed with bell peppers and freshly ground spices.', price: '$14.99', isSpicy: true, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600' },

  // CHAAT
  { id: 'c1', category: 'chaat', name: 'Pani Puri (8 pcs)', description: 'Crispy hollow balls with spicy tangy water and potato filling.', price: '$7.99', isSpicy: true, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600' },

  // BIRYANI/PULAO
  { id: 'bp1', category: 'biryani-pulao', name: 'Vegetable Dum Biryani', description: 'Fragrant basmati rice cooked with mixed veg and spices on slow flame.', price: '$13.99', isSpicy: true, image: 'https://source.unsplash.com/featured/600x400/?vegetable-biryani' },

  // DESSERTS
  { id: 'ds1', category: 'desserts', name: 'Gulab Jamun (2 pcs)', description: 'Warm milk solid dumplings in sugar syrup.', price: '$5.49', image: 'https://source.unsplash.com/featured/600x400/?gulab-jamun' },

  // MOCKTAILS
  { id: 'm1', category: 'mocktails', name: 'Mango Lassi', description: 'Classic yogurt drink blended with sweet mango pulp.', price: '$5.99', image: 'https://images.unsplash.com/photo-1517093602195-b40af9688b46?auto=format&fit=crop&q=80&w=600' },
];
