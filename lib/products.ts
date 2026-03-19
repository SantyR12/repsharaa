export interface Product {
  id: string
  name: string
  category: 'mujer' | 'hombre' | 'new'
  type: string
  price: number
  originalPrice?: number
  badge?: 'Nuevo' | 'Oferta' | 'Bestseller'
  colors: { name: string; hex: string }[]
  sizes: string[]
  description: string
  material: string
  care: string[]
  bgClass: string
  images: string[]
}

export const products: Product[] = [
  {
    id: 'p1', name: 'Blazer Cachemira', category: 'mujer', type: 'Blazer',
    price: 380000, badge: 'Bestseller',
    colors: [{ name: 'Camel', hex: '#C4A882' }, { name: 'Navy', hex: '#1C2B4A' }, { name: 'Crema', hex: '#F4EFE4' }],
    sizes: ['XS','S','M','L','XL'],
    description: 'Blazer de corte recto en mezcla de cachemira italiana. Solapa con muesca, botonadura simple y forro interior en seda.',
    material: '70% Cachemira, 25% Lana Merino, 5% Seda',
    care: ['Lavado en seco recomendado','No retorcer ni escurrir','Planchar a temperatura baja con paño húmedo','Guardar doblado, nunca colgado'],
    bgClass: 'bg-mujer',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&q=80',
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&q=80',
    ],
  },
  {
    id: 'p2', name: 'Vestido Lino Midi', category: 'mujer', type: 'Vestido',
    price: 290000, originalPrice: 360000, badge: 'Oferta',
    colors: [{ name: 'Arena', hex: '#D4C5A9' }, { name: 'Blanco', hex: '#FAF7F2' }],
    sizes: ['XS','S','M','L'],
    description: 'Vestido midi en lino premium de corte A-line. Escote en V suave, manga francesa y cierre invisible en espalda.',
    material: '100% Lino Europeo',
    care: ['Lavar a mano con agua fría','Colgar para secar a la sombra','Planchar ligeramente húmedo','No usar secadora'],
    bgClass: 'bg-new',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
    ],
  },
  {
    id: 'p3', name: 'Trench Clásico', category: 'mujer', type: 'Abrigo',
    price: 520000, badge: 'Nuevo',
    colors: [{ name: 'Beige', hex: '#C8B89A' }, { name: 'Negro', hex: '#1A1410' }],
    sizes: ['S','M','L','XL'],
    description: 'Trench coat de doble botonadura inspirado en los clásicos británicos. Cinturón ajustable, hombreras sutiles.',
    material: '60% Algodón, 35% Poliéster, 5% Elastano',
    care: ['Lavado en seco únicamente','No exponer a lluvia intensa','Planchar con vapor a temperatura media'],
    bgClass: 'bg-mujer',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80',
    ],
  },
  {
    id: 'p4', name: 'Pantalón Palazzo', category: 'mujer', type: 'Pantalón',
    price: 245000,
    colors: [{ name: 'Marfil', hex: '#F0E8D8' }, { name: 'Topo', hex: '#8A7B6E' }, { name: 'Negro', hex: '#1A1410' }],
    sizes: ['XS','S','M','L','XL'],
    description: 'Pantalón de pierna ancha en crepé de alta calidad. Cintura elástica en la parte trasera, caída fluida.',
    material: '95% Viscosa, 5% Elastano',
    care: ['Lavar a máquina en ciclo delicado','Temperatura máxima 30°C','Colgar para secar','Planchar a temperatura baja'],
    bgClass: 'bg-mujer',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    ],
  },
  {
    id: 'p5', name: 'Suit Oxford', category: 'hombre', type: 'Traje',
    price: 680000, badge: 'Bestseller',
    colors: [{ name: 'Charcoal', hex: '#4A4A4A' }, { name: 'Navy', hex: '#1C2B4A' }],
    sizes: ['S','M','L','XL','XXL'],
    description: 'Traje de dos piezas confeccionado en lana Oxford. Saco de dos botones, pantalón de corte slim con pliegue frontal.',
    material: '100% Lana Oxford Italiana',
    care: ['Lavado en seco únicamente','Guardar en funda transpirable','Usar perchas anchas','Airear después de cada uso'],
    bgClass: 'bg-hombre',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
      'https://images.unsplash.com/photo-1521341957697-b93449760f30?w=800&q=80',
    ],
  },
  {
    id: 'p6', name: 'Camisa Lino Hombre', category: 'hombre', type: 'Camisa',
    price: 195000, badge: 'Nuevo',
    colors: [{ name: 'Blanco', hex: '#FAF7F2' }, { name: 'Celeste', hex: '#A8C4D4' }, { name: 'Beige', hex: '#D4C5A9' }],
    sizes: ['S','M','L','XL','XXL'],
    description: 'Camisa de lino lavado con cuello italiano y botones de nácar. Corte regular con pinzas en espalda.',
    material: '100% Lino Europeo Lavado',
    care: ['Lavar a máquina 30°C ciclo delicado','Planchar ligeramente húmedo si se desea'],
    bgClass: 'bg-hombre',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
      'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=800&q=80',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&q=80',
    ],
  },
  {
    id: 'p7', name: 'Cardigan Merino', category: 'hombre', type: 'Cardigan',
    price: 310000,
    colors: [{ name: 'Camel', hex: '#C4A882' }, { name: 'Gris', hex: '#9A9A9A' }, { name: 'Navy', hex: '#1C2B4A' }],
    sizes: ['S','M','L','XL'],
    description: 'Cardigan de punto fino en lana merino australiana. Botonadura dorada, bolsillos laterales y ribetes en contraste.',
    material: '100% Lana Merino Superfine',
    care: ['Lavar a mano con agua fría','Secar plano sobre toalla','No usar secadora ni plancha de vapor directa'],
    bgClass: 'bg-hombre',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
      'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=800&q=80',
      'https://images.unsplash.com/photo-1608991466318-e2f0b029da9a?w=800&q=80',
    ],
  },
  {
    id: 'p8', name: 'Conjunto Seda', category: 'new', type: 'Conjunto',
    price: 445000, badge: 'Nuevo',
    colors: [{ name: 'Champagne', hex: '#D4B896' }, { name: 'Noir', hex: '#1A1410' }],
    sizes: ['XS','S','M','L'],
    description: 'Conjunto de blusa y pantalón en seda charmeuse. Blusa de manga larga, pantalón de corte recto con cintura alta.',
    material: '100% Seda Charmeuse',
    care: ['Lavado en seco únicamente','Guardar en bolsa de tela','Nunca colgar — doblar con papel de seda'],
    bgClass: 'bg-new',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    ],
  },
]

export function getProductById(id: string) {
  return products.find(p => p.id === id)
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(price)
}
