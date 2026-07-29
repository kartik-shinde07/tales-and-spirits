import { BranchMenu } from './types';

const puneBanerMenu: BranchMenu = {
  categories: [
    { slug: 'breakfast', name: 'Breakfast' },
    { slug: 'starters', name: 'Starters' },
    { slug: 'pizza', name: 'Pizza' },
    { slug: 'pasta', name: 'Pasta' },
    { slug: 'sandwiches', name: 'Sandwiches' },
    { slug: 'coffee', name: 'Coffee' },
    { slug: 'mocktails', name: 'Mocktails' },
    { slug: 'desserts', name: 'Desserts' },
  ],
  items: [
    { id: 'pb-001', name: 'Shakshuka', description: 'Baked eggs in spiced tomato sauce with feta, herbs & sourdough toast.', price: 329, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: false, tags: ['signature'] },
    { id: 'pb-002', name: 'Acai Bowl', description: 'Blended acai topped with granola, banana, coconut flakes & honey drizzle.', price: 349, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: true, tags: ['bestseller'] },
    { id: 'pb-003', name: 'Hummus Platter', description: 'Creamy hummus with warm pita, pickled vegetables & olive oil drizzle.', price: 279, image: '/images/menu/starter.png', category: 'starters', isVeg: true },
    { id: 'pb-004', name: 'Paneer Tikka Skewers', description: 'Chargrilled paneer with bell peppers, onions & mint chutney.', price: 319, image: '/images/menu/starter.png', category: 'starters', isVeg: true, tags: ['bestseller'] },
    { id: 'pb-005', name: 'Pepperoni Pizza', description: 'Classic pepperoni, mozzarella, oregano on a hand-tossed crust.', price: 449, image: '/images/menu/pizza.png', category: 'pizza', isVeg: false, tags: ['bestseller'] },
    { id: 'pb-006', name: 'Farm Fresh Veggie Pizza', description: 'Seasonal vegetables, olives, sun-dried tomatoes & herb cream.', price: 419, image: '/images/menu/pizza.png', category: 'pizza', isVeg: true },
    { id: 'pb-007', name: 'Aglio Olio', description: 'Spaghetti with garlic, chilli flakes, olive oil & fresh parsley.', price: 329, image: '/images/menu/pasta.png', category: 'pasta', isVeg: true },
    { id: 'pb-008', name: 'Chicken Pesto Pasta', description: 'Penne in basil pesto cream with grilled chicken & pine nuts.', price: 419, image: '/images/menu/pasta.png', category: 'pasta', isVeg: false, tags: ['chef-special'] },
    { id: 'pb-009', name: 'Veggie Club Sandwich', description: 'Grilled vegetables, cheese, lettuce & herb mayo on multigrain bread.', price: 289, image: '/images/menu/sandwich.png', category: 'sandwiches', isVeg: true },
    { id: 'pb-010', name: 'Flat White', description: 'Velvety micro-foam milk with a double ristretto — smooth & bold.', price: 219, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['signature'] },
    { id: 'pb-011', name: 'Caramel Macchiato', description: 'Espresso layered with vanilla milk & caramel drizzle.', price: 259, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['bestseller'] },
    { id: 'pb-012', name: 'Passion Fruit Cooler', description: 'Fresh passion fruit, lime, mint & sparkling soda over crushed ice.', price: 219, image: '/images/menu/mocktail.png', category: 'mocktails', isVeg: true, tags: ['bestseller'] },
    { id: 'pb-013', name: 'Mango Tango', description: 'Alphonso mango puree, orange juice & a hint of ginger.', price: 239, image: '/images/menu/mocktail.png', category: 'mocktails', isVeg: true },
    { id: 'pb-014', name: 'Tiramisu', description: 'Classic Italian layered dessert with espresso-soaked ladyfingers & mascarpone.', price: 349, image: '/images/menu/dessert.png', category: 'desserts', isVeg: true, tags: ['signature'] },
    { id: 'pb-015', name: 'Brownie Sundae', description: 'Warm chocolate brownie with vanilla ice cream, hot fudge & nuts.', price: 299, image: '/images/menu/dessert.png', category: 'desserts', isVeg: true, tags: ['bestseller'] },
  ],
};

export default puneBanerMenu;
