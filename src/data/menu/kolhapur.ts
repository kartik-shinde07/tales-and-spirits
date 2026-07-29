import { BranchMenu } from './types';

const kolhapurMenu: BranchMenu = {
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
    { id: 'kol-001', name: 'Kolhapuri Spiced Omelette', description: 'Three-egg omelette infused with local spices, onions & buttered toast.', price: 239, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: false, tags: ['signature'] },
    { id: 'kol-002', name: 'Masala French Toast', description: 'Savory french toast topped with spiced tomato chutney & coriander.', price: 219, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: true, tags: ['bestseller'] },
    { id: 'kol-003', name: 'Roasted Tomato & Garlic Soup', description: 'Charred tomato soup with roasted garlic & crunchy sourdough croutons.', price: 199, image: '/images/menu/soup.png', category: 'soups', isVeg: true },
    { id: 'kol-004', name: 'Spicy Chicken Bites', description: 'Crispy fried chicken chunks tossed in fiery red chilli glaze.', price: 349, image: '/images/menu/starter.png', category: 'starters', isVeg: false, tags: ['bestseller'] },
    { id: 'kol-005', name: 'Paneer Chilli Dry', description: 'Cottage cheese cubes tossed with bell peppers, green chillies & soy.', price: 299, image: '/images/menu/starter.png', category: 'starters', isVeg: true },
    { id: 'kol-006', name: 'Fiery Chicken Pizza', description: 'Spiced grilled chicken, red chillies, onions & mozzarella cheese.', price: 449, image: '/images/menu/pizza.png', category: 'pizza', isVeg: false, tags: ['signature'] },
    { id: 'kol-007', name: 'Garden Veggie Pizza', description: 'Fresh veggies, corn, black olives, jalapenos & melted mozzarella.', price: 399, image: '/images/menu/pizza.png', category: 'pizza', isVeg: true },
    { id: 'kol-008', name: 'Creamy Pesto Penne', description: 'Penne in rich basil pesto cream with cherry tomatoes & parmesan.', price: 359, image: '/images/menu/pasta.png', category: 'pasta', isVeg: true, tags: ['bestseller'] },
    { id: 'kol-009', name: 'Signature Cappuccino', description: 'Double shot espresso with silky foam and cocoa dust.', price: 209, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['signature'] },
    { id: 'kol-010', name: 'Iced Hazelnut Latte', description: 'Espresso, hazelnut syrup & cold milk over ice.', price: 239, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['bestseller'] },
    { id: 'kol-011', name: 'Spiced Mango Chill', description: 'Mango nectar, green chilli, lime juice & sparkling soda.', price: 199, image: '/images/menu/mocktail.png', category: 'mocktails', isVeg: true, tags: ['chef-special'] },
    { id: 'kol-012', name: 'Classic Chocolate Brownie', description: 'Dense fudge brownie served warm with vanilla ice cream & hot fudge.', price: 269, image: '/images/menu/dessert.png', category: 'desserts', isVeg: true, tags: ['bestseller'] },
  ],
};

export default kolhapurMenu;
