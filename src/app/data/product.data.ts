import { Product } from '../models/product.model';

export const PRODUCTS: Product[] = [

  // 🍴 Alimentos artesanales

  {
    id: 1,
    name: 'Miel Artesanal',
    description: 'Miel natural producida artesanalmente con ingredientes puros.',
    longDescription: 'Nuestra miel artesanal es el resultado de un proceso cuidadoso que combina la tradición apícola con prácticas sostenibles. Cada gota de esta miel refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfecta para endulzar tus bebidas, acompañar tus postres o disfrutarla directamente del tarro, nuestra miel es un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 180,
    image: 'products/tarros-miel.jpg',
    category: 'Alimentos artesanales',
    ingredients: ['Miel pura', 'Polen natural'],
    benefits: ['Propiedades antioxidantes', 'Fuente de energía natural', 'Apoyo al sistema inmunológico'],
    presentation: 'Tarro de vidrio de 500g',
    usage: 'Ideal para endulzar bebidas, acompañar postres o consumir directamente'
  },

  {
    id: 2,
    name: 'Granola Artesanal',
    description: 'Granola saludable elaborada con semillas y frutos naturales.',
    longDescription: 'Nuestra granola artesanal es el resultado de un proceso cuidadoso que combina la tradición culinaria con prácticas sostenibles. Cada bocado de esta granola refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfecta para disfrutarla sola, acompañar tu café o agregarla a tus recetas favoritas, nuestra granola es un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 140,
    image: 'products/granola.webp',
    category: 'Alimentos artesanales',
    ingredients: ['Avena', 'Semillas de chía', 'Frutos secos', 'Fruta fresca'],
    benefits: ['Fuente de fibra', 'Proporciona energía sostenida', 'Apoyo al sistema digestivo'],
    presentation: 'Paquete de 200g',
    usage: 'Ideal para desayunar, snacks o agregar a batidos'
  },

  {
    id: 3,
    name: 'Mermelada Casera',
    description: 'Mermelada artesanal preparada con fruta natural.',
    longDescription: 'Nuestra mermelada casera es el resultado de un proceso cuidadoso que combina la tradición culinaria con prácticas sostenibles. Cada bocado de esta mermelada refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfecta para acompañar tu pan tostado o endulzar tus bebidas, nuestra mermelada es un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 120,
    image: 'products/mermelada.jpg',
    category: 'Alimentos artesanales',
    ingredients: ['Fruta fresca', 'Azúcar de caña', 'Pectina natural'],
    benefits: ['Fuente de vitaminas', 'Proporciona energía rápida', 'Apoyo al sistema inmunológico'],
    presentation: 'Tarro de vidrio de 300g',
    usage: 'Ideal para acompañar pan tostado o endulzar bebidas'
  },

  {
    id: 4,
    name: 'Queso de Cabra',
    description: 'Queso artesanal de excelente calidad y sabor natural.',
    longDescription: 'Nuestro queso de cabra es el resultado de un proceso cuidadoso que combina la tradición lechera con prácticas sostenibles. Cada bocado de este queso refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfecto para disfrutarlo solo, acompañar tu pan tostado o agregarlo a tus recetas favoritas, nuestro queso de cabra es un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 210,
    image: 'products/queso-cabra.jpg',
    category: 'Alimentos artesanales',
    ingredients: ['Leche de cabra', 'Cuajo', 'Sal'],
    benefits: ['Fuente de proteínas', 'Proporciona calcio', 'Apoyo al sistema digestivo'],
    presentation: 'Paquete de 200g',
    usage: 'Ideal para acompañar pan tostado o agregar a recetas'
  },

  // 🥤 Bebidas saludables y fermentadas

  {
    id: 5,
    name: 'Vinagre de Manzana',
    description: 'Vinagre natural ideal para bienestar digestivo.',
    longDescription: 'Nuestro vinagre de manzana es el resultado de un proceso cuidadoso que combina la tradición fermentativa con prácticas sostenibles. Cada gota de este vinagre refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfecto para usar en aderezos, marinados o como complemento para tu bienestar digestivo, nuestro vinagre de manzana es un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 160,
    image: 'products/vinagre-manzana.webp',
    category: 'Bebidas saludables y fermentadas',
    ingredients: ['Manzanas frescas', 'Agua', 'Azúcar de caña'],
    benefits: ['Propiedades digestivas', 'Fuente de antioxidantes', 'Apoyo al sistema inmunológico'],
    presentation: 'Botella de vidrio de 500ml',
    usage: 'Ideal para aderezos, marinados o como complemento para el bienestar digestivo'
  },

  {
    id: 6,
    name: 'Café Orgánico',
    description: 'Café premium orgánico cultivado naturalmente.',
    longDescription: 'Nuestro café orgánico es el resultado de un proceso cuidadoso que combina la tradición cafetera con prácticas sostenibles. Cada taza de este café refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfecto para disfrutarlo solo o acompañar tus momentos de relajación, nuestro café orgánico es un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 250,
    image: 'products/cafe.jpg',
    category: 'Bebidas saludables y fermentadas',
    ingredients: ['Granos de café orgánico'],
    benefits: ['Fuente de antioxidantes', 'Proporciona energía natural', 'Apoyo al sistema cognitivo'],
    presentation: 'Paquete de 250g',
    usage: 'Ideal para preparar café solo o con leche'
  },

  {
    id: 7,
    name: 'Infusiones Herbales',
    description: 'Mezcla de hierbas naturales para relajación y bienestar.',
    longDescription: 'Nuestras infusiones herbales son el resultado de un proceso cuidadoso que combina la tradición herbal con prácticas sostenibles. Cada taza de estas infusiones refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfectas para disfrutar en momentos de relajación o como complemento para tu bienestar general, nuestras infusiones herbales son un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 130,
    image: 'products/infusiones-herbales.webp',
    category: 'Bebidas saludables y fermentadas',
    ingredients: ['Hierbas naturales'],
    benefits: ['Propiedades relajantes', 'Fuente de antioxidantes', 'Apoyo al sistema inmunológico'],
    presentation: 'Paquete de 100g',
    usage: 'Ideal para preparar infusiones calientes o frías'
  },

  {
    id: 8,
    name: 'Kombucha Artesanal',
    description: 'Bebida fermentada natural rica en probióticos.',
    longDescription: 'Nuestra kombucha artesanal es el resultado de un proceso cuidadoso que combina la tradición fermentativa con prácticas sostenibles. Cada sorbo de esta bebida refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfecta para disfrutar en momentos de relajación o como complemento para tu bienestar general, nuestra kombucha es un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 95,
    image: 'products/kombucha.jpg',
    category: 'Bebidas saludables y fermentadas',
    ingredients: ['Agua', 'Azúcar', 'Té negro', 'Cultivos de kombucha'],
    benefits: ['Fuente de probióticos', 'Proporciona energía natural', 'Apoyo al sistema digestivo'],
    presentation: 'Botella de vidrio de 330ml',
    usage: 'Ideal para disfrutar en momentos de relajación o como complemento para el bienestar general'
  },

  {
    id: 9,
    name: 'Kéfir Natural',
    description: 'Bebida fermentada saludable para el bienestar digestivo.',
    longDescription: 'Nuestro kéfir natural es el resultado de un proceso cuidadoso que combina la tradición fermentativa con prácticas sostenibles. Cada sorbo de este kéfir refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfecto para disfrutar en momentos de relajación o como complemento para tu bienestar general, nuestro kéfir es un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 110,
    image: 'products/kefir.jpg',
    category: 'Bebidas saludables y fermentadas',
    ingredients: ['Leche', 'Cultivos de kéfir'],
    benefits: ['Fuente de probióticos', 'Proporciona energía natural', 'Apoyo al sistema digestivo'],
    presentation: 'Botella de vidrio de 250ml',
    usage: 'Ideal para disfrutar en momentos de relajación o como complemento para el bienestar general'
  },

  // 🌱 Naturaleza y bienestar

  {
    id: 10,
    name: 'Plantas Naturales',
    description: 'Plantas decorativas y naturales para armonizar espacios.',
    longDescription: 'Nuestras plantas naturales son el resultado de un proceso cuidadoso que combina la tradición botánica con prácticas sostenibles. Cada planta refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfectas para armonizar espacios y mejorar el ambiente, nuestras plantas son un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 190,
    image: 'products/plantas.jpg',
    category: 'Naturaleza y bienestar'
  },

  // 💍 Artesanías y accesorios

  {
    id: 11,
    name: 'Bisutería Artesanal',
    description: 'Accesorios artesanales elaborados con dedicación y estilo.',
    longDescription: 'Nuestra bisutería artesanal es el resultado de un proceso cuidadoso que combina la tradición joyera con prácticas sostenibles. Cada pieza refleja la dedicación y el amor por lo hecho a mano, ofreciendo un sabor auténtico y una calidad excepcional. Perfecta para complementar tu estilo personal, nuestra bisutería es un tesoro natural que aporta beneficios para tu salud y bienestar.',
    price: 290,
    image: 'products/bisuteria.jpg',
    category: 'Artesanías y accesorios'
  }

];