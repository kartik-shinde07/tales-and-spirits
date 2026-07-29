import { BranchMenu } from './types';

const puneMagarpattaMenu: BranchMenu = {
  categories: [
    { slug: 'breakfast', name: 'Breakfast' },
    { slug: 'starters', name: 'Starters' },
    { slug: 'pizza', name: 'Pizza' },
    { slug: 'sandwiches', name: 'Sandwiches' },
    { slug: 'salads', name: 'Salads' },
    { slug: 'coffee', name: 'Coffee' },
    { slug: 'mocktails', name: 'Mocktails' },
    { slug: 'desserts', name: 'Desserts' },
  ],
  items: [
    { id: 'pm-001', name: 'Granola Parfait', description: 'Crunchy house-made granola layered with Greek yogurt & fresh seasonal fruits.', price: 279, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: true, tags: ['bestseller'] },
    { id: 'pm-002', name: 'Egg Bhurji Wrap', description: 'Spicy Indian scrambled eggs wrapped in a warm tortilla with chutney.', price: 249, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: false },
    { id: 'pm-003', name: 'Loaded Nachos', description: 'Tortilla chips with jalapeño cheese, salsa, sour cream & guacamole.', price: 329, image: '/images/menu/starter.png', category: 'starters', isVeg: true, tags: ['bestseller'] },
    { id: 'pm-004', name: 'Prawn Tempura', description: 'Light & crispy battered prawns with sweet chilli dipping sauce.', price: 429, image: '/images/menu/starter.png', category: 'starters', isVeg: false, tags: ['chef-special'] },
    { id: 'pm-005', name: 'Peri Peri Chicken Pizza', description: 'Peri peri chicken, roasted peppers, corn & spicy mayo drizzle.', price: 469, image: '/images/menu/pizza.png', category: 'pizza', isVeg: false, tags: ['signature'] },
    { id: 'pm-006', name: 'Paneer Makhani Pizza', description: 'Tandoori paneer, makhani sauce, onions & coriander on thin crust.', price: 439, image: '/images/menu/pizza.png', category: 'pizza', isVeg: true, tags: ['bestseller'] },
    { id: 'pm-007', name: 'Smoked Chicken Sandwich', description: 'Smoked chicken breast, Swiss cheese, arugula & Dijon on sourdough.', price: 339, image: '/images/menu/sandwich.png', category: 'sandwiches', isVeg: false },
    { id: 'pm-008', name: 'Mediterranean Wrap', description: 'Hummus, falafel, pickled veggies & tahini in a warm pita wrap.', price: 299, image: '/images/menu/sandwich.png', category: 'sandwiches', isVeg: true, tags: ['signature'] },
    { id: 'pm-009', name: 'Greek Salad', description: 'Cucumber, tomato, olives, red onion, feta & oregano vinaigrette.', price: 279, image: '/images/menu/salad.png', category: 'salads', isVeg: true },
    { id: 'pm-010', name: 'Vietnamese Iced Coffee', description: 'Strong dark roast coffee with sweetened condensed milk over ice.', price: 229, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['signature'] },
    { id: 'pm-011', name: 'Americano', description: 'Double shot espresso diluted with hot water — clean & classic.', price: 189, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true },
    { id: 'pm-012', name: 'Watermelon Mint Cooler', description: 'Fresh watermelon juice with lime, mint & a splash of soda.', price: 199, image: '/images/menu/mocktail.png', category: 'mocktails', isVeg: true, tags: ['bestseller'] },
    { id: 'pm-013', name: 'Crème Brûlée', description: 'Classic French vanilla custard with a caramelized sugar crust.', price: 319, image: '/images/menu/dessert.png', category: 'desserts', isVeg: true, tags: ['chef-special'] },
  ],
};

export default puneMagarpattaMenu;
