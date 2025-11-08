// ARQUETIPOS DE STAFF ENGINEER
export const arquetipos = [
  {
    id: 'tech-lead',
    nombre: 'Tech Lead',
    descripcion: 'Guía el enfoque y la ejecución de un equipo particular',
    definicion: 'El Tech Lead guía el enfoque y la ejecución de un equipo particular, trabajando estrechamente con uno a tres managers. Es el arquetipo más común, requiriendo aproximadamente un Tech Lead por cada ocho ingenieros.',
    caracteristicas: [
      'Mantiene el contexto del equipo y relaciones multifuncionales',
      'Delega proyectos complejos para desarrollar al equipo',
      'Define la visión técnica del equipo',
      'Interviene para construir alineamiento en temas complejos',
    ],
    actividades: [
      'Definir el alcance de tareas complejas',
      'Coordinar soluciones del equipo',
      'Desbloquear obstáculos',
      'Ajustar roadmaps cuando sea necesario',
    ],
    relaciones: 'Vínculos consistentes con el equipo',
    visibilidad: 'Puede volverse invisible para ejecutivos en periodos tranquilos',
    ratio: '1 por cada 8 ingenieros',
  },
  {
    id: 'architect',
    nombre: 'Architect',
    descripcion: 'Responsable de la dirección en dominios técnicos críticos',
    definicion: 'Responsable de la dirección, calidad y enfoque dentro de un dominio técnico crítico. Combina conocimiento profundo de restricciones técnicas con comprensión del negocio y autoridad organizacional ganada a través de buen juicio.',
    caracteristicas: [
      'Comprensión íntima de las necesidades del negocio',
      'Mantiene conocimiento profundo de restricciones técnicas',
      'Gana autoridad organizacional a través de buen juicio',
      'Aboga por enfoques efectivos',
    ],
    actividades: [
      'Diseño y estrategia de APIs',
      'Arquitectura de frontend',
      'Estrategia de almacenamiento',
      'Planificación de infraestructura cloud',
    ],
    relaciones: 'Vínculos consistentes con dominios técnicos',
    visibilidad: 'Variable según el dominio',
    dominios: ['Diseño de APIs', 'Frontend', 'Almacenamiento', 'Infraestructura cloud'],
  },
  {
    id: 'solver',
    nombre: 'Solver',
    descripcion: 'Resuelve problemas organizacionales arbitrariamente complejos',
    definicion: 'El Solver profundiza en problemas complejos hasta resolverlos. Aborda problemas arbitrariamente complejos identificados como prioridades críticas por el liderazgo, transicionando entre problemas en lugar de mantener relaciones de equipo a largo plazo.',
    caracteristicas: [
      'Profundiza en problemas complejos hasta resolverlos',
      'Requiere mínima negociación organizacional',
      'Opera entre áreas de problemas según las necesidades',
      'Transiciona entre problemas críticos',
    ],
    actividades: [
      'Profundizar en incendios',
      'Contener problemas críticos',
      'Transicionar a la siguiente prioridad',
      'Resolución técnica profunda',
    ],
    relaciones: 'Interacciones transaccionales',
    visibilidad: 'Alta visibilidad ejecutiva',
    patron: 'Más común en empresas que ven individuos como unidades atómicas de planificación',
  },
  {
    id: 'right-hand',
    nombre: 'Right Hand',
    descripcion: 'Extiende la atención y autoridad de un ejecutivo',
    definicion: 'El Right Hand extiende la atención de un ejecutivo, tomando prestado su alcance y autoridad para operar organizaciones particularmente complejas. Trabaja en problemas de alto nivel que abarcan negocio, tecnología, personas y cultura. El arquetipo más raro, aparece principalmente en organizaciones con cientos de ingenieros.',
    caracteristicas: [
      'Opera con la autoridad prestada del líder senior',
      'Profundamente alineado con las creencias del líder',
      'Asiste a reuniones de staff del líder',
      'Escala el impacto del liderazgo',
    ],
    actividades: [
      'Evaluar incendios organizacionales',
      'Editar enfoques estratégicos',
      'Delegar la ejecución',
      'Moverse a la siguiente prioridad',
    ],
    relaciones: 'Interacciones transaccionales',
    visibilidad: 'Máxima visibilidad ejecutiva',
    paradoja: 'Alegría: solo trabajar en problemas esenciales. Tragedia: siempre pasar al siguiente problema',
    requisito: 'Cientos de ingenieros en la organización',
  },
];

// PILARES OPERATIVOS
export const pilaresOperativos = [
  {
    id: 1,
    titulo: 'Trabaja en Lo Que Importa',
    descripcion: 'Prioriza esfuerzos que se alinean con los objetivos del negocio',
    contenido: 'Evita el trabajo descartable. Enfócate en proyectos que generen impacto duradero. Termina lo que empiezas. Deja que otros hagan lo que pueden hacer. Trabaja en lo que solo tú puedes hacer.',
    principios: [
      'Evita trabajo descartable (snacking)',
      'Para de hacer proyectos de bajo impacto',
      'Termina lo que empiezas',
      'Haz lo que solo tú puedes hacer',
    ],
  },
  {
    id: 2,
    titulo: 'Estrategia de Ingeniería',
    descripcion: 'Guía la toma de decisiones organizacional',
    contenido: 'Una estrategia de ingeniería efectiva articula claramente el diagnóstico de la situación actual, define políticas orientadoras, y describe acciones coherentes para abordar el diagnóstico.',
    componentes: [
      'Diagnóstico: Análisis de la situación actual',
      'Políticas: Principios guía para la toma de decisiones',
      'Acciones coherentes: Pasos específicos a seguir',
    ],
  },
  {
    id: 3,
    titulo: 'Calidad Técnica',
    descripcion: 'Mantiene estándares arquitectónicos y de software',
    contenido: 'La calidad técnica es una función de cambios de calidad y volumen de cambios. Para mejorar la calidad: reduce el volumen de cambios de baja calidad, aumenta los cambios de alta calidad, o mejora la calidad promedio de los cambios.',
    enfoques: [
      'Edits: Revisa código y diseños',
      'Gates: Establece puntos de control',
      'Exemplars: Muestra con el ejemplo',
      'Teaching: Capacita al equipo',
    ],
  },
  {
    id: 4,
    titulo: 'Alineamiento con Autoridad',
    descripcion: 'Preserva efectividad a través de confianza con liderazgo',
    contenido: 'Tu efectividad depende del capital social con líderes que tienen autoridad organizacional. Mantén este capital comunicando contexto completo y evitando sorpresas.',
    tacticas: [
      'Nunca sorprendas a tu manager',
      'No dejes que te sorprendan',
      'Haz decisiones de calidad reversibles',
      'Aumenta información, reduce decisiones',
    ],
  },
  {
    id: 5,
    titulo: 'Para Liderar, Debes Seguir',
    descripcion: 'Mezcla tu visión con las perspectivas de tus pares',
    contenido: 'Ser un líder técnico efectivo requiere que combines tu visión con la de tus pares. Esto significa estar dispuesto a seguir cuando otros tienen mejor contexto o ideas.',
    aspectos: [
      'Construye sobre las ideas de otros',
      'Reconoce cuando no tienes el mejor contexto',
      'Sé el primer seguidor de buenas ideas',
      'Fortalece propuestas débiles en lugar de rechazarlas',
    ],
  },
  {
    id: 6,
    titulo: 'Aprende a Nunca Estar Equivocado',
    descripcion: 'Comprende puntos de vista, reduce fricción',
    contenido: 'No se trata de tener razón, sino de comprender profundamente todas las perspectivas. Dedica energía a entender viewpoints en lugar de probar que tienes razón.',
    practicas: [
      'Busca entender antes de ser entendido',
      'Pregunta por qué detrás de las posiciones',
      'Reformula desacuerdos como restricciones',
      'Prioriza conservar capital sobre estar en lo correcto',
    ],
  },
  {
    id: 7,
    titulo: 'Crea Espacio para Otros',
    descripcion: 'Fortalece al equipo a través de delegación',
    contenido: 'Tu trabajo es hacer que tu equipo tenga éxito. Esto significa ceder oportunidades de alto perfil a otros, enseñar tus habilidades, y crear oportunidades de crecimiento.',
    formas: [
      'Discute tu trabajo y decisiones',
      'Usa el pronombre "nosotros"',
      'Desafía directamente pero cuida personalmente',
      'Sponsor: crea oportunidades para otros',
    ],
  },
  {
    id: 8,
    titulo: 'Red de Pares',
    descripcion: 'Construye relaciones para validación y feedback honesto',
    contenido: 'Necesitas una red de pares para validar ideas, obtener feedback honesto, y mantener perspectiva. Estas relaciones son fundamentales para tu éxito a largo plazo.',
    beneficios: [
      'Validación de ideas antes de presentarlas',
      'Feedback honesto sobre puntos ciegos',
      'Apoyo durante momentos difíciles',
      'Diferentes perspectivas de la industria',
    ],
  },
];

// GUÍAS (Contenido conciso para slides)
export const guias = [
  {
    categoria: 'Introducción',
    titulo: 'Visión General',
    descripcion: 'Después de alcanzar Senior Software Engineer (5-8 años), tu camino se bifurca: management o excelencia técnica (Staff Engineer).',
    puntosClave: [
      'La transición a Staff Engineer está poco documentada',
      'Rol crítico pero sin mucha guía disponible',
      'Este recurso compila historias y guías de 25+ ingenieros',
    ],
  },
  {
    categoria: 'Introducción',
    titulo: '¿Qué Hacen los Staff Engineers?',
    descripcion: 'Responsabilidades core y actividades diarias',
    puntosClave: [
      'Establecer dirección técnica',
      'Mentoría y patrocinio',
      'Proveer perspectiva de ingeniería a producto/negocios',
      'Explorar direcciones futuras sin liderar proyectos',
    ],
  },
  {
    categoria: 'Introducción',
    titulo: '¿Importa el Título?',
    descripcion: 'La importancia de la designación de Staff',
    puntosClave: [
      'Evita evaluaciones informales de antigüedad',
      'Acceso a toma de decisiones',
      'Incremento de compensación',
      'Credibilidad en la industria',
    ],
  },
  {
    categoria: 'Operando',
    titulo: 'Trabajar en lo que Importa',
    descripcion: 'Estrategias de priorización para trabajo de alto impacto',
    puntosClave: [
      'Evita "snacking" (tareas fáciles pero de bajo impacto)',
      'Termina lo que empiezas',
      'Haz lo que solo tú puedes hacer',
      'Edita el trabajo de otros en lugar de hacerlo todo',
    ],
  },
  {
    categoria: 'Operando',
    titulo: 'Escribir Estrategia de Ingeniería',
    descripcion: 'Crear documentos de dirección técnica',
    puntosClave: [
      'Diagnóstico: ¿Dónde estamos?',
      'Políticas: ¿Cómo decidimos?',
      'Acciones coherentes: ¿Qué hacemos?',
      'Mantén la estrategia viva y actualizada',
    ],
  },
  {
    categoria: 'Operando',
    titulo: 'Gestionar Calidad Técnica',
    descripcion: 'Mantener y mejorar estándares de código',
    puntosClave: [
      'Edits: Revisa y mejora el trabajo existente',
      'Gates: Establece checkpoints de calidad',
      'Exemplars: Modela el comportamiento correcto',
      'Teaching: Comparte conocimiento sistemáticamente',
    ],
  },
  {
    categoria: 'Promoción',
    titulo: 'Paquetes de Promoción',
    descripcion: 'Construir tu caso para la promoción',
    puntosClave: [
      'Documenta tu impacto continuamente',
      'Responde: ¿qué hiciste?, ¿cuál fue el impacto?',
      'Incluye evidencia cuantitativa',
      'Obtén endorsements de stakeholders clave',
    ],
  },
  {
    categoria: 'Promoción',
    titulo: 'Encuentra tu Sponsor',
    descripcion: 'Diferencia entre mentores y sponsors',
    puntosClave: [
      'Mentores: aconsejan y guían',
      'Sponsors: abogan por ti en reuniones privadas',
      'Necesitas ambos para avanzar',
      'Construye la relación siendo visible y efectivo',
    ],
  },
  {
    categoria: 'Promoción',
    titulo: 'Proyectos de Staff',
    descripcion: 'Tipos de proyectos que demuestran impacto Staff',
    puntosClave: [
      'Complejidad técnica significativa',
      'Amplio alcance organizacional',
      'Ambigüedad en el problema',
      'Impacto medible en el negocio',
    ],
  },
  {
    categoria: 'Cambio',
    titulo: 'Decidir Cambiar de Empresa',
    descripcion: 'Cuándo considerar moverte',
    puntosClave: [
      '¿Hay espacio para Staff en tu empresa?',
      '¿Tienes un sponsor fuerte?',
      '¿El liderazgo valora Staff engineers?',
      'A veces cambiar es el camino más rápido',
    ],
  },
  {
    categoria: 'Cambio',
    titulo: 'Encontrar la Empresa Correcta',
    descripcion: 'Qué buscar al cambiar',
    puntosClave: [
      'Tamaño: ¿tienen carrera técnica establecida?',
      'Cultura: ¿valoran la excelencia técnica?',
      'Oportunidad: ¿hay problemas Staff-level?',
      'Apoyo: ¿existen otros Staff engineers?',
    ],
  },
  {
    categoria: 'Recursos',
    titulo: 'Ladder de Carrera Staff',
    descripcion: 'Niveles típicos post-Senior',
    puntosClave: [
      'Staff Engineer (IC5)',
      'Senior Staff / Principal Engineer (IC6)',
      'Distinguished Engineer (IC7)',
      'Fellow (IC8 - muy raro)',
    ],
  },
];

// HISTORIAS (Selección de las más relevantes para slides)
export const historias = [
  {
    nombre: 'Michelle Bu',
    titulo: 'Staff Engineer',
    empresa: 'Stripe',
    foco: 'Infrastructure & Developer Experience',
    leccion: 'El trabajo más importante es a menudo invisible. Mantener las luces encendidas es tan crítico como construir features nuevas.',
    cita: 'La infraestructura es como el plombing. Nadie piensa en ella hasta que se rompe.',
  },
  {
    nombre: 'Keavy McMinn',
    titulo: 'Principal Engineer',
    empresa: 'Fastly',
    foco: 'Distributed Systems',
    leccion: 'La comunicación es tan importante como el código. Tu habilidad para articular problemas complejos determina tu impacto.',
    cita: 'Escribir bien es una habilidad multiplicadora de fuerza para un Staff engineer.',
  },
  {
    nombre: 'Dan Na',
    titulo: 'Staff Engineer',
    empresa: 'Squarespace',
    foco: 'Technical Leadership',
    leccion: 'El título no te hace líder. El liderazgo viene de construir confianza y demostrar buen juicio consistentemente.',
    cita: 'La gente te seguirá cuando confíe en tu juicio, no por tu título.',
  },
  {
    nombre: 'Ritu Vincent',
    titulo: 'Principal Architect',
    empresa: 'Dropbox',
    foco: 'Platform Architecture',
    leccion: 'El trabajo de arquitectura es 20% decisiones técnicas y 80% alineamiento de personas.',
    cita: 'La mejor decisión técnica que nadie ejecuta no tiene valor.',
  },
  {
    nombre: 'Silvia Botros',
    titulo: 'Principal Engineer',
    empresa: 'Twilio SendGrid',
    foco: 'Databases & Infrastructure',
    leccion: 'Los Staff engineers deben ser cómodos con la ambigüedad. Los mejores problemas no tienen respuestas claras.',
    cita: 'Si el problema tuviera una solución obvia, no necesitarías un Staff engineer.',
  },
];

// FAQ
export const preguntasFrecuentes = [
  {
    id: 1,
    pregunta: '¿Cuándo debo apuntar a Staff Engineer?',
    respuesta: 'Cuando tengas 5-8 años de experiencia, impacto demostrado más allá de tu equipo inmediato, y estés listo para asumir responsabilidades de liderazgo técnico sin gestión de personas.',
  },
  {
    id: 2,
    pregunta: '¿Qué diferencia a un Senior de un Staff Engineer?',
    respuesta: 'Los Senior Engineers entregan proyectos complejos. Los Staff Engineers establecen dirección técnica para múltiples equipos, influencian estrategia, y elevan la efectividad de los ingenieros a su alrededor.',
  },
  {
    id: 3,
    pregunta: '¿Necesito ser el mejor ingeniero técnicamente?',
    respuesta: 'No. Si bien la excelencia técnica es importante, el impacto Staff requiere habilidades de comunicación, influencia, juicio estratégico y elevación de otros.',
  },
  {
    id: 4,
    pregunta: '¿Puedo retroceder a IC después de ser Staff?',
    respuesta: 'Sí. Es común (y saludable) tomar proyectos hands-on. Los mejores Staff engineers balancean liderazgo estratégico con ejecución táctica.',
  },
  {
    id: 5,
    pregunta: '¿Todas las empresas tienen Staff engineers?',
    respuesta: 'No. Generalmente aparecen en empresas con 50-100+ ingenieros. Empresas más pequeñas pueden no tener la escala para el rol.',
  },
];

// SOBRE EL LIBRO
export const sobreElLibro = {
  titulo: 'Staff Engineer: Leadership beyond the management track',
  autor: 'Will Larson',
  tagline: 'Liderazgo más allá del track de management',
  proposito: 'Este libro y sitio web recopilan historias y guías de Staff, Principal y Distinguished Engineers para ayudarte a trazar tu propio mapa hacia el rol de Staff Engineer.',
  contextoCarrera: 'Después de 5-8 años como ingeniero, llegas a Senior Engineer. En ese punto tu camino se bifurca: puedes perseguir management de ingeniería o continuar por el camino de excelencia técnica para convertirte en Staff Engineer.',
  objetivos: [
    'Desmitificar el rol de Staff Engineer',
    'Proveer guías prácticas para operar al nivel Staff',
    'Compartir historias reales de diversos ingenieros Staff',
    'Ayudarte a decidir si el camino Staff es para ti',
  ],
  autorBio: 'Will Larson es autor de "Staff Engineer" y "An Elegant Puzzle". Ha sido CTO en Calm y liderazgo técnico en Stripe, Uber y Digg. Escribe en lethain.com sobre liderazgo de ingeniería.',
};
