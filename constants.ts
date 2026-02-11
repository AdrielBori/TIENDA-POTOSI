
import { Product, Banner } from './types';

export const WHATSAPP_NUMBER = '541133830684';
export const BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const getWhatsAppLink = (message?: string) => {
  if (!message) return BASE_URL;
  return `${BASE_URL}?text=${encodeURIComponent(message)}`;
};

export const CATEGORIES: string[] = ['Todo', 'Almacén', 'Comidas', 'Bebidas', 'Regalería'];

export const PRODUCTS: Product[] = [
  // --- INICIALES ---
  {
    id: '1',
    name: 'Aceite de Oliva Extra Virgen 500ml',
    price: 1200,
    category: 'Almacén',
    badge: 'Almacén',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: '2',
    name: 'Combo Hamburguesa Clásica con Papas',
    price: 2500,
    category: 'Comidas',
    badge: 'Comidas',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: '3',
    name: 'Pan de Campo Masa Madre',
    price: 850,
    category: 'Almacén',
    badge: 'Destacado',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: '4',
    name: 'Limonada con Menta y Jengibre 1L',
    price: 1100,
    category: 'Bebidas',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: '5',
    name: 'Vino Malbec Selección 750ml',
    price: 3200,
    category: 'Bebidas',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: '6',
    name: 'Caja Regalo Bombones Artesanales',
    price: 4500,
    category: 'Regalería',
    badge: 'Nuevo',
    image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&q=80&w=400&h=400'
  },

  // --- ALMACÉN (10 más) ---
  { id: 'a1', name: 'Yerba Mate 1kg', price: 950, category: 'Almacén', image: 'https://images.unsplash.com/photo-1627993033104-5861e649830f?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'a2', name: 'Azúcar Ledesma 1kg', price: 600, category: 'Almacén', image: 'https://images.unsplash.com/photo-1581532130932-90176395353e?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'a3', name: 'Harina 0000 1kg', price: 450, category: 'Almacén', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'a4', name: 'Arroz Largo Fino', price: 550, category: 'Almacén', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'a5', name: 'Fideos Tallarines 500g', price: 480, category: 'Almacén', image: 'https://images.unsplash.com/photo-1551462147-37885abb3e4a?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'a6', name: 'Puré de Tomate 520g', price: 390, category: 'Almacén', image: 'https://images.unsplash.com/photo-1590779033100-9f60705a2f3b?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'a7', name: 'Sal Fina 500g', price: 250, category: 'Almacén', image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'a8', name: 'Atún Desmenuzado al Natural', price: 890, category: 'Almacén', image: 'https://images.unsplash.com/photo-1622484210924-4f811568e31a?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'a9', name: 'Galletitas Dulces Surtidas', price: 720, category: 'Almacén', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'a10', name: 'Leche Entera Larga Vida 1L', price: 580, category: 'Almacén', image: 'https://images.unsplash.com/photo-1550583724-125581cc258b?auto=format&fit=crop&q=80&w=400&h=400' },

  // --- COMIDAS (10 más) ---
  { id: 'c1', name: 'Pizza de Muzzarella', price: 4200, category: 'Comidas', badge: 'Popular', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'c2', name: 'Empanadas de Carne (Docena)', price: 4800, category: 'Comidas', image: 'https://images.unsplash.com/photo-1613946069412-38f7f1d4b65d?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'c3', name: 'Sándwich de Milanesa Completo', price: 3200, category: 'Comidas', image: 'https://images.unsplash.com/photo-1509722747041-619f383b8326?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'c4', name: 'Ensalada Caesar Pollo', price: 2100, category: 'Comidas', image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'c5', name: 'Ravioles con Estofado', price: 2800, category: 'Comidas', image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'c6', name: 'Tortilla de Papas Española', price: 1900, category: 'Comidas', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'c7', name: 'Pollo al Horno con Papas', price: 3500, category: 'Comidas', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'c8', name: 'Sopa de Verduras Casera', price: 1400, category: 'Comidas', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'c9', name: 'Tarta de Jamón y Queso', price: 2400, category: 'Comidas', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'c10', name: 'Milanesa con Puré', price: 3100, category: 'Comidas', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=400&h=400' },

  // --- BEBIDAS (10 más) ---
  { id: 'b1', name: 'Cerveza Lata 473ml', price: 850, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'b2', name: 'Gaseosa Cola 2.25L', price: 1250, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'b3', name: 'Agua Mineral 1.5L', price: 650, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'b4', name: 'Jugo de Naranja Natural', price: 1300, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'b5', name: 'Fernet Branca 750ml', price: 4800, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1582819509237-45b754223abd?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'b6', name: 'Vino Blanco Chardonnay', price: 2900, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'b7', name: 'Espumante Extra Brut', price: 5500, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1558229854-9546cea8bc04?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'b8', name: 'Agua Con Gas 500ml', price: 450, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1559839914-17aae19cea9e?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'b9', name: 'Energizante Lata 250ml', price: 750, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'b10', name: 'Té Frío Durazno 500ml', price: 680, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=400&h=400' },

  // --- REGALERÍA (10 más) ---
  { id: 'r1', name: 'Set de Mate Completo', price: 12500, category: 'Regalería', badge: 'Especial', image: 'https://images.unsplash.com/photo-1634507005510-9092822a945d?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'r2', name: 'Vela Aromática Soja', price: 3200, category: 'Regalería', image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'r3', name: 'Taza Personalizada Diseño', price: 2100, category: 'Regalería', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'r4', name: 'Peluche Oso Mediano', price: 6800, category: 'Regalería', image: 'https://images.unsplash.com/photo-1559440666-374213643763?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'r5', name: 'Caja de Alfajores Premium', price: 4500, category: 'Regalería', image: 'https://images.unsplash.com/photo-1582298538104-fe2e74c27f59?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'r6', name: 'Destapador Madera Pared', price: 2800, category: 'Regalería', image: 'https://images.unsplash.com/photo-1541692250688-66d1203588e1?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'r7', name: 'Porta Retrato Moderno', price: 3400, category: 'Regalería', image: 'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'r8', name: 'Kit de Spa en Casa', price: 8900, category: 'Regalería', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'r9', name: 'Cuaderno Notas A5 Eco', price: 2600, category: 'Regalería', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'r10', name: 'Llavero Cuero Artesanal', price: 1500, category: 'Regalería', image: 'https://images.unsplash.com/photo-1621648780287-3532f1430030?auto=format&fit=crop&q=80&w=400&h=400' },
];

export const BANNERS: Banner[] = [
  {
    id: 'b1',
    title: 'Almacén',
    description: 'Lo esencial para tu hogar, fresco todos los días.',
    image: 'https://images.unsplash.com/photo-1534723452862-4c874e70d6f2?auto=format&fit=crop&q=80&w=1200&h=600',
    buttonText: 'Comprar ahora',
    category: 'Almacén'
  },
  {
    id: 'b2',
    title: 'Comidas',
    description: 'Platos calientes y listos para disfrutar ya mismo.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200&h=600',
    buttonText: 'Ver el menú',
    category: 'Comidas'
  }
];
