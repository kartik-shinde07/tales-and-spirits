import { BranchMenu } from './types';

const nashikMenu: BranchMenu = {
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
    { id: 'nk-001', name: 'Belgian Waffles', description: 'Crispy waffles with Nutella, sliced strawberries, whipped cream & maple.', price: 299, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: true, tags: ['bestseller'] },
    { id: 'nk-002', name: 'Chicken Keema Pav', description: 'Spiced minced chicken served with buttered pav and pickled onions.', price: 289, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: false, tags: ['signature'] },
    { id: 'nk-003', name: 'Thai Tom Yum', description: 'Spicy & sour Thai soup with mushrooms, lemongrass, kaffir lime & galangal.', price: 239, image: '/images/menu/soup.png', category: 'soups', isVeg: true, tags: ['chef-special'] },
    { id: 'nk-004', name: 'Crispy Calamari', description: 'Golden fried squid rings with garlic aioli and lemon wedges.', price: 369, image: '/images/menu/starter.png', category: 'starters', isVeg: false, tags: ['bestseller'] },
    { id: 'nk-005', name: 'Paneer Popcorn', description: 'Spiced and deep-fried paneer bites with chipotle mayo.', price: 269, image: '/images/menu/starter.png', category: 'starters', isVeg: true },
    { id: 'nk-006', name: 'Tandoori Paneer Pizza', description: 'Tandoori-spiced paneer, onions, peppers & coriander chutney.', price: 429, image: '/images/menu/pizza.png', category: 'pizza', isVeg: true, tags: ['bestseller'] },
    { id: 'nk-007', name: 'Meat Feast Pizza', description: 'Chicken sausage, pepperoni, ham, bacon & mozzarella loaded pizza.', price: 529, image: '/images/menu/pizza.png', category: 'pizza', isVeg: false, tags: ['signature'] },
    { id: 'nk-008', name: 'Carbonara', description: 'Spaghetti with crispy bacon, egg yolk, parmesan & black pepper.', price: 399, image: '/images/menu/pasta.png', category: 'pasta', isVeg: false, tags: ['chef-special'] },
    { id: 'nk-009', name: 'Pink Sauce Penne', description: 'Penne in a rosé sauce blend of tomato and cream with fresh basil.', price: 349, image: '/images/menu/pasta.png', category: 'pasta', isVeg: true },
    { id: 'nk-010', name: 'Pour Over Coffee', description: 'Hand-poured single origin coffee — delicate, nuanced & aromatic.', price: 249, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['signature'] },
    { id: 'nk-011', name: 'Iced Matcha Latte', description: 'Premium Japanese matcha whisked with oat milk, served over ice.', price: 269, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['bestseller'] },
    { id: 'nk-012', name: 'Sunrise Punch', description: 'Orange juice, grenadine & pineapple layered in a tall glass with ice.', price: 209, image: '/images/menu/mocktail.png', category: 'mocktails', isVeg: true },
    { id: 'nk-013', name: 'Gulab Jamun Cheesecake', description: 'A fusion dessert — creamy cheesecake infused with gulab jamun syrup.', price: 339, image: '/images/menu/dessert.png', category: 'desserts', isVeg: true, tags: ['signature'] },
    { id: 'nk-014', name: 'Banoffee Pie', description: 'Banana, toffee, whipped cream & biscuit crumble in a glass jar.', price: 279, image: '/images/menu/dessert.png', category: 'desserts', isVeg: true, tags: ['bestseller'] },
  ],
};

export default nashikMenu;
