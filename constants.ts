import { Product, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'Contact', href: '#contact' },
];

export const PRODUCTS: Product[] = [
  { id: 1, name: 'T-Shirts', imageUrl: 'https://isto.pt/cdn/shop/files/HW_Navy_Flatlay_87c7af9a-b1ca-4e34-871b-d80c00134401.webp?v=1747408921' },
  { id: 2, name: 'Shirts', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNhO9kGn99oyefje9oOxZVJcq0IfAxou8Kvw&s' },
  { id: 3, name: 'Packouts', imageUrl: 'https://hulugram.fra1.cdn.digitaloceanspaces.com/media/uploads/2024/08/23/5aec70b9-6a23-4e61-b51f-ec56f0d7fbfb.jpg' },
  { id: 4, name: 'Boxers', imageUrl: 'https://m.media-amazon.com/images/I/91XQiP72Y8L._UY1000_.jpg' },
];