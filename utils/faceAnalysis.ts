import type { Analysis } from '@/types/analysis';

const moods = [
  {
    emotion: 'Feliz',
    description: 'Tu rostro refleja alegría y positividad',
    confidence: 85,
  },
  {
    emotion: 'Triste',
    description: 'Se detectan señales de melancolía',
    confidence: 78,
  },
  {
    emotion: 'Neutral',
    description: 'Tu expresión es calmada y relajada',
    confidence: 92,
  },
  {
    emotion: 'Enojado',
    description: 'Se detecta tensión y frustración',
    confidence: 80,
  },
  {
    emotion: 'Sorprendido',
    description: 'Tu expresión muestra asombro',
    confidence: 88,
  },
  {
    emotion: 'Ansioso',
    description: 'Se detectan señales de preocupación',
    confidence: 75,
  },
];

const ageRanges = ['18-24', '25-30', '31-35', '36-40', '41-50', '51-60'];

const genders = [
  { type: 'Masculino', confidence: 87 },
  { type: 'Femenino', confidence: 91 },
];

const skinConditions = [
  {
    condition: 'Piel Normal',
    description:
      'Tu piel está bien equilibrada, sin exceso de grasa ni sequedad',
  },
  {
    condition: 'Piel Seca',
    description: 'Tu piel necesita más hidratación y cuidado',
  },
  {
    condition: 'Piel Grasa',
    description: 'Se detecta exceso de producción de sebo',
  },
  {
    condition: 'Piel Mixta',
    description: 'Tu piel tiene zonas secas y grasas',
  },
  {
    condition: 'Piel Sensible',
    description: 'Tu piel muestra signos de sensibilidad',
  },
];

const recommendationsByCondition: Record<string, string[]> = {
  'Piel Normal': [
    'Mantén una rutina de limpieza diaria con productos suaves',
    'Usa protector solar SPF 30+ todos los días',
    'Hidrata tu piel con una crema ligera después de limpiar',
    'Bebe al menos 8 vasos de agua al día',
    'Come frutas y verduras ricas en antioxidantes',
  ],
  'Piel Seca': [
    'Usa limpiadores cremosos sin jabón',
    'Aplica cremas hidratantes ricas en aceites naturales',
    'Evita el agua muy caliente al lavarte la cara',
    'Usa un humidificador en tu habitación',
    'Aplica mascarillas hidratantes 2 veces por semana',
    'Consume ácidos grasos omega-3 (pescado, nueces, semillas)',
  ],
  'Piel Grasa': [
    'Usa limpiadores en gel con ácido salicílico',
    'Aplica tónicos astringentes sin alcohol',
    'Elige cremas hidratantes oil-free',
    'Usa mascarillas de arcilla una vez por semana',
    'Evita tocarte la cara durante el día',
    'Reduce el consumo de alimentos procesados y azúcares',
  ],
  'Piel Mixta': [
    'Limpia tu rostro dos veces al día con productos suaves',
    'Usa diferentes productos para distintas zonas',
    'Aplica hidratante ligero en la zona T',
    'Usa crema más rica en mejillas y áreas secas',
    'Exfolia suavemente 1-2 veces por semana',
    'Mantén una dieta balanceada rica en vitaminas',
  ],
  'Piel Sensible': [
    'Usa productos hipoalergénicos y sin fragancias',
    'Evita exfoliantes agresivos',
    'Aplica protector solar mineral (óxido de zinc)',
    'Realiza pruebas de parche con productos nuevos',
    'Evita el agua muy caliente',
    'Consume alimentos antiinflamatorios (cúrcuma, jengibre)',
  ],
};

const moodRecommendations: Record<string, string[]> = {
  Feliz: [
    'Mantén tu rutina de bienestar actual',
    'Comparte tu alegría con los demás',
  ],
  Triste: [
    'Considera hablar con amigos o familiares',
    'Practica ejercicio ligero para mejorar el ánimo',
    'Dedica tiempo a actividades que disfrutes',
  ],
  Neutral: ['Mantén el equilibrio emocional', 'Practica la meditación'],
  Enojado: [
    'Practica técnicas de respiración profunda',
    'Considera actividades físicas para liberar tensión',
  ],
  Sorprendido: [
    'Tómate un momento para procesar tus emociones',
    'Reflexiona sobre lo que causó la sorpresa',
  ],
  Ansioso: [
    'Practica ejercicios de relajación',
    'Considera técnicas de mindfulness',
    'Habla con alguien de confianza sobre tus preocupaciones',
  ],
};

export function analyzeImage(imageUri: string): Analysis {
  const randomMood = moods[Math.floor(Math.random() * moods.length)];
  const randomAge = ageRanges[Math.floor(Math.random() * ageRanges.length)];
  const randomGender = genders[Math.floor(Math.random() * genders.length)];
  const randomSkin =
    skinConditions[Math.floor(Math.random() * skinConditions.length)];

  const skinRecs = recommendationsByCondition[randomSkin.condition] || [];
  const moodRecs = moodRecommendations[randomMood.emotion] || [];

  const allRecommendations = [...skinRecs, ...moodRecs];
  const selectedRecommendations = allRecommendations
    .sort(() => 0.5 - Math.random())
    .slice(0, 5);

  return {
    id: Date.now().toString(),
    mood: randomMood,
    age: { range: randomAge },
    gender: randomGender,
    skin: randomSkin,
    recommendations: selectedRecommendations,
    createdAt: new Date().toISOString(),
  };
}
