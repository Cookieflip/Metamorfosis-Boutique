import { ServiceDetail } from '../models/detail.model';

export const SERVICES_DETAIL: ServiceDetail[] = [
  {
    id: 1,
    title: 'Limpieza Facial Profunda',
    description: 'Renueva tu piel con nuestro tratamiento de limpieza facial profunda.',
    longDescription:
      'Nuestro tratamiento de limpieza facial profunda está diseñado para eliminar impurezas, exfoliar la piel y dejar tu rostro radiante y revitalizado. Utilizamos productos de alta calidad y técnicas especializadas para brindarte una experiencia de cuidado facial excepcional. Agenda cita con Ivon Merino.',

    image: 'products/limpieza-facial.webp',

    icon: '✨',

    benefits: [
      'Piel mas limpia y fresca',
      'Elimina impurezas y células muertas',
      'Mejora la textura de la piel',
      'Promueve una apariencia radiante',
      'Lista para absoerber mejor tus productos.'
    ]
  },

  {
    id: 2,
    title: 'Zumba Fitness',
    description: '¡Diviértete y quema calorías con nuestra clase de Zumba Fitness!',

    longDescription:
      'Nuestra clase de Zumba Fitness combina movimientos de baile con ejercicios aeróbicos para ofrecerte una experiencia de entrenamiento divertida y efectiva. Con música enérgica y coreografías fáciles de seguir, esta clase es perfecta para personas de todos los niveles de condición física. Únete a nosotros para quemar calorías, mejorar tu resistencia cardiovascular y disfrutar de una sesión llena de energía y alegría.',

    image: 'products/zumba.webp',

    icon: '💃',

    benefits: [
      'Quema calorías de forma divertida',
      'Mejora la resistencia cardiovascular',
      'Aumenta la coordinación y el equilibrio',
      'Reduce el estrés y mejora el estado de ánimo'
    ]
  },

];