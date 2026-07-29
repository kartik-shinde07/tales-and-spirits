import { BranchMenu } from './types';

const puneSbRoadMenu: BranchMenu = {
  categories: [
    { slug: 'breakfast', name: 'Breakfast' },
    { slug: 'soups', name: 'Soups' },
    { slug: 'starters', name: 'Starters' },
    { slug: 'pizza', name: 'Pizza' },
    { slug: 'pasta', name: 'Pasta' },
    { slug: 'coffee', name: 'Coffee' },
    { slug: 'mocktails', name: 'Mocktails' },
    { slug: 'desserts', name: 'Desserts' },
  ],
  items: [
    { id: 'ps-001', name: 'Pancake Stack', description: 'Fluffy buttermilk pancakes with maple syrup, whipped cream & seasonal fruit.', price: 299, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: true, tags: ['bestseller'] },
    { id: 'ps-002', name: 'Masala Omelette', description: 'Spiced three-egg omelette with onions, tomatoes, green chillies & toast.', price: 229, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: false },
    { id: 'ps-003', name: 'Minestrone', description: 'Hearty Italian vegetable soup with beans, pasta & pesto drizzle.', price: 219, image: '/images/menu/soup.png', category: 'soups', isVeg: true },
    { id: 'ps-004', name: 'Corn & Cheese Bites', description: 'Crispy golden corn and cheese nuggets with sriracha mayo.', price: 249, image: '/images/menu/starter.png', category: 'starters', isVeg: true, tags: ['bestseller'] },
    { id: 'ps-005', name: 'Chicken Wings', description: 'Crispy fried wings tossed in buffalo hot sauce, served with ranch dip.', price: 379, image: '/images/menu/starter.png', category: 'starters', isVeg: false, tags: ['chef-special'] },
    { id: 'ps-006', name: 'Four Cheese Pizza', description: 'Mozzarella, cheddar, parmesan & gorgonzola on a garlic butter base.', price: 479, image: '/images/menu/pizza.png', category: 'pizza', isVeg: true, tags: ['signature'] },
    { id: 'ps-007', name: 'Chicken Tikka Pizza', description: 'Tandoori chicken tikka, red onions, capsicum & makhani drizzle.', price: 459, image: '/images/menu/pizza.png', category: 'pizza', isVeg: false, tags: ['bestseller'] },
    { id: 'ps-008', name: 'Mac & Cheese', description: 'Creamy baked macaroni with three cheeses and a crunchy breadcrumb top.', price: 349, image: '/images/menu/pasta.png', category: 'pasta', isVeg: true, tags: ['bestseller'] },
    { id: 'ps-009', name: 'Espresso', description: 'Single origin, freshly pulled — bold, intense & aromatic.', price: 179, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true },
    { id: 'ps-010', name: 'Mocha', description: 'Rich chocolate meets espresso with steamed milk & cocoa dust.', price: 249, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['bestseller'] },
    { id: 'ps-011', name: 'Blue Lagoon', description: 'Blue curacao syrup, lemonade & soda over ice — refreshing & vibrant.', price: 209, image: '/images/menu/mocktail.png', category: 'mocktails', isVeg: true, tags: ['signature'] },
    { id: 'ps-012', name: 'Panna Cotta', description: 'Silky vanilla panna cotta with mango coulis & toasted almonds.', price: 279, image: '/images/menu/dessert.png', category: 'desserts', isVeg: true, tags: ['chef-special'] },
    { id: 'ps-013', name: 'Churros', description: 'Crispy cinnamon churros served with warm chocolate dipping sauce.', price: 249, image: '/images/menu/dessert.png', category: 'desserts', isVeg: true, tags: ['bestseller'] },
  ],
};

export default puneSbRoadMenu;
