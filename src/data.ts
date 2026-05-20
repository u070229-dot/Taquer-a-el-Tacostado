/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Employee, Order } from './types';

// Absolute path to the generated premium banner
export const HERO_BANNER_URL = '/src/assets/images/hero_tacos_1779294204489.png';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Tacos al Pastor',
    description: 'Tortilla de maíz recién hecha, carne de cerdo adobada al trompo, piña, cilantro y cebollita.',
    price: 36.00,
    category: 'tacos',
    imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    isAvailable: true
  },
  {
    id: 'prod-2',
    name: 'Tacos de Bistec',
    description: 'Bistec de res de primera calidad asado a la plancha, servido con cebolla asada y cilantro.',
    price: 38.00,
    category: 'tacos',
    imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    isAvailable: true
  },
  {
    id: 'prod-3',
    name: 'Tacos de Costilla',
    description: 'Tierna y jugosa costilla de res picada, acompañada con cebolla, cilantro y limones.',
    price: 42.00,
    category: 'tacos',
    imageUrl: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    isAvailable: true
  },
  {
    id: 'prod-4',
    name: 'Gringa de Pastor',
    description: 'Tortilla de harina grande rellena con abundante queso derretido, piña y carne al pastor.',
    price: 75.00,
    category: 'quesadillas',
    imageUrl: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    isAvailable: true
  },
  {
    id: 'prod-5',
    name: 'Quesadilla Especial',
    description: 'Tortilla de maíz o harina con queso Oaxaca de rancho y tu carne preferida (pastor o bistec).',
    price: 65.00,
    category: 'quesadillas',
    imageUrl: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    isAvailable: true
  },
  {
    id: 'prod-6',
    name: 'Volcanes del Tacostado',
    description: 'Tortilla tostada al carbón con queso Oaxaca gratinado, carne de bistec y guacamole y salsas.',
    price: 52.00,
    category: 'extras',
    imageUrl: 'https://images.unsplash.com/photo-1582234375176-ae141743f2a3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    isAvailable: true
  },
  {
    id: 'prod-7',
    name: 'Agua de Horchata Grande',
    description: 'Tradicional refrescante agua de arroz con leche, canela, vainilla y un toque secreto de la casa.',
    price: 35.00,
    category: 'bebidas',
    imageUrl: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    isAvailable: true
  },
  {
    id: 'prod-8',
    name: 'Refresco Botella',
    description: 'Coca-Cola original, Sidral Mundet o Jarrito de mandarina bien helado de 355ml.',
    price: 25.00,
    category: 'bebidas',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    isAvailable: true
  },
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'emp-1',
    name: 'Crescencio "Don Chencho" Martínez',
    role: 'Maestro Taquero Principal',
    shift: 'Matutino'
  },
  {
    id: 'emp-2',
    name: 'María de la Luz Ochoa',
    role: 'Cajera y Atención',
    shift: 'Matutino'
  },
  {
    id: 'emp-3',
    name: 'Juan Carlos Ruiz',
    role: 'Cortador de Pastor y Trompo',
    shift: 'Vespertino'
  },
  {
    id: 'emp-4',
    name: 'Diana Laura Ramos',
    role: 'Mesera y Despacho',
    shift: 'Vespertino'
  },
  {
    id: 'emp-5',
    name: 'Ramiro Cruz Solano',
    role: 'Control de Alimentos y Limpieza',
    shift: 'Vespertino'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    customerName: 'Aurelio Casillas',
    customerPhone: '5561234567',
    serviceType: 'local',
    tableNumber: 'Mesa 4',
    notes: 'Las gringas muy doraditas por favor.',
    items: [
      {
        productId: 'prod-1',
        name: 'Tacos al Pastor',
        price: 36.00,
        quantity: 4,
        category: 'tacos',
        customizationSummary: 'Sin cebolla, Con piña'
      },
      {
        productId: 'prod-4',
        name: 'Gringa de Pastor',
        price: 75.00,
        quantity: 1,
        category: 'quesadillas',
        customizationSummary: 'Normal'
      },
      {
        productId: 'prod-7',
        name: 'Agua de Horchata Grande',
        price: 35.00,
        quantity: 2,
        category: 'bebidas',
        customizationSummary: 'Sin hielo'
      }
    ],
    total: 254.00,
    status: 'preparando',
    createdAt: '2026-05-20T16:00:00Z'
  },
  {
    id: 'ORD-1002',
    customerName: 'Beatriz Gutiérrez',
    customerPhone: '5598765432',
    serviceType: 'llevar',
    notes: 'Salsa verde extra bien servida.',
    items: [
      {
        productId: 'prod-2',
        name: 'Tacos de Bistec',
        price: 38.00,
        quantity: 3,
        category: 'tacos',
        customizationSummary: 'Con todo, doble cebolla asada'
      },
      {
        productId: 'prod-6',
        name: 'Volcanes del Tacostado',
        price: 52.00,
        quantity: 2,
        category: 'extras',
        customizationSummary: 'Normal'
      },
      {
        productId: 'prod-8',
        name: 'Refresco Botella',
        price: 25.00,
        quantity: 1,
        category: 'bebidas',
        customizationSummary: 'Coca-Cola'
      }
    ],
    total: 243.00,
    status: 'pendiente',
    createdAt: '2026-05-20T16:15:00Z'
  },
  {
    id: 'ORD-1003',
    customerName: 'Carlos Slim',
    customerPhone: '5511223344',
    serviceType: 'local',
    tableNumber: 'Mesa 1',
    notes: 'Mucho limón por favor.',
    items: [
      {
        productId: 'prod-3',
        name: 'Tacos de Costilla',
        price: 42.00,
        quantity: 5,
        category: 'tacos',
        customizationSummary: 'Sin cilantro'
      },
      {
        productId: 'prod-7',
        name: 'Agua de Horchata Grande',
        price: 35.00,
        quantity: 1,
        category: 'bebidas',
        customizationSummary: 'Extra canela'
      }
    ],
    total: 245.00,
    status: 'listo',
    createdAt: '2026-05-20T15:45:00Z'
  }
];
