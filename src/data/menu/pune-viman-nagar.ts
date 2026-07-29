import { BranchMenu } from './types';

const puneVimanNagarMenu: BranchMenu = {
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
    { id: 'pvn-001', name: 'Classic Truffle Eggs', description: 'Soft scrambled eggs with black truffle oil on brioche toast.', price: 349, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: true, tags: ['signature'] },
    { id: 'pvn-002', name: 'Avocado Toast & Eggs', description: 'Smashed Hass avocado, cherry tomatoes, feta & poached eggs on sourdough.', price: 369, image: '/images/menu/breakfast.png', category: 'breakfast', isVeg: false, tags: ['bestseller'] },
    { id: 'pvn-003', name: 'Crispy Calamari Rings', description: 'Panko fried squid with house tartare sauce & charred lemon.', price: 389, image: '/images/menu/starter.png', category: 'starters', isVeg: false, tags: ['chef-special'] },
    { id: 'pvn-004', name: 'Truffle Fries', description: 'Hand-cut fries tossed in parmesan cheese, truffle oil & herbs.', price: 299, image: '/images/menu/starter.png', category: 'starters', isVeg: true, tags: ['bestseller'] },
    { id: 'pvn-005', name: 'Artisan Burrata Pizza', description: 'Creamy burrata ball, basil oil, San Marzano sauce & prosciutto.', price: 549, image: '/images/menu/pizza.png', category: 'pizza', isVeg: false, tags: ['signature'] },
    { id: 'pvn-006', name: 'Quattro Formaggi', description: 'Gorgonzola, mozzarella, parmesan & smoked scamorza.', price: 489, image: '/images/menu/pizza.png', category: 'pizza', isVeg: true, tags: ['bestseller'] },
    { id: 'pvn-007', name: 'Truffle Mushroom Risotto', description: 'Arborio rice cooked in mushroom broth with parmesan & truffle butter.', price: 449, image: '/images/menu/pasta.png', category: 'pasta', isVeg: true, tags: ['chef-special'] },
    { id: 'pvn-008', name: 'Rigatoni Bolognese', description: 'Slow-cooked minced lamb ragu with herbs & aged parmesan.', price: 479, image: '/images/menu/pasta.png', category: 'pasta', isVeg: false },
    { id: 'pvn-009', name: 'Gourmet Steak Sandwich', description: 'Sliced tenderloin, caramelized onions & horseradish mayo on ciabatta.', price: 399, image: '/images/menu/sandwich.png', category: 'sandwiches', isVeg: false },
    { id: 'pvn-010', name: 'Cold Brew Tonic', description: '24hr cold brew infused with elderflower tonic and orange twist.', price: 259, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['signature'] },
    { id: 'pvn-011', name: 'Spanish Latte', description: 'Rich espresso with condensed milk and steamed textured milk.', price: 249, image: '/images/menu/coffee.png', category: 'coffee', isVeg: true, tags: ['bestseller'] },
    { id: 'pvn-012', name: 'Smoked Citrus Fizz', description: 'Smoked grapefruit juice, rosemary syrup, lime & soda.', price: 239, image: '/images/menu/mocktail.png', category: 'mocktails', isVeg: true, tags: ['signature'] },
    { id: 'pvn-013', name: 'Chocolate Fondant', description: 'Warm dark chocolate lava cake with Madagascar vanilla bean ice cream.', price: 349, image: '/images/menu/dessert.png', category: 'desserts', isVeg: true, tags: ['chef-special'] },
  ],
};

export default puneVimanNagarMenu;
