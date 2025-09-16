const careerDetails = {
  "Medicina": {
    title: "Medicina",
    subtitle: "Ciencias de la Salud",
    description:
      "La medicina es una disciplina dedicada al estudio, diagnóstico, tratamiento y prevención de enfermedades. En Perú, los médicos desempeñan un rol esencial en el sistema de salud nacional, enfrentando desafíos sociales y regionales para mejorar la calidad de vida.",
    workAreas: [
      {
        name: "Hospitales",
        icon: "fa-hospital",
        description:
          "Atención médica especializada en instituciones como MINSA, EsSalud y clínicas privadas",
      },
      {
        name: "Clínicas Privadas",
        icon: "fa-clinic-medical",
        description:
          "Consultas ambulatorias, medicina preventiva y estética",
      },
      {
        name: "Centros de Investigación",
        icon: "fa-microscope",
        description:
          "Estudios clínicos, epidemiológicos y desarrollo de tratamientos",
      },
      {
        name: "Organizaciones Humanitarias",
        icon: "fa-globe",
        description:
          "Atención médica en comunidades rurales y zonas vulnerables",
      },
    ],
    keySkills: [
      {
        skill: "Comunicación empática",
        level: 95,
        description:
          "Capacidad para conectar con pacientes de diversos contextos sociales y culturales",
      },
      {
        skill: "Pensamiento analítico",
        level: 90,
        description:
          "Diagnóstico clínico preciso en entornos con recursos limitados",
      },
      {
        skill: "Resistencia al estrés",
        level: 85,
        description:
          "Manejo de situaciones críticas en emergencias y turnos prolongados",
      },
      {
        skill: "Trabajo en equipo",
        level: 88,
        description:
          "Colaboración con enfermeros, técnicos y especialistas médicos",
      },
    ],
    emotionalProfile: {
      title: "Perfil Emocional Ideal",
      traits: [
        "Personas con alta empatía y sensibilidad hacia el sufrimiento ajeno",
        "Individuos que disfrutan ayudar y marcar una diferencia en la vida de otros",
        "Personalidades resilientes que pueden manejar situaciones emocionalmente intensas",
        "Personas con fuerte sentido de responsabilidad y compromiso ético",
      ],
    },
    curiosFact:
      "¿Sabías que en Perú existen médicos que combinan medicina occidental con saberes ancestrales en comunidades amazónicas, promoviendo la salud intercultural?",
    careerPath: {
      duration: "6-12 años",
      stages: [
        "Licenciatura en Medicina (6 años)",
        "Internado médico (1 año)",
        "SERUMS - Servicio Rural y Urbano Marginal de Salud (1 año)",
        "Especialización - Residentado médico (2-4 años adicionales)",
      ],
    },
    salaryRange: {
      entry: "S/ 3,383 - S/ 6,909 PEN/mes",
      experienced: "S/ 7,000 - S/ 12,238+ PEN/mes",
      note:
        "Según el MTPE, varía por especialidad, experiencia y sector público o privado",
    },
    relatedCareers: [
      "Enfermería",
      "Psicología",
      "Biología",
      "Farmacia y Bioquímica",
      "Terapia Física y Rehabilitación",
    ],
  },
};

careerDetails["Arquitectura"] = {
  title: "Arquitectura",
  subtitle: "Diseño y Construcción",
  description:
    "La arquitectura es una disciplina que combina arte, ciencia y tecnología para diseñar espacios funcionales, estéticos y sostenibles. En Perú, los arquitectos contribuyen al desarrollo urbano, la conservación patrimonial y la innovación en infraestructura.",
  workAreas: [
    {
      name: "Estudios de Arquitectura",
      icon: "fa-drafting-compass",
      description: "Diseño de viviendas, edificios, espacios públicos y privados",
    },
    {
      name: "Constructoras",
      icon: "fa-hard-hat",
      description: "Supervisión de obras, planificación estructural y ejecución técnica",
    },
    {
      name: "Municipalidades y Gobierno",
      icon: "fa-city",
      description: "Gestión urbana, planificación territorial y conservación patrimonial",
    },
    {
      name: "Consultorías Ambientales",
      icon: "fa-leaf",
      description: "Diseño sostenible, eficiencia energética y arquitectura bioclimática",
    }
  ],
  keySkills: [
    {
      skill: "Creatividad espacial",
      level: 95,
      description: "Diseño innovador de espacios funcionales y estéticos",
    },
    {
      skill: "Dominio técnico",
      level: 90,
      description: "Conocimiento de materiales, estructuras y normativas",
    },
    {
      skill: "Pensamiento crítico",
      level: 88,
      description: "Solución de problemas urbanos y estructurales",
    },
    {
      skill: "Gestión de proyectos",
      level: 85,
      description: "Coordinación de equipos, presupuestos y cronogramas",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas con sensibilidad estética y visión espacial",
      "Individuos que disfrutan resolver problemas prácticos y creativos",
      "Personalidades organizadas y detallistas",
      "Personas con interés por el entorno urbano y social"
    ]
  },
  curiosFact:
    "¿Sabías que Perú tiene una de las arquitecturas precolombinas más avanzadas del mundo? Machu Picchu, por ejemplo, fue diseñada con principios antisísmicos que aún sorprenden a los ingenieros modernos.",
  careerPath: {
    duration: "5-7 años",
    stages: [
      "Bachillerato en Arquitectura (5 años)",
      "Prácticas profesionales (6-12 meses)",
      "Colegiatura en el CAP (Colegio de Arquitectos del Perú)",
      "Maestría o especialización opcional (1-2 años)"
    ]
  },
  salaryRange: {
    entry: "S/ 1,929 - S/ 2,583 PEN/mes",
    experienced: "S/ 3,500 - S/ 5,200+ PEN/mes",
    note:
      "Según EstudiaPerú, el salario varía por experiencia, especialización y tipo de proyecto"
  },
  relatedCareers: [
    "Ingeniería Civil",
    "Diseño Profesional de Interiores",
    "Ingeniería Ambiental",
    "Ingeniería Industrial"
  ]
};

careerDetails["Matemáticas Aplicadas"] = {
  title: "Matemáticas Aplicadas",
  subtitle: "Ciencias Exactas y Tecnología",
  description:
    "Las Matemáticas Aplicadas son una disciplina que utiliza herramientas matemáticas para resolver problemas reales en áreas como economía, ingeniería, informática, biología y más. En Perú, esta carrera forma profesionales capaces de modelar, analizar y optimizar sistemas complejos en diversos sectores.",
  workAreas: [
    {
      name: "Empresas Financieras",
      icon: "fa-chart-line",
      description: "Modelos estadísticos, análisis de riesgo y proyecciones económicas",
    },
    {
      name: "Industria Tecnológica",
      icon: "fa-microchip",
      description: "Algoritmos, inteligencia artificial, simulaciones y optimización",
    },
    {
      name: "Investigación Científica",
      icon: "fa-flask",
      description: "Modelado matemático en física, biología, química y ciencias sociales",
    },
    {
      name: "Gobierno y ONGs",
      icon: "fa-university",
      description: "Análisis de datos para políticas públicas, salud y educación",
    }
  ],
  keySkills: [
    {
      skill: "Modelado matemático",
      level: 95,
      description: "Construcción de modelos para representar fenómenos reales",
    },
    {
      skill: "Análisis estadístico",
      level: 90,
      description: "Interpretación de datos y toma de decisiones basada en evidencia",
    },
    {
      skill: "Programación científica",
      level: 88,
      description: "Uso de lenguajes como Python, R o MATLAB para resolver problemas numéricos",
    },
    {
      skill: "Resolución de problemas",
      level: 92,
      description: "Aplicación de lógica y creatividad para encontrar soluciones eficientes",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas con pensamiento lógico y curiosidad científica",
      "Individuos que disfrutan resolver problemas complejos",
      "Personalidades persistentes y metódicas",
      "Personas con interés por la tecnología y el impacto social de los datos"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, los matemáticos aplicados colaboran en proyectos de predicción de sismos, optimización de redes de transporte y análisis de datos para combatir enfermedades como el dengue y la anemia infantil?",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Matemáticas Aplicadas (5 años)",
      "Prácticas profesionales en empresas o centros de investigación",
      "Colegiatura opcional en el Colegio de Matemáticos del Perú",
      "Maestría o especialización en áreas como Data Science, Finanzas o Ingeniería"
    ]
  },
  salaryRange: {
    entry: "S/ 1,600 - S/ 3,500 PEN/mes",
    experienced: "S/ 4,000 - S/ 7,000+ PEN/mes",
    note:
      "Según EstudiaPerú, el salario varía por sector, especialización y dominio de herramientas tecnológicas"
  },
  relatedCareers: [
    "Ingeniería de Sistemas de Información",
    "Economía y Finanzas",
    "Física",
    "Ciencias de la Computación"
  ]
};

careerDetails["Ingeniería (Todas las Especialidades)"] = {
  title: "Ingeniería",
  subtitle: "Tecnología, Ciencia y Desarrollo",
  description:
    "La ingeniería es una disciplina que aplica conocimientos científicos y técnicos para diseñar, construir y optimizar soluciones que mejoran la vida cotidiana. En Perú, las especialidades de ingeniería abarcan desde infraestructura y energía hasta software, minería y biomedicina.",
  workAreas: [
    {
      name: "Empresas Industriales",
      icon: "fa-industry",
      description: "Producción, automatización, mantenimiento y control de calidad",
    },
    {
      name: "Tecnología y Software",
      icon: "fa-code",
      description: "Desarrollo de sistemas, inteligencia artificial y ciberseguridad",
    },
    {
      name: "Construcción e Infraestructura",
      icon: "fa-building",
      description: "Diseño estructural, obras civiles y gestión de proyectos",
    },
    {
      name: "Energía y Medio Ambiente",
      icon: "fa-solar-panel",
      description: "Ingeniería ambiental, energías renovables y sostenibilidad",
    }
  ],
  keySkills: [
    {
      skill: "Resolución de problemas",
      level: 92,
      description: "Capacidad para diseñar soluciones eficientes y seguras",
    },
    {
      skill: "Pensamiento lógico",
      level: 90,
      description: "Aplicación de principios científicos y matemáticos",
    },
    {
      skill: "Gestión de proyectos",
      level: 88,
      description: "Planificación, liderazgo y control de recursos",
    },
    {
      skill: "Adaptabilidad tecnológica",
      level: 85,
      description: "Dominio de herramientas digitales y nuevas tecnologías",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas con curiosidad técnica y enfoque práctico",
      "Individuos que disfrutan construir, analizar y mejorar sistemas",
      "Personalidades organizadas y orientadas a resultados",
      "Personas con compromiso ético y responsabilidad social"
    ]
  },
  curiosFact:
    "¿Sabías que Perú tiene más de 25 especialidades de ingeniería reconocidas oficialmente, y que la UNI lidera en formación de ingenieros en Latinoamérica? Además, hay ingenieros peruanos trabajando en proyectos aeroespaciales, energías limpias y ciudades inteligentes.",
  careerPath: {
    duration: "5-7 años",
    stages: [
      "Bachillerato en Ingeniería (5 años)",
      "Prácticas profesionales (6-12 meses)",
      "Colegiatura en el CIP (Colegio de Ingenieros del Perú)",
      "Maestría o especialización opcional (1-2 años)"
    ]
  },
  salaryRange: {
    entry: "S/ 2,500 - S/ 4,500 PEN/mes",
    experienced: "S/ 6,000 - S/ 18,000+ PEN/mes",
    note:
      "Según CAPPES y La República, varía por especialidad, experiencia y sector (privado, público o internacional)"
  },
  relatedCareers: [
    "Matemáticas Aplicadas",
    "Ingeniería Civil",
    "Ingeniería de Gestión Minera",
    "Ingeniería de Sistemas de Información",
    "Ingeniería Electrónica",
    "Ingeniería Industrial",
    "Ingeniería Mecatrónica",
    "Ingeniería Ambiental",
    "Ingeniería de Inteligencia Artificial",
    "Ingeniería de Software"
  ]
};

careerDetails["Investigación Científica"] = {
  title: "Investigación Científica",
  subtitle: "Ciencia, Tecnología e Innovación",
  description:
    "La investigación científica es una disciplina dedicada a generar conocimiento nuevo mediante métodos sistemáticos, observación rigurosa y análisis crítico. En Perú, esta carrera impulsa el desarrollo nacional en salud, medio ambiente, tecnología, educación y más.",
  workAreas: [
    {
      name: "Universidades y Centros Académicos",
      icon: "fa-university",
      description: "Producción científica, docencia investigadora y formación de nuevos investigadores",
    },
    {
      name: "Institutos de Investigación",
      icon: "fa-flask",
      description: "Estudios especializados en salud, biotecnología, física, ciencias sociales y ambientales",
    },
    {
      name: "Sector Público",
      icon: "fa-landmark",
      description: "Diseño de políticas basadas en evidencia, evaluación de programas y análisis estadístico",
    },
    {
      name: "Empresas e Innovación",
      icon: "fa-lightbulb",
      description: "Desarrollo de productos, patentes, análisis de mercado y transferencia tecnológica",
    }
  ],
  keySkills: [
    {
      skill: "Razonamiento crítico",
      level: 95,
      description: "Capacidad para formular hipótesis y evaluar resultados con objetividad",
    },
    {
      skill: "Redacción científica",
      level: 90,
      description: "Comunicación clara de hallazgos en artículos, informes y congresos",
    },
    {
      skill: "Manejo de datos",
      level: 88,
      description: "Uso de herramientas estadísticas y software especializado como SPSS, R o Python",
    },
    {
      skill: "Curiosidad intelectual",
      level: 92,
      description: "Interés constante por descubrir, explorar y cuestionar fenómenos complejos",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas con pensamiento independiente y enfoque analítico",
      "Individuos persistentes ante la incertidumbre y el error",
      "Personalidades metódicas y detallistas",
      "Personas con pasión por el conocimiento y el impacto social"
    ]
  },
  curiosFact:
    "¿Sabías que Perú ha incrementado su producción científica en más de 30% desde 2020, y que universidades como PUCP, UNMSM y UCV lideran en publicaciones indexadas según el Ranking SCImago 2025?",
  careerPath: {
    duration: "5-8 años",
    stages: [
      "Licenciatura en Ciencias (Biología, Física, Química, Psicología, etc.)",
      "Maestría en Investigación Científica o Ciencia Aplicada (2 años)",
      "Doctorado en áreas específicas (3-4 años)",
      "Estancias postdoctorales o especializaciones internacionales"
    ]
  },
  salaryRange: {
    entry: "S/ 2,500 - S/ 4,000 PEN/mes",
    experienced: "S/ 5,000 - S/ 10,000+ PEN/mes",
    note:
      "Según Concytec y universidades líderes, el ingreso varía por área, grado académico y tipo de institución"
  },
  relatedCareers: [
    "Biología",
    "Física",
    "Química",
    "Biotecnología"
  ]
};

careerDetails["Ingeniería de Software"] = {
  title: "Ingeniería de Software",
  subtitle: "Tecnologías de la Información",
  description:
    "El desarrollo de software es una disciplina que se enfoca en diseñar, construir y mantener aplicaciones digitales que resuelven problemas reales. En Perú, esta carrera es una de las más demandadas por empresas de todos los sectores, impulsada por la transformación digital y el crecimiento de startups tecnológicas.",
  workAreas: [
    {
      name: "Empresas Tecnológicas",
      icon: "fa-laptop-code",
      description: "Desarrollo de aplicaciones web, móviles y sistemas empresariales",
    },
    {
      name: "Startups y Emprendimientos",
      icon: "fa-rocket",
      description: "Innovación digital, prototipado rápido y escalabilidad de productos",
    },
    {
      name: "Corporaciones Multisectoriales",
      icon: "fa-network-wired",
      description: "Automatización de procesos, integración de sistemas y análisis de datos",
    },
    {
      name: "Consultorías y Freelance",
      icon: "fa-user-cog",
      description: "Servicios personalizados, mantenimiento de software y soluciones a medida",
    }
  ],
  keySkills: [
    {
      skill: "Programación",
      level: 95,
      description: "Dominio de lenguajes como JavaScript, Python, Java, C# y frameworks modernos",
    },
    {
      skill: "Pensamiento lógico",
      level: 90,
      description: "Diseño de algoritmos eficientes y resolución de problemas complejos",
    },
    {
      skill: "Trabajo colaborativo",
      level: 88,
      description: "Uso de metodologías ágiles como Scrum y herramientas como Git",
    },
    {
      skill: "Adaptación tecnológica",
      level: 92,
      description: "Aprendizaje continuo de nuevas librerías, APIs y tendencias como IA y DevOps",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas curiosas y autodidactas",
      "Individuos que disfrutan construir soluciones digitales desde cero",
      "Personalidades persistentes ante errores y desafíos técnicos",
      "Personas con mentalidad abierta y capacidad de trabajo en equipo"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, el desarrollo de software es una de las carreras con mayor empleabilidad y crecimiento? Según ProInnóvate, el sector tecnológico ha crecido entre 50% y 60% en los últimos años.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería de Software o Sistemas (5 años)",
      "Prácticas profesionales en empresas tecnológicas",
      "Certificaciones opcionales (AWS, Azure, Scrum, etc.)",
      "Maestría o especialización en áreas como IA, UX o Ciberseguridad"
    ]
  },
  salaryRange: {
    entry: "S/ 2,500 - S/ 4,500 PEN/mes",
    experienced: "S/ 6,000 - S/ 12,000+ PEN/mes",
    note:
      "Según UNIR Perú y La República, el salario varía por experiencia, especialización y tipo de empresa"
  },
  relatedCareers: [
    "Ciencias de la Computación",
    "Ciberseguridad",
    "Ingeniería de Inteligencia Artificial",
    "Ingeniería de Sistemas de Información"
  ]
};

careerDetails["Biotecnología"] = {
  title: "Biotecnología",
  subtitle: "Ciencia, Tecnología y Medio Ambiente",
  description:
    "La biotecnología es una disciplina que combina la biología, la química y la ingeniería para desarrollar soluciones innovadoras en salud, agricultura, medio ambiente y energía. En Perú, esta carrera está en crecimiento y se enfoca en el uso de organismos vivos para mejorar procesos industriales y crear productos sostenibles.",
  workAreas: [
    {
      name: "Industria Farmacéutica",
      icon: "fa-pills",
      description: "Desarrollo de medicamentos, vacunas y terapias génicas",
    },
    {
      name: "Agroindustria",
      icon: "fa-seedling",
      description: "Mejora genética de cultivos, biofertilizantes y control biológico",
    },
    {
      name: "Medio Ambiente",
      icon: "fa-recycle",
      description: "Tratamiento de residuos, bioremediación y conservación ecológica",
    },
    {
      name: "Centros de Investigación",
      icon: "fa-vial",
      description: "Estudios en biología molecular, ingeniería genética y bioprocesos",
    }
  ],
  keySkills: [
    {
      skill: "Biología molecular",
      level: 95,
      description: "Manipulación de ADN, ARN y proteínas para aplicaciones biotecnológicas",
    },
    {
      skill: "Análisis de laboratorio",
      level: 90,
      description: "Uso de técnicas como PCR, electroforesis y cultivo celular",
    },
    {
      skill: "Pensamiento interdisciplinario",
      level: 88,
      description: "Integración de conocimientos científicos y tecnológicos",
    },
    {
      skill: "Innovación sostenible",
      level: 85,
      description: "Desarrollo de soluciones que minimizan el impacto ambiental",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas curiosas y apasionadas por la ciencia",
      "Individuos comprometidos con el bienestar humano y ambiental",
      "Personalidades metódicas y pacientes",
      "Personas con visión de futuro y ética profesional"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, la biotecnología se aplica para mejorar cultivos como la papa nativa y combatir enfermedades como la anemia infantil mediante alimentos funcionales? Además, se desarrollan bioinsumos para reemplazar pesticidas químicos.",
  careerPath: {
    duration: "5-7 años",
    stages: [
      "Bachillerato en Ingeniería en Biotecnología o Ciencias Biológicas (5 años)",
      "Prácticas profesionales en laboratorios o industrias",
      "Colegiatura opcional en el Colegio de Biólogos del Perú",
      "Maestría o especialización en bioprocesos, genética o bioinformática (1-2 años)"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 - S/ 3,000 PEN/mes",
    experienced: "S/ 3,500 - S/ 6,500+ PEN/mes",
    note:
      "Según EstudiaPerú y Concytec, el salario varía por sector (farmacéutico, agrícola, ambiental) y nivel académico"
  },
  relatedCareers: [
    "Biología",
    "Ingeniería Ambiental",
    "Medicina"
  ]
};

careerDetails["Física"] = {
  title: "Física",
  subtitle: "Ciencias Naturales y Tecnología",
  description:
    "La física es la ciencia que estudia los fenómenos naturales desde sus principios fundamentales, como el movimiento, la energía, la materia y el universo. En Perú, los físicos contribuyen en investigación, docencia, tecnología, energía, salud y medio ambiente, con aplicaciones que van desde la física médica hasta la astrofísica.",
  workAreas: [
    {
      name: "Centros de Investigación",
      icon: "fa-atom",
      description: "Estudios en física teórica, experimental, nuclear, cuántica y astrofísica",
    },
    {
      name: "Universidades",
      icon: "fa-chalkboard-teacher",
      description: "Docencia en ciencias básicas, investigación académica y formación de nuevos científicos",
    },
    {
      name: "Industria Tecnológica",
      icon: "fa-cogs",
      description: "Desarrollo de sensores, óptica, simulaciones y control de procesos físicos",
    },
    {
      name: "Sector Salud",
      icon: "fa-heartbeat",
      description: "Aplicaciones en radiología, medicina nuclear y física médica",
    }
  ],
  keySkills: [
    {
      skill: "Razonamiento lógico",
      level: 95,
      description: "Capacidad para analizar fenómenos complejos y formular modelos matemáticos",
    },
    {
      skill: "Matemática avanzada",
      level: 92,
      description: "Uso de cálculo, álgebra, estadística y ecuaciones diferenciales",
    },
    {
      skill: "Experimentación científica",
      level: 88,
      description: "Diseño y ejecución de experimentos con precisión y rigor",
    },
    {
      skill: "Computación científica",
      level: 85,
      description: "Simulación de sistemas físicos con software especializado como Python, MATLAB o Fortran",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas curiosas y con pensamiento abstracto",
      "Individuos persistentes ante problemas complejos",
      "Personalidades analíticas y metódicas",
      "Personas con pasión por descubrir cómo funciona el universo"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, físicos de la PUCP y la UNI colaboran en proyectos internacionales como el CERN y en investigaciones sobre física de partículas, óptica cuántica y energía solar? Además, la física médica está creciendo en hospitales como el INEN.",
  careerPath: {
    duration: "5-8 años",
    stages: [
      "Bachillerato en Física (5 años)",
      "Prácticas en laboratorios o centros de investigación",
      "Maestría en Física Aplicada, Física Médica o Astrofísica (2 años)",
      "Doctorado opcional en física teórica o experimental (3-4 años)"
    ]
  },
  salaryRange: {
    entry: "S/ 2,000 - S/ 3,500 PEN/mes",
    experienced: "S/ 4,500 - S/ 8,000+ PEN/mes",
    note:
      "Según PUCP y MTPE, el salario varía por especialización, sector (académico, salud, industria) y grado académico"
  },
  relatedCareers: [
    "Matemáticas Aplicadas",
    "Ingeniería Electrónica",
    "Ciencias de la Computación"
  ]
};

careerDetails["Química"] = {
  title: "Química",
  subtitle: "Ciencias Naturales y Tecnología",
  description:
    "La química es la ciencia que estudia la composición, estructura y transformación de la materia. En Perú, esta carrera tiene alta demanda laboral en sectores como farmacéutica, minería, agroindustria, medio ambiente y educación, aunque sigue siendo poco elegida por los jóvenes.",
  workAreas: [
    {
      name: "Industria Farmacéutica",
      icon: "fa-pills",
      description: "Desarrollo de medicamentos, control de calidad y procesos químicos",
    },
    {
      name: "Minería y Metalurgia",
      icon: "fa-mountain",
      description: "Análisis de materiales, tratamiento de minerales y procesos extractivos",
    },
    {
      name: "Agroindustria",
      icon: "fa-seedling",
      description: "Formulación de fertilizantes, pesticidas y productos alimentarios",
    },
    {
      name: "Medio Ambiente",
      icon: "fa-leaf",
      description: "Monitoreo de contaminantes, biotecnología ambiental y gestión de residuos",
    }
  ],
  keySkills: [
    {
      skill: "Análisis químico",
      level: 95,
      description: "Identificación y cuantificación de compuestos en laboratorio",
    },
    {
      skill: "Razonamiento lógico",
      level: 90,
      description: "Interpretación de reacciones, fórmulas y procesos químicos",
    },
    {
      skill: "Precisión experimental",
      level: 88,
      description: "Ejecutar procedimientos con rigurosidad y control de variables",
    },
    {
      skill: "Aplicación industrial",
      level: 85,
      description: "Adaptar conocimientos químicos a procesos productivos y sostenibles",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas metódicas y detallistas",
      "Individuos con curiosidad científica y capacidad de observación",
      "Personalidades pacientes y persistentes",
      "Personas comprometidas con la seguridad y el impacto ambiental"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, la carrera de Química ocupa el puesto 11 entre las más demandadas laboralmente, con más de 1,100 vacantes disponibles en 2025? Sin embargo, en universidades como la UNI y la UNMSM, menos de 50 postulantes la eligen cada año.",
  careerPath: {
    duration: "5-7 años",
    stages: [
      "Bachillerato en Química (5 años)",
      "Prácticas profesionales en laboratorios o industrias",
      "Colegiatura en el Colegio de Químicos del Perú",
      "Maestría o especialización en química analítica, ambiental, farmacéutica o industrial (1-2 años)"
    ]
  },
  salaryRange: {
    entry: "S/ 1,488 - S/ 3,084 PEN/mes",
    experienced: "S/ 5,280 - S/ 7,262+ PEN/mes",
    note:
      "Según el MTPE y universidades nacionales, el salario varía por sector, experiencia y especialización"
  },
  relatedCareers: [
    "Biología",
    "Farmacia y Bioquímica",
    "Ingeniería Ambiental"
  ]
};

careerDetails["Diseño Gráfico y Multimedia"] = {
  title: "Diseño Gráfico y Multimedia",
  subtitle: "Comunicación Visual y Tecnología",
  description:
    "La carrera de Diseño Gráfico y Multimedia forma profesionales capaces de comunicar ideas, productos y servicios mediante recursos visuales, digitales y audiovisuales. En Perú, esta disciplina combina creatividad, tecnología y estrategia para generar experiencias visuales impactantes en medios físicos y digitales.",
  workAreas: [
    {
      name: "Agencias de Publicidad",
      icon: "fa-bullhorn",
      description: "Diseño de campañas gráficas, branding y piezas promocionales",
    },
    {
      name: "Empresas de Medios Digitales",
      icon: "fa-tv",
      description: "Producción de contenido multimedia, animación y diseño audiovisual",
    },
    {
      name: "Startups y Marketing Digital",
      icon: "fa-chart-pie",
      description: "Diseño de interfaces, redes sociales, UX/UI y comunicación visual",
    },
    {
      name: "Editoriales y Producción Impresa",
      icon: "fa-book",
      description: "Diseño de revistas, libros, empaques y material gráfico institucional",
    }
  ],
  keySkills: [
    {
      skill: "Creatividad visual",
      level: 95,
      description: "Capacidad para generar conceptos gráficos originales y funcionales",
    },
    {
      skill: "Dominio de software",
      level: 92,
      description: "Manejo de herramientas como Adobe Photoshop, Illustrator, After Effects y Figma",
    },
    {
      skill: "Comunicación visual",
      level: 88,
      description: "Transmitir mensajes claros y atractivos mediante recursos gráficos",
    },
    {
      skill: "Adaptabilidad tecnológica",
      level: 85,
      description: "Integración de nuevas plataformas, formatos y tendencias digitales",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas sensibles al color, forma y composición",
      "Individuos con iniciativa y pensamiento creativo",
      "Personalidades curiosas y abiertas al cambio",
      "Personas con empatía hacia el usuario y enfoque comunicacional"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, el diseño gráfico es una de las carreras más versátiles? Muchos egresados trabajan como freelancers, emprenden estudios creativos o colaboran en proyectos internacionales desde casa gracias al auge del trabajo remoto.",
  careerPath: {
    duration: "3-5 años",
    stages: [
      "Técnico en Diseño Gráfico y Multimedia (3 años)",
      "Bachillerato en Diseño Gráfico o Comunicación Visual (5 años)",
      "Especialización en UX/UI, Motion Graphics o Branding (1-2 años)",
      "Certificaciones en software y plataformas digitales"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 - S/ 2,500 PEN/mes",
    experienced: "S/ 3,500 - S/ 6,000+ PEN/mes",
    note:
      "Según EstudiaPerú y el Instituto del Sur, el ingreso varía por experiencia, especialización y tipo de cliente o empresa"
  },
  relatedCareers: [
    "Publicidad y Marketing Creativo",
    "Comunicación Audiovisual",
    "Marketing y Ventas"
  ]
};

careerDetails["Bellas Artes"] = {
  title: "Bellas Artes",
  subtitle: "Arte, Cultura y Creatividad",
  description:
    "La carrera de Bellas Artes forma profesionales en disciplinas como pintura, escultura, grabado, música, danza, teatro y conservación patrimonial. En Perú, esta formación está orientada al desarrollo artístico, cultural y educativo, con énfasis en la expresión creativa y la preservación del patrimonio.",
  workAreas: [
    {
      name: "Instituciones Culturales",
      icon: "fa-landmark",
      description: "Museos, centros culturales y galerías de arte para gestión y curaduría",
    },
    {
      name: "Educación Artística",
      icon: "fa-chalkboard",
      description: "Docencia en escuelas, universidades y programas de formación artística",
    },
    {
      name: "Producción Creativa",
      icon: "fa-paint-brush",
      description: "Creación de obras visuales, escénicas y musicales para medios físicos y digitales",
    },
    {
      name: "Conservación y Restauración",
      icon: "fa-tools",
      description: "Preservación de bienes culturales, restauración de obras y patrimonio histórico",
    }
  ],
  keySkills: [
    {
      skill: "Expresión artística",
      level: 95,
      description: "Dominio de técnicas visuales, escénicas o musicales para comunicar ideas",
    },
    {
      skill: "Sensibilidad estética",
      level: 90,
      description: "Capacidad para apreciar y crear obras con valor simbólico y cultural",
    },
    {
      skill: "Gestión cultural",
      level: 85,
      description: "Organización de proyectos artísticos y difusión del arte en la sociedad",
    },
    {
      skill: "Disciplina técnica",
      level: 88,
      description: "Rigor en el uso de materiales, procesos y métodos artísticos",
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas sensibles, creativas y expresivas",
      "Individuos con pasión por el arte y la cultura",
      "Personalidades perseverantes y comprometidas con su obra",
      "Personas con vocación educativa y social"
    ]
  },
  curiosFact:
    "¿Sabías que la Escuela Nacional Superior Autónoma de Bellas Artes del Perú (ENSABAP), fundada en 1919, es una de las instituciones más emblemáticas en formación artística de Latinoamérica? Allí se imparten carreras como pintura, escultura, grabado y conservación patrimonial.",
  careerPath: {
    duration: "4-6 años",
    stages: [
      "Licenciatura en Bellas Artes (4-5 años)",
      "Especialización en disciplinas como pintura, escultura, música o danza",
      "Prácticas profesionales en instituciones culturales o educativas",
      "Maestría en Historia del Arte, Curaduría o Educación Artística (opcional)"
    ]
  },
  salaryRange: {
    entry: "S/ 930 - S/ 2,000 PEN/mes",
    experienced: "S/ 2,500 - S/ 5,000+ PEN/mes",
    note:
      "Según EstudiaPerú y ENSABAP, el ingreso varía por disciplina, tipo de empleo (docente, artista, gestor) y visibilidad profesional"
  },
  relatedCareers: [
    "Diseño Gráfico y Multimedia",
    "Música",
    "Comunicación Audiovisual",
    "Comunicación y Fotografía"
  ]
};

careerDetails["Comunicación Audiovisual"] = {
  title: "Comunicación Audiovisual",
  subtitle: "Medios, Narrativa y Tecnología",
  description:
    "La carrera de Comunicación Audiovisual forma profesionales capaces de crear, producir y gestionar contenidos visuales y sonoros para medios digitales, cinematográficos, publicitarios y educativos. En Perú, esta disciplina se ha convertido en una herramienta clave para conectar audiencias en la era del streaming, redes sociales y narrativas transmedia.",
  workAreas: [
    {
      name: "Productoras Audiovisuales",
      icon: "fa-video",
      description: "Creación de cortometrajes, documentales, series y contenido digital",
    },
    {
      name: "Agencias de Publicidad",
      icon: "fa-bullhorn",
      description: "Campañas multimedia, spots publicitarios y contenido para redes sociales",
    },
    {
      name: "Medios de Comunicación",
      icon: "fa-broadcast-tower",
      description: "Producción televisiva, radiofónica y plataformas de streaming",
    },
    {
      name: "Empresas y Startups",
      icon: "fa-laptop",
      description: "Gestión de imagen corporativa, comunicación interna y marketing audiovisual",
    }
  ],
  keySkills: [
    {
      skill: "Narrativa visual",
      level: 95,
      description: "Capacidad para contar historias impactantes mediante imagen y sonido",
    },
    {
      skill: "Edición y postproducción",
      level: 90,
      description: "Dominio de software como Premiere, After Effects, DaVinci Resolve",
    },
    {
      skill: "Dirección de proyectos",
      level: 88,
      description: "Planificación, liderazgo creativo y gestión de equipos técnicos",
    },
    {
      skill: "Adaptación digital",
      level: 85,
      description: "Uso de plataformas como TikTok, YouTube, Instagram y narrativas transmedia"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas creativas y expresivas",
      "Individuos con sensibilidad estética y capacidad de observación",
      "Personalidades proactivas y colaborativas",
      "Personas apasionadas por el lenguaje audiovisual y la innovación digital"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, proyectos como RORO NETWORK, NO SOMOS TV y HABLA GOOD están revolucionando la producción audiovisual independiente, y que universidades como UCAL y UTP ofrecen formación especializada en cine, transmedia y producción digital?",
  careerPath: {
    duration: "3-5 años",
    stages: [
      "Técnico en Comunicación Audiovisual (3 años)",
      "Bachillerato en Comunicación Audiovisual y Cine (5 años)",
      "Especialización en dirección, guion, edición o producción digital",
      "Certificaciones en software y plataformas audiovisuales"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 - S/ 2,500 PEN/mes",
    experienced: "S/ 3,500 - S/ 6,500+ PEN/mes",
    note:
      "Según EstudiaPerú y el portal Ponte en Carrera, el ingreso varía por rol, experiencia y tipo de medio"
  },
  relatedCareers: [
    "Diseño Gráfico y Multimedia",
    "Comunicación y Periodismo",
    "Comunicación y Fotografía",
    "Marketing y Ventas"
  ]
};

careerDetails["Diseño de Moda"] = {
  title: "Diseño de Moda",
  subtitle: "Creatividad, Estilo y Gestión",
  description:
    "La carrera de Diseño de Moda forma profesionales capaces de crear colecciones innovadoras, funcionales y sostenibles. En Perú, esta disciplina combina creatividad, técnica y visión empresarial para destacar en el mundo del retail, la confección, el diseño independiente y la moda sostenible.",
  workAreas: [
    {
      name: "Retail y Confección",
      icon: "fa-store",
      description: "Diseño de prendas comerciales, gestión de producción y control de calidad",
    },
    {
      name: "Diseño Independiente",
      icon: "fa-scissors",
      description: "Creación de marcas propias, colecciones exclusivas y moda personalizada",
    },
    {
      name: "Moda Sostenible",
      icon: "fa-leaf",
      description: "Diseño con enfoque ecológico, reciclaje textil y responsabilidad social",
    },
    {
      name: "Producción Audiovisual y Pasarelas",
      icon: "fa-camera",
      description: "Dirección de arte, estilismo, desfiles y campañas visuales"
    }
  ],
  keySkills: [
    {
      skill: "Creatividad aplicada",
      level: 95,
      description: "Transformar ideas en prendas funcionales y estéticamente atractivas",
    },
    {
      skill: "Confección técnica",
      level: 90,
      description: "Dominio de patronaje, costura industrial y acabados profesionales",
    },
    {
      skill: "Gestión de marca",
      level: 88,
      description: "Desarrollo de identidad visual, posicionamiento y estrategia comercial",
    },
    {
      skill: "Adaptación a tendencias",
      level: 85,
      description: "Interpretación de estilos globales y comportamiento del consumidor"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas creativas y sensibles al estilo",
      "Individuos con iniciativa y visión emprendedora",
      "Personalidades detallistas y perfeccionistas",
      "Personas comprometidas con la innovación y la sostenibilidad"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, instituciones como Toulouse Lautrec y CEAM ofrecen laboratorios de confección con tecnología industrial y espacios como CreatiSpace para fabricación digital? Además, los estudiantes presentan sus colecciones en pasarelas reales como el Fashion Balcon Show.",
  careerPath: {
    duration: "3-5 años",
    stages: [
      "Técnico en Diseño de Moda (3 años)",
      "Bachillerato en Diseño y Gestión de la Moda (5 años)",
      "Especialización en moda sostenible, alta costura o dirección creativa",
      "Certificaciones en software como Audaces, Adobe Illustrator y CLO 3D"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 - S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 - S/ 6,500+ PEN/mes",
    note:
      "Según Toulouse Lautrec y CEAM, el ingreso varía por tipo de marca, experiencia y visibilidad profesional"
  },
  relatedCareers: [
    "Diseño Gráfico y Multimedia",
    "Bellas Artes",
    "Diseño Profesional de Interiores",
    "Comunicación Audiovisual"
  ]
};

careerDetails["Música"] = {
  title: "Música",
  subtitle: "Arte, Cultura y Producción",
  description:
    "La carrera de Música forma profesionales capaces de componer, interpretar, producir y enseñar obras musicales en diversos géneros y formatos. En Perú, esta disciplina ha ganado reconocimiento como motor cultural y económico, con oportunidades en la industria creativa, la educación y la investigación musical.",
  workAreas: [
    {
      name: "Industria Musical",
      icon: "fa-music",
      description: "Producción, grabación, composición y distribución de música comercial",
    },
    {
      name: "Educación Artística",
      icon: "fa-chalkboard-teacher",
      description: "Docencia en escuelas, conservatorios y programas de formación musical",
    },
    {
      name: "Medios Audiovisuales",
      icon: "fa-film",
      description: "Creación de bandas sonoras para cine, televisión, videojuegos y teatro",
    },
    {
      name: "Gestión Cultural",
      icon: "fa-landmark",
      description: "Organización de conciertos, festivales, proyectos comunitarios y difusión musical"
    }
  ],
  keySkills: [
    {
      skill: "Interpretación musical",
      level: 95,
      description: "Dominio técnico y expresivo de instrumentos o voz",
    },
    {
      skill: "Composición y arreglos",
      level: 90,
      description: "Creación de obras originales y adaptación de piezas musicales",
    },
    {
      skill: "Producción sonora",
      level: 88,
      description: "Uso de software como Logic Pro, Ableton Live, Pro Tools y FL Studio",
    },
    {
      skill: "Sensibilidad artística",
      level: 92,
      description: "Capacidad para transmitir emociones y conectar con el público"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas sensibles y expresivas",
      "Individuos con oído agudo y pasión por la música",
      "Personalidades perseverantes y disciplinadas",
      "Personas con vocación artística y compromiso cultural"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, el Congreso de la Industria de la Música (CIMP 2025) reunió a artistas como Tony Succar, Daniela Darcourt y Christian Yaipén para debatir sobre el impacto económico y cultural de la música nacional? Este evento marcó un hito en la profesionalización del sector musical.",
  careerPath: {
    duration: "3-6 años",
    stages: [
      "Técnico en Música (3 años)",
      "Licenciatura en Música o Educación Musical (5-6 años)",
      "Especialización en composición, producción, dirección o musicología",
      "Certificaciones en software, teoría musical o interpretación avanzada"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 - S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 - S/ 6,000+ PEN/mes",
    note:
      "Según EstudiaPerú y el portal Ponte en Carrera, el ingreso varía por especialidad, visibilidad artística y tipo de contrato"
  },
  relatedCareers: [
    "Comunicación Audiovisual",
    "Bellas Artes",
    "Diseño Gráfico y Multimedia"
  ]
};

careerDetails["Literatura y Escritura"] = {
  title: "Literatura y Escritura",
  subtitle: "Lenguaje, Cultura y Creatividad",
  description:
    "La carrera de Artes, Literatura y Escritura forma profesionales capaces de analizar, crear y difundir obras literarias y textos artísticos. En Perú, esta disciplina promueve la reflexión crítica, la preservación cultural y la producción creativa en medios impresos, digitales y escénicos.",
  workAreas: [
    {
      name: "Editoriales y Medios Escritos",
      icon: "fa-book",
      description: "Redacción, corrección de estilo, edición y publicación de libros y revistas",
    },
    {
      name: "Educación y Docencia",
      icon: "fa-chalkboard-teacher",
      description: "Enseñanza de literatura, escritura creativa y análisis textual en colegios y universidades",
    },
    {
      name: "Gestión Cultural",
      icon: "fa-landmark",
      description: "Organización de ferias del libro, talleres literarios y proyectos de promoción lectora",
    },
    {
      name: "Producción Audiovisual y Dramaturgia",
      icon: "fa-feather-alt",
      description: "Guion para cine, teatro, televisión y narrativas transmedia"
    }
  ],
  keySkills: [
    {
      skill: "Redacción creativa",
      level: 95,
      description: "Capacidad para construir textos literarios y narrativos con estilo propio",
    },
    {
      skill: "Análisis crítico",
      level: 90,
      description: "Interpretación profunda de obras, contextos y discursos culturales",
    },
    {
      skill: "Dominio del lenguaje",
      level: 88,
      description: "Uso preciso y expresivo del idioma en distintos registros y géneros",
    },
    {
      skill: "Sensibilidad estética",
      level: 85,
      description: "Apreciación del arte literario y capacidad para transmitir emociones"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas reflexivas y apasionadas por el lenguaje",
      "Individuos con imaginación y sensibilidad artística",
      "Personalidades pacientes y observadoras",
      "Personas comprometidas con la cultura y la expresión libre"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, la carrera de Literatura permite especializarse en narrativa andina, literatura amazónica y escritura creativa? Además, universidades como UNMSM y PUCP lideran en investigación literaria y formación de escritores contemporáneos.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Literatura o Escritura Creativa (5 años)",
      "Prácticas en editoriales, medios o instituciones culturales",
      "Maestría en Literatura Comparada, Escritura Creativa o Lingüística (opcional)",
      "Certificaciones en corrección de estilo, guion o edición profesional"
    ]
  },
  salaryRange: {
    entry: "S/ 1,000 - S/ 2,500 PEN/mes",
    experienced: "S/ 3,000 - S/ 5,000+ PEN/mes",
    note:
      "Según EstudiaPerú, el ingreso varía por tipo de empleo (docencia, edición, escritura freelance) y visibilidad profesional"
  },
  relatedCareers: [
    "Comunicación y Periodismo",
    "Traducción e Interpretación Profesional",
    "Comunicación Audiovisual",
    "Publicidad y Marketing Creativo",
    "Diseño Gráfico y Multimedia",
    "Ciencias Políticas"
  ]
};

careerDetails["Publicidad y Marketing Creativo"] = {
  title: "Publicidad y Marketing Creativo",
  subtitle: "Comunicación, Estrategia y Tecnología",
  description:
    "La carrera de Publicidad y Marketing Creativo forma profesionales capaces de diseñar campañas impactantes, construir marcas sólidas y conectar con audiencias mediante estrategias digitales, narrativas visuales y análisis de datos. En Perú, esta disciplina es altamente demandada por empresas que buscan destacar en mercados competitivos y digitales.",
  workAreas: [
    {
      name: "Agencias de Publicidad",
      icon: "fa-bullhorn",
      description: "Diseño de campañas, branding, storytelling y producción creativa",
    },
    {
      name: "Marketing Digital",
      icon: "fa-chart-line",
      description: "Gestión de redes sociales, SEO, SEM, email marketing y CRO",
    },
    {
      name: "Consultorías de Marca",
      icon: "fa-lightbulb",
      description: "Posicionamiento estratégico, identidad visual y comunicación corporativa",
    },
    {
      name: "Startups y Empresas Creativas",
      icon: "fa-rocket",
      description: "Innovación publicitaria, growth marketing y diseño de experiencias"
    }
  ],
  keySkills: [
    {
      skill: "Creatividad publicitaria",
      level: 95,
      description: "Generación de ideas memorables y campañas visualmente atractivas",
    },
    {
      skill: "Estrategia digital",
      level: 90,
      description: "Planificación de contenidos, segmentación y optimización de conversiones",
    },
    {
      skill: "Análisis de datos",
      level: 88,
      description: "Interpretación de métricas para mejorar el rendimiento de campañas",
    },
    {
      skill: "Gestión de marca",
      level: 92,
      description: "Construcción de identidades coherentes y diferenciadas"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas creativas y estratégicas",
      "Individuos con sensibilidad visual y pensamiento analítico",
      "Personalidades curiosas y adaptables",
      "Personas con iniciativa y enfoque en resultados"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, universidades como PUCP, Universidad de Lima, UPC y Toulouse Lautrec ofrecen programas especializados en marketing creativo, con acceso a laboratorios digitales, simuladores publicitarios y proyectos reales desde el primer ciclo?",
  careerPath: {
    duration: "3-5 años",
    stages: [
      "Técnico en Publicidad o Marketing Digital (3 años)",
      "Licenciatura en Comunicación para el Marketing o Publicidad Creativa (5 años)",
      "Especialización en branding, estrategia digital o creatividad publicitaria",
      "Certificaciones en plataformas como Meta Ads, Google Ads, HubSpot o Canva Pro"
    ]
  },
  salaryRange: {
    entry: "S/ 1,500 - S/ 3,000 PEN/mes",
    experienced: "S/ 4,000 - S/ 7,500+ PEN/mes",
    note:
      "Según Diario Noticias y Corriente Alterna, el ingreso varía por especialización, tipo de empresa y nivel creativo"
  },
  relatedCareers: [
    "Diseño Gráfico y Multimedia",
    "Comunicación Audiovisual",
    "Marketing y Ventas",
    "Administración de Empresas",
    "Comunicación y Periodismo"
  ]
};

careerDetails["Psicología"] = {
  title: "Psicología",
  subtitle: "Salud Mental, Educación y Sociedad",
  description:
    "La carrera de Psicología forma profesionales capaces de comprender, diagnosticar y acompañar procesos mentales, emocionales y conductuales. En Perú, esta disciplina es clave para enfrentar los desafíos en salud mental, educación, relaciones humanas y bienestar social.",
  workAreas: [
    {
      name: "Psicología Clínica",
      icon: "fa-user-md",
      description: "Diagnóstico y tratamiento de trastornos mentales y emocionales",
    },
    {
      name: "Psicología Educativa",
      icon: "fa-school",
      description: "Intervención en contextos escolares, orientación vocacional y apoyo pedagógico",
    },
    {
      name: "Psicología Organizacional",
      icon: "fa-building",
      description: "Gestión del talento humano, clima laboral y bienestar en empresas",
    },
    {
      name: "Psicología Forense",
      icon: "fa-gavel",
      description: "Evaluación psicológica en procesos judiciales y asesoría legal"
    }
  ],
  keySkills: [
    {
      skill: "Empatía y escucha activa",
      level: 95,
      description: "Capacidad para comprender al otro y generar vínculos terapéuticos",
    },
    {
      skill: "Evaluación psicológica",
      level: 90,
      description: "Aplicación de pruebas, entrevistas y observación clínica",
    },
    {
      skill: "Intervención terapéutica",
      level: 88,
      description: "Diseño de estrategias para mejorar el bienestar emocional",
    },
    {
      skill: "Pensamiento crítico",
      level: 85,
      description: "Análisis de contextos sociales, culturales y personales"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas sensibles y comprometidas con el bienestar humano",
      "Individuos con paciencia, ética y capacidad de contención emocional",
      "Personalidades reflexivas y observadoras",
      "Personas con vocación de servicio y responsabilidad social"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, cada 30 de abril se celebra el Día del Psicólogo? Además, los psicólogos peruanos están cada vez más presentes en colegios, hospitales, empresas y juzgados, debido al aumento de la demanda en salud mental y bienestar emocional.",
  careerPath: {
    duration: "5-7 años",
    stages: [
      "Bachillerato en Psicología (5 años)",
      "Prácticas profesionales en instituciones clínicas, educativas o sociales",
      "Colegiatura en el Colegio de Psicólogos del Perú",
      "Maestría en Psicología Clínica, Educativa, Organizacional o Forense (opcional)"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 - S/ 4,701 PEN/mes",
    experienced: "S/ 4,932 - S/ 8,441+ PEN/mes",
    note:
      "Según el MTPE, el ingreso varía por especialidad, experiencia y tipo de institución (privada, pública o independiente)"
  },
  relatedCareers: [
    "Educación y Pedagogía",
    "Trabajo Social",
    "Medicina",
    "Sociología y Antropología",
    "Terapia Física y Rehabilitación"
  ]
};

careerDetails["Trabajo Social"] = {
  title: "Trabajo Social",
  subtitle: "Justicia, Comunidad y Bienestar",
  description:
    "La carrera de Trabajo Social forma profesionales comprometidos con el bienestar de personas, familias y comunidades en situación de vulnerabilidad. En Perú, esta disciplina es clave para diseñar políticas sociales, ejecutar programas de ayuda y promover la equidad en salud, educación, justicia y derechos humanos.",
  workAreas: [
    {
      name: "Instituciones Públicas",
      icon: "fa-landmark",
      description: "Intervención en programas sociales, salud comunitaria y protección infantil",
    },
    {
      name: "ONGs y Fundaciones",
      icon: "fa-hands-helping",
      description: "Diseño y ejecución de proyectos sociales, educativos y de inclusión",
    },
    {
      name: "Centros de Salud",
      icon: "fa-hospital",
      description: "Apoyo psicosocial, orientación familiar y acompañamiento en procesos médicos",
    },
    {
      name: "Sistema Judicial y Penitenciario",
      icon: "fa-gavel",
      description: "Rehabilitación, reinserción social y evaluación de casos judiciales"
    }
  ],
  keySkills: [
    {
      skill: "Empatía y contención emocional",
      level: 95,
      description: "Capacidad para acompañar personas en contextos difíciles con sensibilidad y respeto",
    },
    {
      skill: "Gestión social",
      level: 90,
      description: "Diseño, ejecución y evaluación de programas comunitarios",
    },
    {
      skill: "Comunicación efectiva",
      level: 88,
      description: "Escucha activa, orientación y trabajo interdisciplinario",
    },
    {
      skill: "Análisis de problemáticas sociales",
      level: 85,
      description: "Identificación de causas estructurales y diseño de soluciones sostenibles"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas con vocación de servicio y compromiso social",
      "Individuos resilientes y emocionalmente estables",
      "Personalidades observadoras, éticas y pacientes",
      "Personas que valoran la justicia, la equidad y el trabajo en equipo"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, el Trabajo Social es una de las carreras con mayor impacto comunitario? Profesionales de esta área colaboran en programas de lucha contra la violencia familiar, la pobreza extrema y la exclusión educativa en zonas rurales y urbanas.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Trabajo Social (5 años)",
      "Prácticas profesionales en instituciones públicas o privadas",
      "Colegiatura en el Colegio de Trabajadores Sociales del Perú",
      "Maestría en Intervención Social, Políticas Públicas o Salud Comunitaria (opcional)"
    ]
  },
  salaryRange: {
    entry: "S/ 1,000 - S/ 2,500 PEN/mes",
    experienced: "S/ 3,000 - S/ 4,800+ PEN/mes",
    note:
      "Según EstudiaPerú y UniversidadesPerú, el ingreso varía por sector, experiencia y tipo de institución"
  },
  relatedCareers: [
    "Psicología",
    "Sociología y Antropología",
    "Educación y Pedagogía",
    "Derecho",
    "Ciencias Políticas"
  ]
};

careerDetails["Educación y Pedagogía"] = {
  title: "Educación y Pedagogía",
  subtitle: "Formación, Inclusión y Transformación Social",
  description:
    "La carrera de Educación y Pedagogía forma profesionales capaces de diseñar, aplicar y evaluar procesos de enseñanza-aprendizaje en diversos contextos. En Perú, esta disciplina es esencial para el desarrollo humano, la equidad social y la mejora continua del sistema educativo nacional.",
  workAreas: [
    {
      name: "Instituciones Educativas",
      icon: "fa-school",
      description: "Docencia en inicial, primaria, secundaria y educación especial",
    },
    {
      name: "Gestión Educativa",
      icon: "fa-users-cog",
      description: "Dirección de escuelas, coordinación académica y supervisión pedagógica",
    },
    {
      name: "Diseño Curricular",
      icon: "fa-book-open",
      description: "Elaboración de planes de estudio, materiales didácticos y metodologías activas",
    },
    {
      name: "Educación No Formal",
      icon: "fa-chalkboard",
      description: "Capacitación en empresas, ONGs, comunidades y plataformas digitales"
    }
  ],
  keySkills: [
    {
      skill: "Comunicación pedagógica",
      level: 95,
      description: "Capacidad para transmitir conocimientos con claridad, empatía y creatividad",
    },
    {
      skill: "Planificación educativa",
      level: 90,
      description: "Diseño de sesiones, evaluación formativa y gestión del aprendizaje",
    },
    {
      skill: "Inclusión y diversidad",
      level: 88,
      description: "Adaptación a contextos multiculturales y necesidades especiales",
    },
    {
      skill: "Innovación didáctica",
      level: 85,
      description: "Uso de tecnologías, metodologías activas y recursos digitales"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas pacientes y comprometidas con el desarrollo humano",
      "Individuos con vocación de servicio y sensibilidad social",
      "Personalidades creativas y organizadas",
      "Personas con ética profesional y capacidad de liderazgo educativo"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, más del 60% de los docentes en formación son primera generación universitaria en sus familias? Además, las universidades están integrando inteligencia artificial y realidad virtual para personalizar el aprendizaje.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Educación o Pedagogía (5 años)",
      "Prácticas profesionales en instituciones educativas",
      "Colegiatura en el Colegio de Profesores del Perú",
      "Maestría en Educación, Gestión Educativa o Psicopedagogía (opcional)"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 - S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 - S/ 5,500+ PEN/mes",
    note:
      "Según EstudiaPerú y el informe IPAE, el ingreso varía por nivel educativo, tipo de institución y especialización"
  },
  relatedCareers: [
    "Psicología",
    "Trabajo Social",
    "Comunicación y Periodismo",
    "Sociología y Antropología",
    "Literatura y Escritura"
  ]
};

careerDetails["Derecho"] = {
  title: "Derecho",
  subtitle: "Justicia, Sociedad y Transformación Legal",
  description:
    "La carrera de Derecho forma profesionales capaces de interpretar, aplicar y transformar el marco legal que regula la vida en sociedad. En Perú, esta disciplina es una de las más demandadas y versátiles, con oportunidades en el sector público, privado, académico y comunitario.",
  workAreas: [
    {
      name: "Estudios Jurídicos y Notarías",
      icon: "fa-balance-scale",
      description: "Asesoría legal, litigación, redacción de contratos y trámites notariales",
    },
    {
      name: "Sector Público",
      icon: "fa-landmark",
      description: "Trabajo en el Poder Judicial, Ministerio Público, Defensoría del Pueblo y gobiernos locales",
    },
    {
      name: "Empresas Privadas",
      icon: "fa-building",
      description: "Cumplimiento normativo, derecho corporativo, laboral y tributario",
    },
    {
      name: "Organismos Internacionales y ONGs",
      icon: "fa-globe",
      description: "Derechos humanos, derecho ambiental, migración y cooperación internacional"
    }
  ],
  keySkills: [
    {
      skill: "Interpretación legal",
      level: 95,
      description: "Capacidad para analizar normas, jurisprudencia y doctrina jurídica",
    },
    {
      skill: "Argumentación y oratoria",
      level: 92,
      description: "Defensa de ideas y casos con claridad, lógica y persuasión",
    },
    {
      skill: "Redacción jurídica",
      level: 90,
      description: "Elaboración de documentos legales, demandas, contratos y resoluciones",
    },
    {
      skill: "Ética profesional",
      level: 88,
      description: "Actuar con responsabilidad, imparcialidad y compromiso social"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas con sentido de justicia y vocación de servicio",
      "Individuos analíticos, pacientes y perseverantes",
      "Personalidades firmes, éticas y empáticas",
      "Personas con capacidad para trabajar bajo presión y tomar decisiones informadas"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, la carrera de Derecho es una de las más antiguas y prestigiosas? Universidades como PUCP y UNMSM figuran en el ranking QS 2025 por su excelencia académica. Además, el auge de legaltech y el derecho digital está transformando la práctica jurídica en el país.",
  careerPath: {
    duration: "5-7 años",
    stages: [
      "Bachillerato en Derecho (5 años)",
      "Prácticas profesionales en estudios jurídicos o instituciones públicas",
      "Título de Abogado y colegiatura en el Colegio de Abogados del Perú",
      "Maestría en Derecho Penal, Constitucional, Corporativo, Ambiental, entre otros (opcional)"
    ]
  },
  salaryRange: {
    entry: "S/ 1,800 - S/ 3,500 PEN/mes",
    experienced: "S/ 5,000 - S/ 12,000+ PEN/mes",
    note:
      "Según Infobae y EstudiaPerú, el ingreso varía por especialidad, tipo de institución y experiencia profesional"
  },
  relatedCareers: [
    "Ciencias Políticas",
    "Trabajo Social",
    "Psicología",
    "Administración de Empresas",
    "Sociología y Antropología"
  ]
};

careerDetails["Sociología y Antropología"] = {
  title: "Sociología y Antropología",
  subtitle: "Sociedad, Cultura y Transformación",
  description:
    "Las carreras de Sociología y Antropología forman profesionales que estudian las dinámicas sociales, culturales y estructurales que configuran la vida humana. En Perú, estas disciplinas son fundamentales para comprender la diversidad del país, diseñar políticas públicas inclusivas y promover el desarrollo sostenible desde una perspectiva crítica y humanista.",
  workAreas: [
    {
      name: "Investigación Social y Académica",
      icon: "fa-search",
      description: "Estudios sobre pobreza, género, migración, cultura y políticas públicas",
    },
    {
      name: "Organismos Públicos y ONGs",
      icon: "fa-hands-helping",
      description: "Diseño y evaluación de programas sociales, trabajo comunitario y derechos humanos",
    },
    {
      name: "Gestión Cultural y Patrimonio",
      icon: "fa-landmark",
      description: "Preservación de tradiciones, análisis intercultural y promoción de identidad",
    },
    {
      name: "Consultoría y Desarrollo Local",
      icon: "fa-users",
      description: "Diagnóstico participativo, planificación territorial y fortalecimiento institucional"
    }
  ],
  keySkills: [
    {
      skill: "Análisis crítico",
      level: 95,
      description: "Interpretación profunda de fenómenos sociales y culturales",
    },
    {
      skill: "Investigación cualitativa y cuantitativa",
      level: 92,
      description: "Dominio de encuestas, entrevistas, observación y análisis estadístico",
    },
    {
      skill: "Comunicación intercultural",
      level: 88,
      description: "Capacidad para interactuar con comunidades diversas con respeto y empatía",
    },
    {
      skill: "Diseño de políticas sociales",
      level: 85,
      description: "Propuesta de soluciones estructurales basadas en evidencia"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas curiosas y comprometidas con la justicia social",
      "Individuos reflexivos, empáticos y observadores",
      "Personalidades críticas y abiertas al diálogo",
      "Personas con vocación investigadora y sensibilidad cultural"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, universidades como UNMSM, PUCP y UNSA lideran en formación sociológica y antropológica? Además, los profesionales de estas áreas colaboran en proyectos con comunidades amazónicas, andinas y urbanas para fortalecer políticas públicas y preservar el patrimonio cultural.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Sociología o Antropología (5 años)",
      "Prácticas profesionales en investigación, gestión social o trabajo comunitario",
      "Maestría en Ciencias Sociales, Políticas Públicas o Estudios Interculturales (opcional)",
      "Especialización en temas como género, medio ambiente, desarrollo rural o patrimonio"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 - S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 - S/ 6,000+ PEN/mes",
    note:
      "Según EstudiaPerú y DondeEstudiar.pe, el ingreso varía por sector (académico, público, ONG) y experiencia profesional"
  },
  relatedCareers: [
    "Trabajo Social",
    "Psicología",
    "Ciencias Políticas",
    "Derecho",
    "Educación y Pedagogía"
  ]
};

careerDetails["Ciencias Políticas"] = {
  title: "Ciencias Políticas",
  subtitle: "Gobierno, Sociedad y Cambio Global",
  description:
    "La carrera de Ciencias Políticas forma profesionales capaces de analizar, diseñar y transformar sistemas políticos, instituciones públicas y relaciones internacionales. En Perú, esta disciplina es clave para comprender la realidad nacional, formular políticas públicas y participar activamente en procesos democráticos y de desarrollo.",
  workAreas: [
    {
      name: "Gestión Pública",
      icon: "fa-landmark",
      description: "Diseño de políticas públicas, administración estatal y evaluación de programas sociales",
    },
    {
      name: "Organismos Internacionales",
      icon: "fa-globe",
      description: "Relaciones diplomáticas, cooperación internacional y análisis geopolítico",
    },
    {
      name: "Consultoría y Asesoría Política",
      icon: "fa-user-tie",
      description: "Estrategia electoral, comunicación política y análisis legislativo",
    },
    {
      name: "Investigación y Academia",
      icon: "fa-university",
      description: "Estudios sobre democracia, gobernanza, derechos humanos y participación ciudadana"
    }
  ],
  keySkills: [
    {
      skill: "Análisis político",
      level: 95,
      description: "Interpretación de fenómenos sociales, institucionales y coyunturales",
    },
    {
      skill: "Comunicación estratégica",
      level: 90,
      description: "Capacidad para influir, argumentar y construir discursos públicos",
    },
    {
      skill: "Gestión institucional",
      level: 88,
      description: "Diseño y ejecución de proyectos en el sector público y privado",
    },
    {
      skill: "Pensamiento crítico",
      level: 92,
      description: "Evaluación de sistemas de poder y propuestas de transformación democrática"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas con vocación de servicio y compromiso social",
      "Individuos reflexivos, estratégicos y éticos",
      "Personalidades con liderazgo y sensibilidad política",
      "Personas interesadas en el cambio estructural y el diálogo intercultural"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, universidades como PUCP, UNMSM, Científica del Sur y Universidad Antonio Ruiz de Montoya ofrecen programas en Ciencias Políticas con enfoque en relaciones internacionales, gestión pública y análisis estratégico? Además, el auge de legaltech y la inteligencia artificial está transformando el rol del politólogo.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ciencias Políticas (5 años)",
      "Prácticas profesionales en instituciones públicas, ONGs o embajadas",
      "Maestría en Políticas Públicas, Relaciones Internacionales o Gobierno (opcional)",
      "Especialización en diplomacia, análisis electoral, cooperación internacional o gestión pública"
    ]
  },
  salaryRange: {
    entry: "S/ 1,900 - S/ 3,500 PEN/mes",
    experienced: "S/ 5,000 - S/ 12,000+ PEN/mes",
    note:
      "Según EstudiaPerú, el ingreso varía por sector (público, privado, internacional), experiencia y especialización"
  },
  relatedCareers: [
    "Derecho",
    "Sociología y Antropología",
    "Trabajo Social",
    "Comunicación y Periodismo",
    "Administración de Empresas"
  ]
};

careerDetails["Terapia Física y Rehabilitación"] = {
  title: "Terapia Física y Rehabilitación",
  subtitle: "Movimiento, Salud y Recuperación",
  description:
    "La carrera de Terapia Física y Rehabilitación forma profesionales capaces de prevenir, diagnosticar y tratar trastornos del movimiento mediante técnicas no farmacológicas. En Perú, esta disciplina es clave para mejorar la calidad de vida de personas con lesiones, discapacidades o enfermedades crónicas, y su demanda ha crecido significativamente en hospitales, clínicas y programas comunitarios.",
  workAreas: [
    {
      name: "Centros de Rehabilitación",
      icon: "fa-wheelchair",
      description: "Tratamiento de pacientes con lesiones musculares, articulares o neurológicas",
    },
    {
      name: "Hospitales y Clínicas",
      icon: "fa-hospital",
      description: "Intervención postoperatoria, fisioterapia respiratoria y rehabilitación integral",
    },
    {
      name: "Atención Domiciliaria",
      icon: "fa-home",
      description: "Sesiones personalizadas para adultos mayores, pacientes crónicos o con movilidad reducida",
    },
    {
      name: "Deporte y Alto Rendimiento",
      icon: "fa-running",
      description: "Prevención y recuperación de lesiones en atletas y equipos deportivos"
    }
  ],
  keySkills: [
    {
      skill: "Evaluación funcional",
      level: 95,
      description: "Diagnóstico del estado físico y diseño de planes terapéuticos personalizados",
    },
    {
      skill: "Técnicas terapéuticas",
      level: 92,
      description: "Aplicación de masoterapia, electroterapia, hidroterapia y ejercicios funcionales",
    },
    {
      skill: "Empatía y comunicación",
      level: 90,
      description: "Acompañamiento emocional y motivación del paciente durante el proceso de recuperación",
    },
    {
      skill: "Conocimiento anatómico",
      level: 88,
      description: "Dominio del sistema musculoesquelético y neuromotor para intervenciones seguras"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas pacientes y comprometidas con el bienestar físico de los demás",
      "Individuos empáticos, observadores y con vocación de servicio",
      "Personalidades activas y con interés por el cuerpo humano",
      "Personas con capacidad para trabajar en equipo y adaptarse a distintos entornos clínicos"
    ]
  },
  curiosFact:
    "¿Sabías que en 2025, el programa PADOMI de EsSalud realizó más de 106,000 atenciones domiciliarias en terapia física y rehabilitación para adultos mayores en Perú? Este servicio ha sido clave para ampliar el acceso a la salud física en comunidades vulnerables.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Tecnología Médica con mención en Terapia Física y Rehabilitación (5 años)",
      "Prácticas clínicas en hospitales, centros de rehabilitación o atención domiciliaria",
      "Colegiatura en el Colegio Tecnólogo Médico del Perú",
      "Especialización en fisioterapia deportiva, neurorehabilitación o terapia respiratoria (opcional)"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 - S/ 2,500 PEN/mes",
    experienced: "S/ 3,500 - S/ 6,500+ PEN/mes",
    note:
      "Según EstudiaPerú y DondeEstudiar.pe, el ingreso varía por especialidad, tipo de institución y experiencia profesional"
  },
  relatedCareers: [
    "Enfermería",
    "Psicología",
    "Medicina",
    "Nutrición y Dietética",
    "Trabajo Social"
  ]
};

careerDetails["Recursos Humanos"] = {
  title: "Recursos Humanos",
  subtitle: "Gestión del Talento y Cultura Organizacional",
  description:
    "La carrera de Recursos Humanos forma profesionales capaces de atraer, desarrollar y retener talento dentro de organizaciones públicas y privadas. En Perú, esta disciplina se ha transformado con el uso de inteligencia artificial, el enfoque en bienestar laboral y la gestión estratégica de personas en entornos cambiantes.",
  workAreas: [
    {
      name: "Gestión del Talento",
      icon: "fa-users",
      description: "Selección, capacitación, evaluación del desempeño y desarrollo profesional",
    },
    {
      name: "Cultura Organizacional",
      icon: "fa-heart",
      description: "Diseño de ambientes laborales saludables, inclusión y bienestar emocional",
    },
    {
      name: "Compensaciones y Beneficios",
      icon: "fa-money-bill-wave",
      description: "Administración de sueldos, beneficios, salario emocional y clima laboral",
    },
    {
      name: "Transformación Digital",
      icon: "fa-robot",
      description: "Automatización de procesos, análisis predictivo y uso de IA para gestión humana"
    }
  ],
  keySkills: [
    {
      skill: "Comunicación interpersonal",
      level: 95,
      description: "Facilidad para conectar con personas, escuchar activamente y resolver conflictos",
    },
    {
      skill: "Gestión estratégica",
      level: 90,
      description: "Diseño de políticas de talento alineadas a los objetivos organizacionales",
    },
    {
      skill: "Tecnología aplicada",
      level: 88,
      description: "Uso de plataformas como SAP, Talana, Pandapé y Cornerstone para gestión de RRHH",
    },
    {
      skill: "Liderazgo empático",
      level: 92,
      description: "Capacidad para guiar equipos, fomentar el bienestar y promover la inclusión"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas empáticas y organizadas",
      "Individuos con vocación de servicio y sensibilidad social",
      "Personalidades éticas, observadoras y resolutivas",
      "Personas con capacidad para adaptarse a cambios y liderar con propósito"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, el 62% de los líderes de RRHH consideran la flexibilidad laboral como la tendencia más importante de 2025? Además, el uso de IA para selección de personal y bienestar emocional está revolucionando el área.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Administración, Psicología Organizacional o Gestión de RRHH (5 años)",
      "Prácticas profesionales en empresas, consultoras o instituciones públicas",
      "Especialización en desarrollo organizacional, compensaciones o transformación digital",
      "Certificaciones en plataformas de gestión humana, liderazgo y bienestar laboral"
    ]
  },
  salaryRange: {
    entry: "S/ 1,800 - S/ 3,200 PEN/mes",
    experienced: "S/ 4,500 - S/ 8,000+ PEN/mes",
    note:
      "Según Cornerstone y Pandapé, el ingreso varía por sector, tamaño de empresa, experiencia y nivel de responsabilidad"
  },
  relatedCareers: [
    "Psicología",
    "Administración de Empresas",
    "Comunicación y Periodismo",
    "Trabajo Social",
    "Marketing y Ventas"
  ]
};

careerDetails["Administración de Empresas"] = {
  title: "Administración de Empresas",
  subtitle: "Gestión, Estrategia y Liderazgo",
  description:
    "La carrera de Administración de Empresas forma profesionales capaces de dirigir organizaciones, optimizar recursos y tomar decisiones estratégicas en entornos competitivos. En Perú, es la carrera universitaria más estudiada, superando incluso a Derecho e Ingeniería, gracias a su versatilidad y alta demanda laboral.",
  workAreas: [
    {
      name: "Gestión Empresarial",
      icon: "fa-briefcase",
      description: "Dirección de empresas, planificación estratégica y toma de decisiones",
    },
    {
      name: "Marketing y Ventas",
      icon: "fa-chart-line",
      description: "Diseño de estrategias comerciales, posicionamiento de marca y gestión de clientes",
    },
    {
      name: "Finanzas y Contabilidad",
      icon: "fa-coins",
      description: "Control presupuestal, análisis financiero y gestión tributaria",
    },
    {
      name: "Recursos Humanos",
      icon: "fa-users",
      description: "Gestión del talento, clima laboral y desarrollo organizacional"
    }
  ],
  keySkills: [
    {
      skill: "Liderazgo estratégico",
      level: 95,
      description: "Capacidad para guiar equipos y tomar decisiones orientadas a resultados",
    },
    {
      skill: "Gestión operativa",
      level: 90,
      description: "Organización de procesos, recursos y cumplimiento de objetivos",
    },
    {
      skill: "Análisis financiero",
      level: 88,
      description: "Interpretación de estados financieros y evaluación de inversiones",
    },
    {
      skill: "Adaptabilidad digital",
      level: 85,
      description: "Uso de herramientas como Excel, ERP, CRM y plataformas de e-commerce"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas organizadas y orientadas a resultados",
      "Individuos con iniciativa, visión y capacidad de negociación",
      "Personalidades analíticas y resolutivas",
      "Personas con vocación de liderazgo y pensamiento estratégico"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, el 10.5% de mujeres y el 8.8% de varones universitarios estudian Administración de Empresas? Es la carrera más popular del país, según el III Informe Bienal de SUNEDU.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Administración de Empresas (5 años)",
      "Prácticas profesionales en empresas, consultoras o emprendimientos",
      "Maestría en Dirección de Empresas (MBA), Finanzas, Marketing o Gestión Humana (opcional)",
      "Certificaciones en gestión empresarial, liderazgo, finanzas o transformación digital"
    ]
  },
  salaryRange: {
    entry: "S/ 1,211 - S/ 3,500 PEN/mes",
    experienced: "S/ 5,000 - S/ 7,500+ PEN/mes",
    note:
      "Según EstudiaPerú y Grupo Educación al Futuro, el ingreso varía por sector, tamaño de empresa y especialización"
  },
  relatedCareers: [
    "Contabilidad y Auditoría",
    "Marketing y Ventas",
    "Recursos Humanos",
    "Economía y Finanzas",
    "Comercio Internacional"
  ]
};

careerDetails["Economía y Finanzas"] = {
  title: "Economía y Finanzas",
  subtitle: "Análisis, Estrategia y Desarrollo",
  description:
    "La carrera de Economía y Finanzas forma profesionales capaces de interpretar fenómenos económicos, gestionar recursos financieros y diseñar políticas que impacten en el desarrollo nacional e internacional. En Perú, esta disciplina es clave para enfrentar desafíos como la inflación, la inversión pública, el crecimiento sostenible y la inclusión financiera.",
  workAreas: [
    {
      name: "Instituciones Financieras",
      icon: "fa-university",
      description: "Gestión de inversiones, análisis de riesgo, banca y seguros",
    },
    {
      name: "Sector Público",
      icon: "fa-landmark",
      description: "Diseño de políticas económicas, presupuestos públicos y descentralización fiscal",
    },
    {
      name: "Consultoría y Análisis Económico",
      icon: "fa-chart-line",
      description: "Estudios de mercado, proyecciones macroeconómicas y asesoría estratégica",
    },
    {
      name: "Empresas Privadas",
      icon: "fa-briefcase",
      description: "Planeamiento financiero, control presupuestal y evaluación de proyectos"
    }
  ],
  keySkills: [
    {
      skill: "Modelado económico",
      level: 95,
      description: "Construcción de escenarios y simulaciones para toma de decisiones",
    },
    {
      skill: "Análisis financiero",
      level: 92,
      description: "Evaluación de estados financieros, rentabilidad y riesgo",
    },
    {
      skill: "Pensamiento cuantitativo",
      level: 90,
      description: "Uso de estadística, econometría y herramientas como R, Python y Excel",
    },
    {
      skill: "Interpretación macroeconómica",
      level: 88,
      description: "Comprensión de variables como inflación, PBI, tipo de cambio y política fiscal"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas analíticas y orientadas a resultados",
      "Individuos con pensamiento estratégico y visión global",
      "Personalidades rigurosas, éticas y curiosas",
      "Personas con capacidad para trabajar bajo presión y tomar decisiones informadas"
    ]
  },
  curiosFact:
    "¿Sabías que el Ministerio de Economía y Finanzas proyecta un crecimiento del PBI peruano de 4% para 2025, impulsado por inversión pública, minería y recuperación del consumo interno? Además, universidades como ESAN y PUCP ofrecen formación especializada en economía digital y finanzas cuantitativas.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Economía y Finanzas (5 años)",
      "Prácticas profesionales en bancos, ministerios o consultoras",
      "Maestría en Finanzas, Economía Aplicada o Políticas Públicas (opcional)",
      "Certificaciones en CFA, gestión financiera, análisis de datos o banca digital"
    ]
  },
  salaryRange: {
    entry: "S/ 1,800 - S/ 3,800 PEN/mes",
    experienced: "S/ 5,500 - S/ 12,000+ PEN/mes",
    note:
      "Según el MEF y universidades especializadas, el ingreso varía por sector, especialización y experiencia profesional"
  },
  relatedCareers: [
    "Administración de Empresas",
    "Contabilidad y Auditoría",
    "Matemáticas Aplicadas",
    "Marketing y Ventas",
    "Comercio Internacional"
  ]
};

careerDetails["Marketing y Ventas"] = {
  title: "Marketing y Ventas",
  subtitle: "Estrategia, Creatividad y Persuasión",
  description:
    "La carrera de Marketing y Ventas forma profesionales capaces de diseñar estrategias comerciales, posicionar marcas y conectar con consumidores en mercados altamente competitivos. En Perú, esta disciplina es una de las más demandadas gracias al auge del marketing digital, el comercio electrónico y la transformación de los hábitos de consumo.",
  workAreas: [
    {
      name: "Marketing Digital",
      icon: "fa-globe",
      description: "Gestión de redes sociales, SEO, SEM, email marketing y analítica web",
    },
    {
      name: "Ventas y Comercialización",
      icon: "fa-shopping-cart",
      description: "Diseño de estrategias de ventas, negociación y fidelización de clientes",
    },
    {
      name: "Branding y Comunicación",
      icon: "fa-bullhorn",
      description: "Construcción de marcas, storytelling y campañas publicitarias",
    },
    {
      name: "Investigación de Mercados",
      icon: "fa-chart-bar",
      description: "Estudios de comportamiento del consumidor, segmentación y análisis competitivo"
    }
  ],
  keySkills: [
    {
      skill: "Creatividad estratégica",
      level: 95,
      description: "Diseño de campañas memorables y diferenciadoras",
    },
    {
      skill: "Análisis de datos",
      level: 90,
      description: "Interpretación de métricas para optimizar decisiones comerciales",
    },
    {
      skill: "Comunicación persuasiva",
      level: 88,
      description: "Capacidad para influir en decisiones de compra y construir relaciones duraderas",
    },
    {
      skill: "Adaptación tecnológica",
      level: 85,
      description: "Uso de plataformas como Meta Ads, Google Analytics, HubSpot y CRM"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas creativas y orientadas a resultados",
      "Individuos con empatía y habilidades sociales",
      "Personalidades curiosas, analíticas y proactivas",
      "Personas con visión comercial y capacidad de adaptación"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, el marketing digital representa más del 60% de la inversión publicitaria total en 2025? Universidades como PUCP, UPC, ESAN y Universidad de Lima ofrecen programas especializados en marketing estratégico, ventas digitales y branding creativo.",
  careerPath: {
    duration: "3-5 años",
    stages: [
      "Técnico en Marketing o Ventas (3 años)",
      "Licenciatura en Marketing, Comunicación para el Marketing o Administración Comercial (5 años)",
      "Especialización en marketing digital, neuromarketing, e-commerce o ventas B2B",
      "Certificaciones en plataformas publicitarias, CRM, analítica y automatización"
    ]
  },
  salaryRange: {
    entry: "S/ 1,300 - S/ 3,000 PEN/mes",
    experienced: "S/ 4,500 - S/ 8,000+ PEN/mes",
    note:
      "Según EstudiaPerú y Diario Noticias, el ingreso varía por sector, especialización, experiencia y tipo de empresa"
  },
  relatedCareers: [
    "Publicidad y Marketing Creativo",
    "Administración de Empresas",
    "Comunicación Audiovisual",
    "Diseño Gráfico y Multimedia",
    "Comercio Internacional"
  ]
};

careerDetails["Comercio Internacional"] = {
  title: "Comercio Internacional",
  subtitle: "Negocios Globales, Estrategia y Logística",
  description:
    "La carrera de Comercio Internacional forma profesionales capaces de gestionar operaciones de importación, exportación y negociación entre mercados globales. En Perú, esta disciplina es clave para impulsar la competitividad empresarial, aprovechar tratados comerciales y adaptarse a las nuevas tendencias del comercio digital y sostenible.",
  workAreas: [
    {
      name: "Exportación e Importación",
      icon: "fa-shipping-fast",
      description: "Gestión de operaciones aduaneras, logística internacional y documentación comercial",
    },
    {
      name: "Consultoría y Estrategia Global",
      icon: "fa-globe",
      description: "Análisis de mercados, negociación internacional y expansión comercial",
    },
    {
      name: "Logística y Cadena de Suministro",
      icon: "fa-truck",
      description: "Optimización de rutas, transporte multimodal y gestión de inventarios globales",
    },
    {
      name: "Comercio Electrónico Internacional",
      icon: "fa-store",
      description: "Venta digital transfronteriza, marketplaces globales y gestión de pagos internacionales"
    }
  ],
  keySkills: [
    {
      skill: "Negociación intercultural",
      level: 95,
      description: "Capacidad para cerrar acuerdos con actores de distintos países y culturas",
    },
    {
      skill: "Gestión logística",
      level: 90,
      description: "Dominio de procesos aduaneros, transporte y distribución internacional",
    },
    {
      skill: "Análisis de mercados",
      level: 88,
      description: "Identificación de oportunidades comerciales y evaluación de riesgos globales",
    },
    {
      skill: "Adaptación tecnológica",
      level: 85,
      description: "Uso de plataformas como SAP, TradeMap, CRM y herramientas de e-commerce"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas organizadas y orientadas a resultados",
      "Individuos con visión global y pensamiento estratégico",
      "Personalidades comunicativas, flexibles y resolutivas",
      "Personas con interés por otras culturas y dinámicas económicas"
    ]
  },
  curiosFact:
    "¿Sabías que en 2025, Perú está negociando tratados comerciales con Filipinas, Indonesia y El Salvador para ampliar sus mercados? Además, el auge del 'friendshoring' y la digitalización aduanera están redefiniendo el comercio internacional.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Negocios Internacionales o Comercio Exterior (5 años)",
      "Prácticas profesionales en empresas exportadoras, aduanas o consultoras",
      "Especialización en logística global, inteligencia de mercados o comercio digital",
      "Certificaciones en gestión aduanera, Incoterms, comercio electrónico y análisis de datos"
    ]
  },
  salaryRange: {
    entry: "S/ 1,500 - S/ 3,200 PEN/mes",
    experienced: "S/ 4,500 - S/ 8,500+ PEN/mes",
    note:
      "Según la Cámara de Comercio de Lima y universidades como ULima y ESAN, el ingreso varía por sector, experiencia y especialización"
  },
  relatedCareers: [
    "Administración de Empresas",
    "Marketing y Ventas",
    "Economía y Finanzas",
    "Contabilidad y Auditoría",
    "Ciencias Políticas"
  ]
};

careerDetails["Contabilidad y Auditoría"] = {
  title: "Contabilidad y Auditoría",
  subtitle: "Transparencia, Estrategia y Tecnología Financiera",
  description:
    "La carrera de Contabilidad y Auditoría forma profesionales capaces de registrar, analizar y auditar información financiera con precisión, ética y visión estratégica. En Perú, esta disciplina es esencial para la sostenibilidad empresarial, el cumplimiento normativo y la toma de decisiones en entornos locales e internacionales.",
  workAreas: [
    {
      name: "Contabilidad Corporativa",
      icon: "fa-file-invoice-dollar",
      description: "Elaboración de estados financieros bajo NIIF y gestión contable empresarial",
    },
    {
      name: "Auditoría y Consultoría",
      icon: "fa-search-dollar",
      description: "Evaluación de riesgos, cumplimiento normativo y asesoría financiera",
    },
    {
      name: "Gestión Tributaria",
      icon: "fa-receipt",
      description: "Optimización fiscal, declaración de impuestos y planeamiento tributario",
    },
    {
      name: "Finanzas e Inversiones",
      icon: "fa-chart-pie",
      description: "Análisis financiero, control presupuestal y gestión de portafolios"
    }
  ],
  keySkills: [
    {
      skill: "Registro contable preciso",
      level: 95,
      description: "Dominio de normas NIIF y manejo de libros contables digitales",
    },
    {
      skill: "Auditoría estratégica",
      level: 92,
      description: "Aplicación de NIAS y detección de riesgos financieros",
    },
    {
      skill: "Tecnología aplicada",
      level: 90,
      description: "Uso de SAP, Tableau, Excel avanzado y herramientas de blockchain contable",
    },
    {
      skill: "Ética profesional",
      level: 88,
      description: "Toma de decisiones responsables y cumplimiento normativo"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas meticulosas y organizadas",
      "Individuos con alto sentido ético y responsabilidad",
      "Personalidades analíticas y discretas",
      "Personas con vocación por la transparencia y el orden financiero"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, universidades como UARM y UDEP han incorporado inteligencia artificial, big data y blockchain en sus planes de estudio de Contabilidad y Auditoría? Además, sus egresados acceden a prácticas con firmas como PwC, EY, KPMG y Deloitte.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Contabilidad y Auditoría (5 años)",
      "Prácticas profesionales en empresas, consultoras o entidades públicas",
      "Colegiatura en el Colegio de Contadores Públicos del Perú",
      "Especialización en auditoría financiera, tributación, NIIF o contabilidad forense"
    ]
  },
  salaryRange: {
    entry: "S/ 1,500 - S/ 3,200 PEN/mes",
    experienced: "S/ 4,500 - S/ 9,000+ PEN/mes",
    note:
      "Según UARM y UDEP, el ingreso varía por sector, certificaciones, experiencia y tipo de empresa"
  },
  relatedCareers: [
    "Administración de Empresas",
    "Economía y Finanzas",
    "Comercio Internacional",
    "Marketing y Ventas",
    "Recursos Humanos"
  ]
};

careerDetails["Ciencias de la Computación"] = {
  title: "Ciencias de la Computación",
  subtitle: "Algoritmos, Inteligencia Artificial y Soluciones Globales",
  description:
    "La carrera de Ciencias de la Computación forma profesionales capaces de diseñar algoritmos, desarrollar software avanzado y resolver problemas complejos mediante el uso de tecnología. En Perú, esta disciplina lidera el crecimiento en empleabilidad y transformación digital, con alta demanda en sectores como banca, salud, educación, entretenimiento y ciberseguridad.",
  workAreas: [
    {
      name: "Desarrollo de Software",
      icon: "fa-code",
      description: "Creación de aplicaciones, plataformas y sistemas escalables para diversos sectores",
    },
    {
      name: "Inteligencia Artificial y Ciencia de Datos",
      icon: "fa-robot",
      description: "Diseño de modelos predictivos, machine learning, procesamiento de lenguaje natural y visión computacional",
    },
    {
      name: "Computación Forense y Ciberseguridad",
      icon: "fa-shield-alt",
      description: "Análisis de vulnerabilidades, protección de sistemas y recuperación de evidencia digital",
    },
    {
      name: "Software de Entretenimiento",
      icon: "fa-gamepad",
      description: "Desarrollo de videojuegos, simuladores y experiencias interactivas"
    }
  ],
  keySkills: [
    {
      skill: "Algoritmos y estructuras de datos",
      level: 95,
      description: "Diseño eficiente de soluciones computacionales para problemas complejos",
    },
    {
      skill: "Programación avanzada",
      level: 92,
      description: "Dominio de lenguajes como Python, Java, C++, Rust y frameworks modernos",
    },
    {
      skill: "Pensamiento lógico y abstracto",
      level: 90,
      description: "Capacidad para modelar sistemas, analizar patrones y optimizar procesos",
    },
    {
      skill: "Innovación tecnológica",
      level: 88,
      description: "Aplicación de nuevas tecnologías para resolver desafíos reales"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas analíticas, curiosas y con pasión por resolver problemas",
      "Individuos persistentes, autodidactas y con pensamiento estructurado",
      "Personalidades creativas, colaborativas y orientadas a la eficiencia",
      "Personas con interés por la tecnología, la lógica y el impacto social"
    ]
  },
  curiosFact:
    "¿Sabías que la carrera de Ciencias de la Computación en la UPC está alineada con los estándares de la ACM (Association for Computing Machinery) y ofrece especializaciones en IA, ciencia de datos y software de entretenimiento? Sus egresados trabajan en empresas como Google, Meta y BBVA.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ciencias de la Computación (10 semestres)",
      "Prácticas profesionales en empresas tecnológicas, startups, bancos o instituciones públicas",
      "Especialización en inteligencia artificial, ciencia de datos, ciberseguridad o desarrollo de videojuegos",
      "Certificaciones en cloud computing, DevOps, machine learning, análisis de datos o arquitectura de software"
    ]
  },
  salaryRange: {
    entry: "S/ 2,000 – S/ 4,000 PEN/mes",
    experienced: "S/ 6,000 – S/ 12,000+ PEN/mes",
    note:
      "Según La República y UPC, esta carrera está entre las más demandadas y mejor remuneradas en Perú para 2025"
  },
  relatedCareers: [
    "Ingeniería de Software",
    "Ciberseguridad",
    "Ingeniería de Inteligencia Artificial",
    "Ingeniería de Sistemas de Información",
    "Ingeniería Electrónica"
  ]
};

careerDetails["Ingeniería Civil"] = {
  title: "Ingeniería Civil",
  subtitle: "Infraestructura, Gestión y Desarrollo Sostenible",
  description:
    "La carrera de Ingeniería Civil forma profesionales capaces de diseñar, construir y supervisar obras de infraestructura que impactan directamente en el desarrollo del país. En Perú, esta disciplina lidera en empleabilidad y remuneración, con alta demanda en sectores públicos y privados, especialmente en regiones con crecimiento urbano acelerado.",
  workAreas: [
    {
      name: "Construcción y Supervisión de Obras",
      icon: "fa-hard-hat",
      description: "Ejecución de proyectos como edificios, puentes, carreteras, represas y obras hidráulicas",
    },
    {
      name: "Gestión de Proyectos",
      icon: "fa-project-diagram",
      description: "Planificación, control de costos, cronogramas y coordinación de equipos multidisciplinarios",
    },
    {
      name: "Diseño Estructural y Geotécnico",
      icon: "fa-drafting-compass",
      description: "Cálculo de estructuras, análisis de suelos y diseño de cimentaciones seguras",
    },
    {
      name: "Infraestructura Sostenible",
      icon: "fa-leaf",
      description: "Integración de criterios ambientales, eficiencia energética y resiliencia climática"
    }
  ],
  keySkills: [
    {
      skill: "Matemática aplicada",
      level: 95,
      description: "Uso de cálculo, física y geometría para resolver problemas estructurales",
    },
    {
      skill: "Software técnico",
      level: 92,
      description: "Dominio de AutoCAD, Civil 3D, SAP2000, Revit, BIM y Project",
    },
    {
      skill: "Gestión de obra",
      level: 90,
      description: "Supervisión técnica, control de calidad y seguridad en campo",
    },
    {
      skill: "Planificación estratégica",
      level: 88,
      description: "Diseño de soluciones eficientes, sostenibles y alineadas a normativas"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas analíticas, organizadas y con vocación por el desarrollo del país",
      "Individuos resilientes, metódicos y orientados a resultados",
      "Personalidades con liderazgo, ética profesional y capacidad para trabajar bajo presión",
      "Personas con interés por la infraestructura, la sostenibilidad y el impacto social"
    ]
  },
  curiosFact:
    "¿Sabías que Ingeniería Civil es la carrera con mayor demanda laboral en Lima Metropolitana y puede alcanzar sueldos de hasta S/16,103 mensuales según el MTPE? A pesar de su alta empleabilidad, la matrícula universitaria ha disminuido en los últimos años.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería Civil (10 semestres)",
      "Prácticas profesionales en constructoras, consultoras, municipalidades o ministerios",
      "Colegiatura en el Colegio de Ingenieros del Perú",
      "Especialización en estructuras, hidráulica, transporte, geotecnia o gestión de obras públicas"
    ]
  },
  salaryRange: {
    entry: "S/ 2,000 – S/ 4,500 PEN/mes",
    experienced: "S/ 6,500 – S/ 16,103+ PEN/mes",
    note:
      "Según el MTPE y UPN, el ingreso varía por especialidad, tipo de obra, experiencia y ubicación geográfica"
  },
  relatedCareers: [
    "Ingeniería Ambiental",
    "Arquitectura",
    "Ingeniería Industrial",
    "Ingeniería de Gestión Minera",
    "Ingeniería Mecatrónica"
  ]
};

careerDetails["Ingeniería de Gestión Minera"] = {
  title: "Ingeniería de Gestión Minera",
  subtitle: "Minería Responsable, Estrategia y Tecnología",
  description:
    "La carrera de Ingeniería de Gestión Minera forma profesionales capaces de liderar operaciones extractivas con enfoque estratégico, ambiental y social. En Perú, esta disciplina es clave para el desarrollo económico, la innovación en procesos mineros y la sostenibilidad de uno de los sectores más importantes del país.",
  workAreas: [
    {
      name: "Gestión de Operaciones Mineras",
      icon: "fa-industry",
      description: "Supervisión de procesos de extracción, procesamiento y transporte de minerales",
    },
    {
      name: "Seguridad y Medio Ambiente",
      icon: "fa-shield-alt",
      description: "Implementación de protocolos de seguridad, gestión ambiental y cumplimiento normativo",
    },
    {
      name: "Evaluación de Proyectos Mineros",
      icon: "fa-chart-line",
      description: "Análisis de viabilidad técnica, económica y social de nuevas inversiones mineras",
    },
    {
      name: "Relaciones Comunitarias y Responsabilidad Social",
      icon: "fa-users",
      description: "Gestión de vínculos con comunidades, resolución de conflictos y desarrollo sostenible"
    }
  ],
  keySkills: [
    {
      skill: "Planificación estratégica",
      level: 95,
      description: "Diseño de operaciones eficientes, seguras y rentables",
    },
    {
      skill: "Gestión ambiental y social",
      level: 92,
      description: "Aplicación de buenas prácticas para minimizar impactos y fortalecer relaciones comunitarias",
    },
    {
      skill: "Tecnología minera",
      level: 90,
      description: "Uso de software especializado como Vulcan, MineSight, ArcGIS y simuladores de procesos",
    },
    {
      skill: "Liderazgo operativo",
      level: 88,
      description: "Coordinación de equipos multidisciplinarios en entornos exigentes"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas resilientes, organizadas y con vocación por el desarrollo nacional",
      "Individuos éticos, estratégicos y comprometidos con la sostenibilidad",
      "Personalidades analíticas, comunicativas y orientadas a resultados",
      "Personas con interés por la tecnología, el impacto social y la gestión de recursos"
    ]
  },
  curiosFact:
    "¿Sabías que la UPC ofrece la carrera de Ingeniería de Gestión Minera con acceso a laboratorios especializados, salidas de campo y convenios con empresas líderes del sector? Sus egresados pueden trabajar como gerentes de operaciones, líderes de proyectos o consultores ambientales.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería de Gestión Minera (10 semestres)",
      "Prácticas profesionales en empresas mineras, consultoras o entidades públicas",
      "Colegiatura en el Colegio de Ingenieros del Perú",
      "Especialización en geotecnia, gestión ambiental, seguridad minera o evaluación de proyectos"
    ]
  },
  salaryRange: {
    entry: "S/ 2,500 – S/ 4,500 PEN/mes",
    experienced: "S/ 6,000 – S/ 12,000+ PEN/mes",
    note:
      "Según UPC y proyecciones del sector minero, el ingreso varía por especialidad, tipo de operación, experiencia y ubicación geográfica"
  },
  relatedCareers: [
    "Ingeniería Ambiental",
    "Ingeniería Industrial",
    "Ingeniería Civil",
    "Ingeniería Mecatrónica",
    "Administración de Empresas"
  ]
};

careerDetails["Ingeniería de Sistemas de Información"] = {
  title: "Ingeniería de Sistemas de Información",
  subtitle: "Tecnología, Estrategia y Transformación Digital",
  description:
    "La carrera de Ingeniería de Sistemas de Información forma profesionales capaces de diseñar, implementar y gestionar soluciones tecnológicas que optimizan procesos empresariales y apoyan la toma de decisiones. En Perú, esta disciplina es clave para la transformación digital de organizaciones públicas y privadas, con alta demanda en sectores como banca, salud, educación, logística y telecomunicaciones.",
  workAreas: [
    {
      name: "Gestión de Sistemas Empresariales",
      icon: "fa-network-wired",
      description: "Diseño y administración de plataformas tecnológicas que soportan procesos organizacionales",
    },
    {
      name: "Inteligencia de Negocios y Análisis de Datos",
      icon: "fa-chart-bar",
      description: "Modelado de datos, visualización de KPIs y toma de decisiones basada en evidencia",
    },
    {
      name: "Seguridad y Auditoría Informática",
      icon: "fa-shield-alt",
      description: "Protección de activos digitales, cumplimiento normativo y gestión de riesgos tecnológicos",
    },
    {
      name: "Cloud Computing y Automatización",
      icon: "fa-cloud",
      description: "Implementación de soluciones en la nube, robotización de procesos y servicios digitales escalables"
    }
  ],
  keySkills: [
    {
      skill: "Arquitectura de sistemas",
      level: 95,
      description: "Diseño de soluciones tecnológicas robustas, escalables y seguras",
    },
    {
      skill: "Gestión de proyectos TI",
      level: 92,
      description: "Planificación, ejecución y control de proyectos tecnológicos con metodologías ágiles",
    },
    {
      skill: "Análisis de procesos",
      level: 90,
      description: "Optimización de flujos de trabajo mediante tecnología y automatización",
    },
    {
      skill: "Integración de tecnologías emergentes",
      level: 88,
      description: "Aplicación de IA generativa, big data, blockchain y servicios en la nube"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas analíticas, organizadas y con visión estratégica",
      "Individuos curiosos, colaborativos y orientados a la mejora continua",
      "Personalidades éticas, comunicativas y con vocación por la innovación",
      "Personas con interés por la tecnología, los negocios y el impacto social"
    ]
  },
  curiosFact:
    "¿Sabías que la carrera de Ingeniería de Sistemas de Información en la UPC está acreditada por ABET y ofrece certificaciones internacionales con SAP, ISACA y CELONIS? Sus egresados trabajan en empresas como Microsoft, IBM, Deloitte y Google.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería de Sistemas de Información (10 semestres)",
      "Prácticas profesionales en empresas tecnológicas, bancos, consultoras o entidades públicas",
      "Especialización en inteligencia de negocios, ciberseguridad, automatización o gestión de servicios TI",
      "Certificaciones en ITIL, Scrum, SAP, Power BI, ISO 27001, entre otras"
    ]
  },
  salaryRange: {
    entry: "S/ 2,000 – S/ 4,000 PEN/mes",
    experienced: "S/ 6,000 – S/ 11,000+ PEN/mes",
    note:
      "Según el Minedu y UPC, esta carrera está entre las más demandadas y mejor remuneradas en Perú para 2025"
  },
  relatedCareers: [
    "Ingeniería de Software",
    "Ciberseguridad",
    "Ingeniería de Inteligencia Artificial",
    "Ciencias de la Computación",
    "Administración de Empresas"
  ]
};

careerDetails["Ingeniería Electrónica"] = {
  title: "Ingeniería Electrónica",
  subtitle: "Tecnología, Automatización y Soluciones Inteligentes",
  description:
    "La carrera de Ingeniería Electrónica forma profesionales capaces de diseñar, implementar y mantener sistemas electrónicos aplicados a la industria, telecomunicaciones, robótica y automatización. En Perú, esta disciplina es clave para el desarrollo tecnológico, con alta demanda en sectores como manufactura, energía, salud, transporte y defensa.",
  workAreas: [
    {
      name: "Automatización Industrial",
      icon: "fa-robot",
      description: "Diseño de sistemas de control, sensores, actuadores y procesos automatizados",
    },
    {
      name: "Telecomunicaciones",
      icon: "fa-satellite-dish",
      description: "Implementación de redes, transmisión de datos, radiofrecuencia y sistemas móviles",
    },
    {
      name: "Diseño de Circuitos y Dispositivos",
      icon: "fa-microchip",
      description: "Desarrollo de hardware, microcontroladores, semiconductores y sistemas embebidos",
    },
    {
      name: "Electrónica Médica y Energía",
      icon: "fa-bolt",
      description: "Aplicación de tecnología electrónica en equipos biomédicos, energías renovables y eficiencia energética"
    }
  ],
  keySkills: [
    {
      skill: "Electrónica analógica y digital",
      level: 95,
      description: "Diseño y análisis de circuitos, sistemas lógicos y procesamiento de señales",
    },
    {
      skill: "Programación de sistemas embebidos",
      level: 92,
      description: "Uso de lenguajes como C/C++, Python y plataformas como Arduino, Raspberry Pi y FPGA",
    },
    {
      skill: "Control automático",
      level: 90,
      description: "Modelado de sistemas dinámicos y diseño de controladores PID, PLC y SCADA",
    },
    {
      skill: "Resolución de problemas técnicos",
      level: 88,
      description: "Diagnóstico, mantenimiento y mejora de sistemas electrónicos complejos"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas analíticas, curiosas y con pasión por la tecnología",
      "Individuos metódicos, perseverantes y orientados al detalle",
      "Personalidades creativas, resolutivas y con pensamiento lógico",
      "Personas con interés por la innovación, la automatización y el impacto social"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú, los ingenieros electrónicos pueden trabajar en sectores tan diversos como la minería, la salud, la defensa y la industria 4.0? Según EstudiaPerú, esta carrera permite desarrollar soluciones que mejoran la calidad de vida y optimizan procesos productivos.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería Electrónica (10 semestres)",
      "Prácticas profesionales en empresas tecnológicas, industrias, hospitales o centros de investigación",
      "Colegiatura en el Colegio de Ingenieros del Perú",
      "Especialización en automatización, telecomunicaciones, electrónica médica o diseño de hardware"
    ]
  },
  salaryRange: {
    entry: "S/ 2,509 – S/ 4,500 PEN/mes",
    experienced: "S/ 6,500 – S/ 9,312+ PEN/mes",
    note:
      "Según EstudiaPerú y La República, el ingreso varía por especialidad, tipo de empresa, experiencia y ubicación geográfica"
  },
  relatedCareers: [
    "Ingeniería Mecatrónica",
    "Ingeniería de Software",
    "Ingeniería de Sistemas de Información",
    "Ingeniería Civil",
    "Ciencias de la Computación"
  ]
};

careerDetails["Ingeniería Industrial"] = {
  title: "Ingeniería Industrial",
  subtitle: "Procesos, Productividad y Transformación Empresarial",
  description:
    "La carrera de Ingeniería Industrial forma profesionales capaces de diseñar, optimizar y gestionar sistemas productivos, logísticos y administrativos. En Perú, esta disciplina es una de las más demandadas por empresas que buscan eficiencia, innovación y competitividad en sectores como manufactura, minería, agroindustria, retail y servicios financieros.",
  workAreas: [
    {
      name: "Gestión de Operaciones",
      icon: "fa-cogs",
      description: "Optimización de procesos productivos, control de calidad y mejora continua",
    },
    {
      name: "Logística y Cadena de Suministro",
      icon: "fa-truck",
      description: "Planificación de compras, almacenamiento, distribución y transporte",
    },
    {
      name: "Gestión de Proyectos",
      icon: "fa-project-diagram",
      description: "Diseño, ejecución y evaluación de proyectos industriales y tecnológicos",
    },
    {
      name: "Transformación Digital",
      icon: "fa-microchip",
      description: "Automatización de procesos, integración de tecnologías y análisis de datos"
    }
  ],
  keySkills: [
    {
      skill: "Optimización de procesos",
      level: 95,
      description: "Aplicación de metodologías Lean, Six Sigma y Kaizen para mejorar la eficiencia",
    },
    {
      skill: "Análisis cuantitativo",
      level: 92,
      description: "Uso de herramientas estadísticas y modelos matemáticos para la toma de decisiones",
    },
    {
      skill: "Gestión estratégica",
      level: 90,
      description: "Diseño de sistemas organizacionales alineados a objetivos empresariales",
    },
    {
      skill: "Tecnología aplicada",
      level: 88,
      description: "Manejo de software como SAP, Excel avanzado, Power BI, Project y simuladores industriales"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas organizadas, analíticas y orientadas a resultados",
      "Individuos con liderazgo, visión sistémica y capacidad de adaptación",
      "Personalidades colaborativas, metódicas y con vocación por la mejora continua",
      "Personas con interés por la innovación, la productividad y el impacto empresarial"
    ]
  },
  curiosFact:
    "¿Sabías que Ingeniería Industrial es la carrera con más demanda por empresas en Perú en 2025, según el Ministerio de Trabajo? Se estima que más de 3,000 vacantes estarán disponibles este año, especialmente en sectores como manufactura, minería y agroindustria.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería Industrial (10 semestres)",
      "Prácticas profesionales en empresas manufactureras, logísticas, financieras o tecnológicas",
      "Colegiatura en el Colegio de Ingenieros del Perú",
      "Especialización en logística, gestión de calidad, automatización, innovación o sostenibilidad"
    ]
  },
  salaryRange: {
    entry: "S/ 2,500 – S/ 4,500 PEN/mes",
    experienced: "S/ 6,500 – S/ 20,000+ PEN/mes",
    note:
      "Según el MTPE y Tusalario.org, los ingresos varían por experiencia, sector, ubicación y especialización"
  },
  relatedCareers: [
    "Ingeniería de Sistemas de Información",
    "Ingeniería Mecatrónica",
    "Ingeniería de Gestión Minera",
    "Administración de Empresas",
    "Ingeniería Civil"
  ]
};

careerDetails["Ingeniería Mecatrónica"] = {
  title: "Ingeniería Mecatrónica",
  subtitle: "Robótica, Automatización y Tecnología Inteligente",
  description:
    "La carrera de Ingeniería Mecatrónica forma profesionales capaces de diseñar, construir y optimizar sistemas inteligentes que integran mecánica, electrónica y computación. En Perú, esta disciplina es clave para la automatización industrial, el desarrollo de dispositivos médicos, la robótica y la innovación tecnológica en sectores como minería, manufactura, transporte y salud.",
  workAreas: [
    {
      name: "Automatización y Control",
      icon: "fa-robot",
      description: "Diseño de sistemas automáticos con sensores, actuadores, PLCs y controladores inteligentes",
    },
    {
      name: "Robótica y Sistemas Embebidos",
      icon: "fa-microchip",
      description: "Desarrollo de robots móviles, manipuladores, drones y dispositivos programables",
    },
    {
      name: "Electrónica y Diseño Mecánico",
      icon: "fa-cogs",
      description: "Integración de circuitos, estructuras mecánicas y simulación de sistemas físicos",
    },
    {
      name: "Innovación en Tecnología Médica y Automotriz",
      icon: "fa-car",
      description: "Aplicación de mecatrónica en prótesis, maquinaria quirúrgica, vehículos inteligentes y movilidad"
    }
  ],
  keySkills: [
    {
      skill: "Programación de sistemas físicos",
      level: 95,
      description: "Dominio de lenguajes como C/C++, Python y plataformas como Arduino, ROS y Raspberry Pi",
    },
    {
      skill: "Diseño y simulación mecánica",
      level: 92,
      description: "Uso de SolidWorks, AutoCAD, Fusion 360 y herramientas de análisis estructural",
    },
    {
      skill: "Electrónica digital y analógica",
      level: 90,
      description: "Diseño de circuitos, control de señales y comunicación entre dispositivos",
    },
    {
      skill: "Pensamiento multidisciplinario",
      level: 88,
      description: "Capacidad para integrar conocimientos de ingeniería en soluciones funcionales"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas curiosas, creativas y con pasión por la tecnología",
      "Individuos metódicos, perseverantes y orientados a la solución de problemas",
      "Personalidades colaborativas, analíticas y con visión de futuro",
      "Personas con interés por la automatización, la robótica y el impacto social de la ingeniería"
    ]
  },
  curiosFact:
    "¿Sabías que la UNMSM lanzó su carrera de Ingeniería Mecatrónica en 2025 con 50 vacantes y convenios internacionales en robótica y tecnología digital? Además, universidades como UPC y UTP ofrecen laboratorios de simulación, impresión 3D y certificaciones en automatización industrial.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería Mecatrónica (10 semestres)",
      "Prácticas profesionales en industrias, hospitales, empresas tecnológicas o centros de investigación",
      "Colegiatura en el Colegio de Ingenieros del Perú",
      "Especialización en robótica, automatización, biomecatrónica, inteligencia artificial o diseño de dispositivos"
    ]
  },
  salaryRange: {
    entry: "S/ 1,800 – S/ 3,500 PEN/mes",
    experienced: "S/ 5,500 – S/ 9,500+ PEN/mes",
    note:
      "Según EstudiaPerú y UNMSM, el ingreso varía por especialidad, tipo de industria, experiencia y certificaciones internacionales"
  },
  relatedCareers: [
    "Ingeniería Electrónica",
    "Ingeniería de Software",
    "Ingeniería de Sistemas de Información",
    "Diseño Industrial",
    "Ciencias de la Computación"
  ]
};

careerDetails["Ingeniería Ambiental"] = {
  title: "Ingeniería Ambiental",
  subtitle: "Sostenibilidad, Tecnología y Protección del Planeta",
  description:
    "La carrera de Ingeniería Ambiental forma profesionales capaces de diagnosticar, prevenir y mitigar los impactos negativos de la actividad humana sobre el entorno natural. En Perú, esta disciplina es clave para el desarrollo sostenible, la gestión de recursos, el cumplimiento normativo y la innovación en procesos limpios en sectores como minería, energía, agroindustria y construcción.",
  workAreas: [
    {
      name: "Gestión Ambiental Empresarial",
      icon: "fa-leaf",
      description: "Diseño de sistemas de gestión ambiental, auditorías, certificaciones ISO y cumplimiento legal",
    },
    {
      name: "Tratamiento de Agua y Residuos",
      icon: "fa-recycle",
      description: "Diseño de plantas de tratamiento, gestión de residuos sólidos y líquidos, y economía circular",
    },
    {
      name: "Evaluación de Impacto Ambiental",
      icon: "fa-file-alt",
      description: "Elaboración de estudios EIA, monitoreo ambiental y planes de mitigación",
    },
    {
      name: "Educación y Consultoría Ambiental",
      icon: "fa-chalkboard-teacher",
      description: "Capacitación, asesoría técnica y diseño de políticas públicas sostenibles"
    }
  ],
  keySkills: [
    {
      skill: "Diagnóstico ambiental",
      level: 95,
      description: "Identificación de riesgos ecológicos y diseño de soluciones sostenibles",
    },
    {
      skill: "Gestión de recursos naturales",
      level: 92,
      description: "Uso eficiente del agua, suelo, aire y biodiversidad en proyectos productivos",
    },
    {
      skill: "Tecnología aplicada",
      level: 90,
      description: "Manejo de software como ArcGIS, AutoCAD Civil 3D, HEC-RAS y herramientas de modelado ambiental",
    },
    {
      skill: "Comunicación interdisciplinaria",
      level: 88,
      description: "Trabajo colaborativo con ingenieros, biólogos, economistas y comunidades"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas comprometidas con el medio ambiente y la justicia ecológica",
      "Individuos analíticos, empáticos y con vocación por el servicio público",
      "Personalidades resilientes, éticas y orientadas a la solución de problemas",
      "Personas con interés por la ciencia, la sostenibilidad y el impacto social"
    ]
  },
  curiosFact:
    "¿Sabías que Ingeniería Ambiental está entre las carreras con mayor impacto social en Perú, pero también enfrenta desafíos salariales si no se combina con especializaciones técnicas o gestión empresarial? Según La República, podría estar entre las menos remuneradas en 2025 si no se implementan políticas de desarrollo adecuadas.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería Ambiental (10 semestres)",
      "Prácticas profesionales en empresas, ONGs, ministerios o consultoras",
      "Colegiatura en el Colegio de Ingenieros del Perú",
      "Especialización en gestión ambiental, tratamiento de residuos, energías renovables o cambio climático"
    ]
  },
  salaryRange: {
    entry: "S/ 1,800 – S/ 3,500 PEN/mes",
    experienced: "S/ 4,500 – S/ 9,090+ PEN/mes",
    note:
      "Según EstudiaPerú y USIL, el ingreso varía por sector, experiencia, ubicación y grado de especialización"
  },
  relatedCareers: [
    "Ingeniería Civil",
    "Ingeniería Química",
    "Ingeniería de Gestión Minera",
    "Biología",
    "Ingeniería Industrial"
  ]
};

careerDetails["Ingeniería de Inteligencia Artificial"] = {
  title: "Ingeniería de Inteligencia Artificial",
  subtitle: "Algoritmos, Automatización y Soluciones Inteligentes",
  description:
    "La carrera de Ingeniería de Inteligencia Artificial forma profesionales capaces de diseñar, entrenar y desplegar sistemas inteligentes que resuelven problemas complejos en diversos sectores. En Perú, esta disciplina está en expansión, con alta demanda en banca, salud, comercio electrónico, telecomunicaciones y educación digital.",
  workAreas: [
    {
      name: "Machine Learning y Deep Learning",
      icon: "fa-brain",
      description: "Diseño de modelos predictivos, redes neuronales y sistemas de aprendizaje automático",
    },
    {
      name: "Procesamiento de Lenguaje Natural",
      icon: "fa-comment-dots",
      description: "Desarrollo de asistentes virtuales, análisis de texto, traducción automática y chatbots",
    },
    {
      name: "Visión Computacional",
      icon: "fa-eye",
      description: "Reconocimiento facial, análisis de imágenes médicas, vehículos autónomos y drones",
    },
    {
      name: "Automatización Inteligente",
      icon: "fa-robot",
      description: "Integración de IA en procesos industriales, servicios digitales y toma de decisiones empresariales"
    }
  ],
  keySkills: [
    {
      skill: "Programación avanzada",
      level: 95,
      description: "Dominio de Python, C++, Java y frameworks como TensorFlow, PyTorch y Scikit-learn",
    },
    {
      skill: "Modelado matemático",
      level: 92,
      description: "Aplicación de álgebra lineal, estadística y cálculo para construir algoritmos eficientes",
    },
    {
      skill: "Gestión de datos",
      level: 90,
      description: "Limpieza, análisis y visualización de grandes volúmenes de datos con herramientas como Pandas y Power BI",
    },
    {
      skill: "Pensamiento abstracto y ético",
      level: 88,
      description: "Diseño de soluciones responsables, seguras y alineadas con valores humanos"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas curiosas, analíticas y con pasión por la tecnología",
      "Individuos persistentes, autodidactas y orientados a la innovación",
      "Personalidades éticas, colaborativas y con visión global",
      "Personas con interés por resolver problemas complejos y transformar industrias"
    ]
  },
  curiosFact:
    "¿Sabías que la UPC ofrece la carrera de Ingeniería de Inteligencia Artificial con mención en Tecnologías Inteligentes para los Negocios y certificaciones internacionales con Google Cloud? Además, sus estudiantes acceden a laboratorios especializados como el FAB LAB y desarrollan proyectos reales desde los primeros ciclos.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería de Inteligencia Artificial (10 semestres)",
      "Prácticas profesionales en empresas tecnológicas, bancos, startups o centros de investigación",
      "Especialización en IA aplicada a negocios, salud, educación, industria o entretenimiento",
      "Certificaciones en cloud computing, machine learning, NLP, visión computacional y ética de IA"
    ]
  },
  salaryRange: {
    entry: "S/ 3,000 – S/ 6,000 PEN/mes",
    experienced: "S/ 8,000 – S/ 18,000+ PEN/mes",
    note:
      "Según La República y UPC, esta carrera lidera en proyección salarial y empleabilidad en Perú para 2025"
  },
  relatedCareers: [
    "Ciencias de la Computación",
    "Ingeniería de Software",
    "Ciberseguridad",
    "Ingeniería de Sistemas de Información",
    "Ingeniería Electrónica"
  ]
};

careerDetails["Administración y Agronegocios"] = {
  title: "Administración y Agronegocios",
  subtitle: "Gestión Rural, Agroexportación y Sostenibilidad",
  description:
    "La carrera de Administración y Agronegocios forma profesionales capaces de liderar empresas agroalimentarias, optimizar cadenas productivas y generar valor en el sector agrícola y ganadero. En Perú, esta disciplina es estratégica para el desarrollo económico, especialmente en regiones con vocación agroexportadora como Ica, Piura, La Libertad y Cajamarca.",
  workAreas: [
    {
      name: "Gestión de Empresas Agroalimentarias",
      icon: "fa-seedling",
      description: "Administración de fincas, cooperativas, agroindustrias y exportadoras",
    },
    {
      name: "Comercio Internacional y Agroexportación",
      icon: "fa-globe",
      description: "Diseño de estrategias comerciales, negociación internacional y logística de exportación",
    },
    {
      name: "Innovación y Desarrollo de Productos",
      icon: "fa-lightbulb",
      description: "Creación de marcas, líneas de alimentos y soluciones sostenibles para el mercado global",
    },
    {
      name: "Gestión Ambiental y Responsabilidad Social",
      icon: "fa-leaf",
      description: "Implementación de buenas prácticas agrícolas, certificaciones y relaciones comunitarias"
    }
  ],
  keySkills: [
    {
      skill: "Gestión empresarial",
      level: 95,
      description: "Planificación, finanzas, marketing y liderazgo en contextos agroindustriales",
    },
    {
      skill: "Conocimiento del sector agrícola",
      level: 92,
      description: "Comprensión de cultivos, procesos productivos y dinámicas del mercado rural",
    },
    {
      skill: "Innovación y sostenibilidad",
      level: 90,
      description: "Diseño de soluciones que equilibran rentabilidad, impacto social y ambiental",
    },
    {
      skill: "Inteligencia comercial",
      level: 88,
      description: "Análisis de tendencias, oportunidades de exportación y posicionamiento de productos"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas emprendedoras, estratégicas y con sensibilidad social",
      "Individuos con vocación por el desarrollo rural y la sostenibilidad",
      "Personalidades creativas, colaborativas y orientadas a resultados",
      "Personas con interés por los alimentos, la biodiversidad y el comercio justo"
    ]
  },
  curiosFact:
    "¿Sabías que los egresados de Administración y Agronegocios pueden alcanzar sueldos de hasta S/17,900 mensuales en Perú si lideran operaciones agroexportadoras o trabajan en organismos internacionales? Aunque es una carrera poco conocida, está entre las más rentables del país.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Administración y Agronegocios (10 semestres)",
      "Prácticas profesionales en agroindustrias, cooperativas, ministerios o empresas exportadoras",
      "Especialización en agroexportación, agronegocios sostenibles, biocomercio o gestión rural",
      "Certificaciones en comercio internacional, seguridad alimentaria, trazabilidad y gestión ambiental"
    ]
  },
  salaryRange: {
    entry: "S/ 2,000 – S/ 4,500 PEN/mes",
    experienced: "S/ 6,500 – S/ 17,900+ PEN/mes",
    note:
      "Según el MTPE y La República, el ingreso varía por especialización, tipo de empresa, experiencia y ubicación geográfica"
  },
  relatedCareers: [
    "Ingeniería Agrónoma",
    "Administración de Empresas",
    "Comercio Internacional",
    "Ingeniería Ambiental",
    "Economía y Finanzas"
  ]
};

careerDetails["Hotelería y Administración"] = {
  title: "Hotelería y Administración",
  subtitle: "Hospitalidad, Gestión Global y Experiencias Memorables",
  description:
    "La carrera de Hotelería y Administración forma profesionales capaces de liderar operaciones turísticas, hoteleras y gastronómicas con enfoque estratégico, multicultural y sostenible. En Perú, esta disciplina es clave para el desarrollo económico, especialmente en regiones con alta afluencia turística como Cusco, Lima, Arequipa y la costa norte.",
  workAreas: [
    {
      name: "Gestión Hotelera y Resort",
      icon: "fa-hotel",
      description: "Administración de hoteles, resorts, hostales y alojamientos boutique",
    },
    {
      name: "Organización de Eventos y Turismo Corporativo",
      icon: "fa-calendar-check",
      description: "Diseño de experiencias, congresos, ferias y viajes de incentivo",
    },
    {
      name: "Gastronomía y Servicios de Alimentos",
      icon: "fa-utensils",
      description: "Gestión de restaurantes, catering, cocina internacional y atención al cliente",
    },
    {
      name: "Turismo Sostenible y Experiencial",
      icon: "fa-globe-americas",
      description: "Diseño de rutas culturales, ecoturismo, turismo vivencial y gestión comunitaria"
    }
  ],
  keySkills: [
    {
      skill: "Gestión operativa",
      level: 95,
      description: "Coordinación de servicios, personal, logística y atención al cliente",
    },
    {
      skill: "Comunicación intercultural",
      level: 92,
      description: "Dominio de idiomas, empatía y manejo de equipos multiculturales",
    },
    {
      skill: "Marketing turístico",
      level: 90,
      description: "Diseño de campañas, posicionamiento de destinos y promoción digital",
    },
    {
      skill: "Innovación en hospitalidad",
      level: 88,
      description: "Aplicación de tecnología, sostenibilidad y diseño de experiencias memorables"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas empáticas, organizadas y con vocación de servicio",
      "Individuos creativos, resilientes y orientados al detalle",
      "Personalidades con gusto por la cultura, el trato humano y la excelencia",
      "Personas con interés por viajar, liderar y crear experiencias únicas"
    ]
  },
  curiosFact:
    "¿Sabías que durante el verano 2025, Hotelería y Administración fue una de las carreras más solicitadas en Perú, con sueldos que alcanzan hasta S/8,026 mensuales según el MTPE? El auge del turismo nacional e internacional ha disparado la demanda de profesionales en este sector.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Hotelería y Administración (10 semestres)",
      "Prácticas profesionales en hoteles, restaurantes, agencias de viajes o aerolíneas",
      "Especialización en gestión hotelera, gastronomía, turismo sostenible o eventos corporativos",
      "Certificaciones en atención al cliente, idiomas, gestión de calidad y marketing turístico"
    ]
  },
  salaryRange: {
    entry: "S/ 1,128 – S/ 3,900 PEN/mes",
    experienced: "S/ 4,500 – S/ 8,026+ PEN/mes",
    note:
      "Según el MTPE, el ingreso varía por experiencia, tipo de establecimiento, ubicación y temporada turística"
  },
  relatedCareers: [
    "Administración de Servicios Turísticos",
    "Gastronomía y Gestión Culinaria",
    "Marketing y Ventas",
    "Administración de Empresas",
    "Comunicación y Periodismo"
  ]
};

careerDetails["Turismo y Administración"] = {
  title: "Turismo y Administración",
  subtitle: "Gestión de Destinos, Cultura y Experiencias Sostenibles",
  description:
    "La carrera de Turismo y Administración forma profesionales capaces de diseñar, gestionar y promover experiencias turísticas memorables, sostenibles y culturalmente enriquecedoras. En Perú, esta disciplina es clave para el desarrollo económico y social, especialmente en regiones con alto valor patrimonial como Cusco, Arequipa, Loreto y la costa norte.",
  workAreas: [
    {
      name: "Gestión de Destinos Turísticos",
      icon: "fa-map-marked-alt",
      description: "Planificación y promoción de rutas, circuitos y atractivos turísticos regionales",
    },
    {
      name: "Agencias de Viajes y Tour Operadores",
      icon: "fa-plane-departure",
      description: "Diseño de paquetes turísticos, atención al cliente y coordinación logística",
    },
    {
      name: "Turismo Cultural y Vivencial",
      icon: "fa-landmark",
      description: "Desarrollo de experiencias auténticas con comunidades locales y patrimonio histórico",
    },
    {
      name: "Turismo Sostenible y Ecoturismo",
      icon: "fa-leaf",
      description: "Gestión de proyectos turísticos con enfoque ambiental, social y económico"
    }
  ],
  keySkills: [
    {
      skill: "Gestión operativa",
      level: 95,
      description: "Coordinación de servicios turísticos, atención al cliente y logística de viajes",
    },
    {
      skill: "Marketing turístico",
      level: 92,
      description: "Promoción de destinos, diseño de campañas y posicionamiento digital",
    },
    {
      skill: "Comunicación intercultural",
      level: 90,
      description: "Dominio de idiomas, empatía y trabajo con públicos diversos",
    },
    {
      skill: "Innovación en experiencias",
      level: 88,
      description: "Diseño de productos turísticos creativos, inclusivos y sostenibles"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas empáticas, organizadas y con vocación de servicio",
      "Individuos curiosos, resilientes y apasionados por la cultura",
      "Personalidades creativas, comunicativas y orientadas al detalle",
      "Personas con interés por viajar, conectar y transformar realidades locales"
    ]
  },
  curiosFact:
    "¿Sabías que Turismo y Administración fue una de las carreras más solicitadas durante el verano 2025 en Perú, con sueldos que alcanzan hasta S/8,026 mensuales según el MTPE? El auge del turismo nacional e internacional ha impulsado la contratación en hoteles, agencias y destinos emergentes.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Turismo y Administración (10 semestres)",
      "Prácticas profesionales en agencias de viajes, hoteles, municipalidades o ministerios",
      "Especialización en turismo cultural, sostenible, gastronómico o corporativo",
      "Certificaciones en idiomas, atención al cliente, gestión de calidad y marketing turístico"
    ]
  },
  salaryRange: {
    entry: "S/ 1,128 – S/ 3,900 PEN/mes",
    experienced: "S/ 4,500 – S/ 8,026+ PEN/mes",
    note:
      "Según el MTPE y GrupoExpro, el ingreso varía por experiencia, tipo de empresa, ubicación y temporada turística"
  },
  relatedCareers: [
    "Hotelería y Administración",
    "Administración de Servicios Turísticos",
    "Gastronomía y Gestión Culinaria",
    "Marketing y Ventas",
    "Comunicación y Periodismo"
  ]
};

careerDetails["Gastronomía y Gestión Culinaria"] = {
  title: "Gastronomía y Gestión Culinaria",
  subtitle: "Creatividad, Cultura y Liderazgo Gastronómico",
  description:
    "La carrera de Gastronomía y Gestión Culinaria forma profesionales capaces de crear experiencias culinarias memorables, liderar operaciones gastronómicas y desarrollar productos innovadores. En Perú, esta disciplina es clave para la identidad cultural, el turismo y la industria alimentaria, con reconocimiento internacional por su diversidad y creatividad.",
  workAreas: [
    {
      name: "Cocina Profesional y Alta Gastronomía",
      icon: "fa-utensils",
      description: "Diseño de platos, técnicas culinarias avanzadas y dirección de cocina",
    },
    {
      name: "Gestión de Restaurantes y Catering",
      icon: "fa-concierge-bell",
      description: "Administración de negocios gastronómicos, control de costos y experiencia del cliente",
    },
    {
      name: "Desarrollo de Productos Alimentarios",
      icon: "fa-lightbulb",
      description: "Innovación en alimentos, empaques, sabores y tendencias saludables",
    },
    {
      name: "Consultoría y Crítica Gastronómica",
      icon: "fa-pen-fancy",
      description: "Evaluación de propuestas culinarias, asesoría a marcas y comunicación gastronómica"
    }
  ],
  keySkills: [
    {
      skill: "Técnicas culinarias",
      level: 95,
      description: "Dominio de cocina peruana, internacional, molecular y saludable",
    },
    {
      skill: "Gestión operativa",
      level: 92,
      description: "Control de insumos, personal, calidad y rentabilidad en cocina",
    },
    {
      skill: "Creatividad gastronómica",
      level: 90,
      description: "Diseño de experiencias sensoriales, menús temáticos y propuestas innovadoras",
    },
    {
      skill: "Cultura alimentaria",
      level: 88,
      description: "Conocimiento de ingredientes, tradiciones culinarias y sostenibilidad"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas creativas, sensibles y apasionadas por el arte culinario",
      "Individuos organizados, resilientes y con vocación de servicio",
      "Personalidades curiosas, colaborativas y orientadas al detalle",
      "Personas con interés por la cultura, la innovación y el bienestar alimentario"
    ]
  },
  curiosFact:
    "¿Sabías que los estudiantes de Gastronomía y Gestión Culinaria en la UPC pueden acceder a prácticas en restaurantes con estrellas Michelin y participar en misiones académicas en Miami, Barcelona y Ciudad de México? Además, la carrera ofrece una formación con triple enfoque: culinario, empresarial y creativo.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Gastronomía y Gestión Culinaria (10 semestres)",
      "Prácticas profesionales en restaurantes, hoteles, empresas de catering o marcas alimentarias",
      "Especialización en cocina peruana, pastelería, gestión gastronómica o innovación alimentaria",
      "Certificaciones en técnicas culinarias, seguridad alimentaria, marketing gastronómico y liderazgo"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 – S/ 3,500 PEN/mes",
    experienced: "S/ 4,500 – S/ 9,000+ PEN/mes",
    note:
      "Según UPC y DondeEstudiar.pe, el ingreso varía por especialidad, tipo de establecimiento, visibilidad profesional y experiencia"
  },
  relatedCareers: [
    "Hotelería y Administración",
    "Turismo y Administración",
    "Nutrición y Dietética",
    "Marketing y Ventas",
  ]
};

careerDetails["Enfermería"] = {
  title: "Enfermería",
  subtitle: "Cuidado Humano, Ciencia y Vocación",
  description:
    "La carrera de Enfermería forma profesionales capaces de brindar atención integral, ética y empática a personas en todas las etapas de la vida. En Perú, esta disciplina es esencial para el sistema de salud, con alta demanda en hospitales, clínicas, centros comunitarios y programas de salud pública.",
  workAreas: [
    {
      name: "Atención Hospitalaria y Clínica",
      icon: "fa-hospital-user",
      description: "Cuidado directo de pacientes, administración de medicamentos y asistencia médica",
    },
    {
      name: "Salud Comunitaria y Preventiva",
      icon: "fa-users",
      description: "Promoción de la salud, campañas de vacunación y atención en zonas rurales",
    },
    {
      name: "Cuidados Especializados",
      icon: "fa-heartbeat",
      description: "Enfermería pediátrica, geriátrica, quirúrgica, obstétrica y cuidados paliativos",
    },
    {
      name: "Gestión y Docencia en Salud",
      icon: "fa-chalkboard-teacher",
      description: "Supervisión de equipos, formación de nuevos profesionales y diseño de políticas sanitarias"
    }
  ],
  keySkills: [
    {
      skill: "Atención clínica",
      level: 95,
      description: "Dominio de procedimientos médicos, monitoreo de signos vitales y primeros auxilios",
    },
    {
      skill: "Empatía y comunicación",
      level: 92,
      description: "Capacidad para acompañar emocionalmente al paciente y coordinar con equipos médicos",
    },
    {
      skill: "Gestión del cuidado",
      level: 90,
      description: "Planificación, seguimiento y evaluación de tratamientos personalizados",
    },
    {
      skill: "Ética y responsabilidad",
      level: 88,
      description: "Actuación profesional con respeto, confidencialidad y compromiso humano"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas empáticas, resilientes y con vocación de servicio",
      "Individuos pacientes, organizados y emocionalmente estables",
      "Personalidades comprometidas, éticas y con fortaleza interior",
      "Personas con interés por el bienestar humano y el trabajo en equipo"
    ]
  },
  curiosFact:
    "¿Sabías que según el MTPE, los enfermeros jóvenes en Perú ganan en promedio S/3,894 mensuales, mientras que los mayores de 30 años alcanzan S/4,784? La experiencia y especialización influyen directamente en el crecimiento salarial.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Enfermería (10 semestres)",
      "Prácticas profesionales en hospitales, clínicas, centros de salud o programas comunitarios",
      "Colegiatura en el Colegio de Enfermeros del Perú",
      "Especialización en cuidados intensivos, salud materna, pediatría, geriatría o gestión hospitalaria"
    ]
  },
  salaryRange: {
    entry: "S/ 1,703 – S/ 3,894 PEN/mes",
    experienced: "S/ 4,784 – S/ 7,733+ PEN/mes",
    note:
      "Según el Ministerio de Trabajo y Promoción del Empleo, los ingresos varían por edad, experiencia, especialización y ubicación geográfica"
  },
  relatedCareers: [
    "Obstetricia",
    "Medicina",
    "Psicología",
    "Nutrición y Dietética",
    "Trabajo Social"
  ]
};

careerDetails["Obstetricia"] = {
  title: "Obstetricia",
  subtitle: "Salud Reproductiva, Empatía y Ciencia Clínica",
  description:
    "La carrera de Obstetricia forma profesionales especializados en el cuidado integral de la salud sexual y reproductiva de la mujer, desde la adolescencia hasta la etapa adulta. En Perú, esta disciplina es esencial para el sistema de salud, con alta demanda en hospitales, centros comunitarios, clínicas privadas y programas de salud pública.",
  workAreas: [
    {
      name: "Atención Prenatal y Posnatal",
      icon: "fa-baby",
      description: "Monitoreo del embarazo, preparación para el parto y acompañamiento en el postparto",
    },
    {
      name: "Asistencia en el Parto",
      icon: "fa-heartbeat",
      description: "Supervisión del trabajo de parto, manejo de emergencias obstétricas y cuidado del recién nacido",
    },
    {
      name: "Salud Sexual y Reproductiva",
      icon: "fa-venus",
      description: "Educación, prevención y atención en planificación familiar, ITS y salud ginecológica",
    },
    {
      name: "Gestión y Docencia en Salud",
      icon: "fa-chalkboard-teacher",
      description: "Supervisión de servicios obstétricos, formación de nuevos profesionales y diseño de políticas públicas"
    }
  ],
  keySkills: [
    {
      skill: "Atención clínica especializada",
      level: 95,
      description: "Dominio de procedimientos obstétricos, control prenatal y manejo de emergencias",
    },
    {
      skill: "Empatía y comunicación",
      level: 92,
      description: "Acompañamiento emocional, escucha activa y orientación a pacientes",
    },
    {
      skill: "Educación en salud",
      level: 90,
      description: "Promoción de prácticas saludables, prevención y trabajo comunitario",
    },
    {
      skill: "Ética y responsabilidad profesional",
      level: 88,
      description: "Actuación con respeto, confidencialidad y compromiso con la vida"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas empáticas, resilientes y con vocación de servicio",
      "Individuos pacientes, organizados y emocionalmente estables",
      "Personalidades comprometidas, éticas y con fortaleza interior",
      "Personas con interés por el bienestar de la mujer, la maternidad y el recién nacido"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú puedes estudiar Obstetricia en más de 10 regiones, incluyendo Lima, Arequipa, Piura y Huancayo? Universidades como UPLA y UTP ofrecen laboratorios de simulación, prácticas en hospitales y programas de intercambio internacional.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Obstetricia (10 semestres)",
      "Prácticas profesionales en hospitales, centros de salud, clínicas o programas comunitarios",
      "Colegiatura en el Colegio de Obstetras del Perú",
      "Especialización en salud materna, neonatología, planificación familiar o gestión hospitalaria"
    ]
  },
  salaryRange: {
    entry: "S/ 1,000 – S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 – S/ 6,500+ PEN/mes",
    note:
      "Según EstudiaPerú, el ingreso varía por experiencia, especialización, tipo de institución y ubicación geográfica"
  },
  relatedCareers: [
    "Enfermería",
    "Medicina",
    "Psicología",
    "Nutrición y Dietética",
    "Trabajo Social"
  ]
};

careerDetails["Farmacia y Bioquímica"] = {
  title: "Farmacia y Bioquímica",
  subtitle: "Ciencia, Salud y Tecnología Farmacéutica",
  description:
    "La carrera de Farmacia y Bioquímica forma profesionales capaces de investigar, formular, producir y controlar medicamentos, cosméticos, alimentos y productos biotecnológicos. En Perú, esta disciplina es clave para la salud pública, la industria farmacéutica y la innovación científica, con alta demanda en hospitales, laboratorios, farmacias y empresas de biotecnología.",
  workAreas: [
    {
      name: "Desarrollo y Producción de Medicamentos",
      icon: "fa-pills",
      description: "Formulación, control de calidad y fabricación de productos farmacéuticos y biotecnológicos",
    },
    {
      name: "Farmacia Clínica y Comunitaria",
      icon: "fa-clinic-medical",
      description: "Dispensación de medicamentos, seguimiento farmacoterapéutico y orientación al paciente",
    },
    {
      name: "Control Sanitario y Legislación",
      icon: "fa-balance-scale",
      description: "Supervisión de normativas, tecnovigilancia, farmacovigilancia y regulación sanitaria",
    },
    {
      name: "Investigación y Bioquímica Aplicada",
      icon: "fa-flask",
      description: "Estudios clínicos, toxicología, microbiología y desarrollo de nuevos compuestos"
    }
  ],
  keySkills: [
    {
      skill: "Química farmacéutica",
      level: 95,
      description: "Dominio de formulación, análisis y síntesis de compuestos activos",
    },
    {
      skill: "Bioquímica clínica",
      level: 92,
      description: "Interpretación de procesos metabólicos, análisis de laboratorio y diagnóstico molecular",
    },
    {
      skill: "Normativa sanitaria",
      level: 90,
      description: "Aplicación de leyes y regulaciones nacionales e internacionales en salud",
    },
    {
      skill: "Investigación científica",
      level: 88,
      description: "Diseño de estudios, validación de resultados y publicación académica"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas metódicas, éticas y con vocación por la salud",
      "Individuos analíticos, pacientes y comprometidos con la ciencia",
      "Personalidades curiosas, responsables y orientadas al detalle",
      "Personas con interés por la química, la biología y el bienestar social"
    ]
  },
  curiosFact:
    "¿Sabías que los egresados de Farmacia y Bioquímica pueden trabajar en investigación biomédica, desarrollo de vacunas, control de alimentos y cosméticos, además de ejercer como Químico Farmacéutico en farmacias y hospitales? La carrera está alineada con estándares internacionales y ofrece certificaciones progresivas desde el quinto ciclo.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Farmacia y Bioquímica (10 semestres)",
      "Prácticas profesionales en laboratorios, farmacias, hospitales o industrias químicas",
      "Título profesional de Químico Farmacéutico",
      "Especialización en farmacología, biotecnología, toxicología, cosmética o gestión sanitaria"
    ]
  },
  salaryRange: {
    entry: "S/ 1,800 – S/ 3,800 PEN/mes",
    experienced: "S/ 4,500 – S/ 9,000+ PEN/mes",
    note:
      "Según UTP y UPCH, el ingreso varía por especialización, tipo de institución, experiencia y ubicación geográfica"
  },
  relatedCareers: [
    "Medicina",
    "Enfermería",
    "Biología",
    "Ingeniería Química",
    "Nutrición y Dietética"
  ]
};

careerDetails["Biología"] = {
  title: "Biología",
  subtitle: "Ciencia de la Vida, Investigación y Conservación",
  description:
    "La carrera de Biología forma profesionales capaces de estudiar los organismos vivos, sus procesos vitales y su interacción con el medio ambiente. En Perú, esta disciplina es clave para la conservación de la biodiversidad, la investigación científica, la salud pública y el desarrollo sostenible, con oportunidades en laboratorios, universidades, ONGs, industrias y entidades gubernamentales.",
  workAreas: [
    {
      name: "Investigación Científica",
      icon: "fa-flask",
      description: "Estudios en genética, microbiología, biotecnología, ecología y evolución",
    },
    {
      name: "Conservación y Medio Ambiente",
      icon: "fa-leaf",
      description: "Gestión de ecosistemas, monitoreo de especies y restauración ambiental",
    },
    {
      name: "Biología Molecular y Celular",
      icon: "fa-dna",
      description: "Análisis de procesos celulares, ingeniería genética y diagnóstico biomédico",
    },
    {
      name: "Educación y Divulgación Científica",
      icon: "fa-chalkboard-teacher",
      description: "Docencia, museología, comunicación científica y formación ambiental"
    }
  ],
  keySkills: [
    {
      skill: "Método científico",
      level: 95,
      description: "Formulación de hipótesis, diseño experimental y análisis de resultados",
    },
    {
      skill: "Trabajo en laboratorio y campo",
      level: 92,
      description: "Manejo de equipos, técnicas de muestreo y análisis de datos biológicos",
    },
    {
      skill: "Pensamiento crítico",
      level: 90,
      description: "Evaluación de evidencia, interpretación de fenómenos y resolución de problemas",
    },
    {
      skill: "Comunicación científica",
      level: 88,
      description: "Redacción de informes, divulgación y colaboración interdisciplinaria"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas curiosas, observadoras y apasionadas por la naturaleza",
      "Individuos pacientes, metódicos y comprometidos con la ciencia",
      "Personalidades éticas, resilientes y con vocación investigadora",
      "Personas con interés por la biodiversidad, la salud y el impacto ambiental"
    ]
  },
  curiosFact:
    "¿Sabías que los biólogos en Perú pueden trabajar con imágenes satelitales, telemetría, microscopía electrónica y modelos informáticos para estudiar ecosistemas, enfermedades y especies en peligro? La carrera combina trabajo de campo, laboratorio y tecnología avanzada.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Biología (10 semestres)",
      "Prácticas profesionales en laboratorios, reservas naturales, universidades o centros de salud",
      "Especialización en biología marina, genética, ecología, microbiología o biotecnología",
      "Certificaciones en bioseguridad, manejo de fauna, análisis molecular o conservación"
    ]
  },
  salaryRange: {
    entry: "S/ 1,700 – S/ 3,500 PEN/mes",
    experienced: "S/ 4,500 – S/ 6,000+ PEN/mes",
    note:
      "Según EstudiaPerú, el ingreso varía por especialización, tipo de institución, experiencia y ubicación geográfica"
  },
  relatedCareers: [
    "Biotecnología",
    "Ingeniería Ambiental",
    "Medicina Veterinaria",
    "Farmacia y Bioquímica",
    "Medicina"
  ]
};

careerDetails["Medicina Veterinaria"] = {
  title: "Medicina Veterinaria",
  subtitle: "Salud Animal, Ciencia y Compromiso Ético",
  description:
    "La carrera de Medicina Veterinaria forma profesionales capaces de diagnosticar, tratar y prevenir enfermedades en animales, así como de contribuir a la salud pública, la producción animal y la conservación ambiental. En Perú, esta disciplina es esencial en zonas rurales y urbanas, con alta demanda en clínicas, laboratorios, granjas, zoológicos y entidades gubernamentales.",
  workAreas: [
    {
      name: "Clínica Veterinaria",
      icon: "fa-stethoscope",
      description: "Atención médica, cirugía, vacunación y rehabilitación de animales domésticos y exóticos",
    },
    {
      name: "Producción y Sanidad Animal",
      icon: "fa-cow",
      description: "Gestión de granjas, control sanitario, reproducción y nutrición animal",
    },
    {
      name: "Salud Pública y Zoonosis",
      icon: "fa-shield-virus",
      description: "Prevención de enfermedades transmisibles entre animales y humanos, vigilancia epidemiológica",
    },
    {
      name: "Conservación y Fauna Silvestre",
      icon: "fa-paw",
      description: "Protección de especies nativas, manejo de hábitats y trabajo en reservas naturales"
    }
  ],
  keySkills: [
    {
      skill: "Diagnóstico clínico",
      level: 95,
      description: "Evaluación de síntomas, interpretación de pruebas y tratamiento de patologías animales",
    },
    {
      skill: "Cirugía y procedimientos médicos",
      level: 92,
      description: "Intervenciones quirúrgicas, anestesia, curaciones y manejo postoperatorio",
    },
    {
      skill: "Bioseguridad y ética profesional",
      level: 90,
      description: "Aplicación de protocolos sanitarios, bienestar animal y responsabilidad social",
    },
    {
      skill: "Investigación y laboratorio",
      level: 88,
      description: "Análisis microbiológico, parasitológico y genético en animales y alimentos"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas empáticas, pacientes y con amor por los animales",
      "Individuos resilientes, observadores y comprometidos con la salud pública",
      "Personalidades éticas, metódicas y con vocación científica",
      "Personas con interés por la biodiversidad, la medicina y el impacto social"
    ]
  },
  curiosFact:
    "¿Sabías que Medicina Veterinaria no solo se enfoca en mascotas? En Perú, los veterinarios también trabajan en producción animal, investigación biomédica, control de alimentos y conservación de especies silvestres.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Medicina Veterinaria (10 semestres)",
      "Prácticas profesionales en clínicas, laboratorios, granjas, zoológicos o instituciones públicas",
      "Colegiatura en el Colegio Médico Veterinario del Perú",
      "Especialización en cirugía, salud pública, producción animal, fauna silvestre o biotecnología"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 – S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 – S/ 6,500+ PEN/mes",
    note:
      "Según EstudiaPerú, el ingreso varía por especialización, tipo de institución, experiencia y ubicación geográfica"
  },
  relatedCareers: [
    "Biología",
    "Medicina",
    "Ingeniería Ambiental",
    "Farmacia y Bioquímica",
    "Nutrición y Dietética"
  ]
};

careerDetails["Nutrición y Dietética"] = {
  title: "Nutrición y Dietética",
  subtitle: "Salud Integral, Ciencia de los Alimentos y Bienestar Social",
  description:
    "La carrera de Nutrición y Dietética forma profesionales capaces de promover estilos de vida saludables, prevenir enfermedades y mejorar la calidad de vida a través de la alimentación. En Perú, esta disciplina es clave para enfrentar los desafíos nutricionales del país, con alta demanda en hospitales, clínicas, programas sociales, industrias alimentarias y centros deportivos.",
  workAreas: [
    {
      name: "Nutrición Clínica",
      icon: "fa-user-md",
      description: "Evaluación nutricional, prescripción dietética y seguimiento de pacientes en hospitales y clínicas",
    },
    {
      name: "Nutrición Comunitaria",
      icon: "fa-users",
      description: "Diseño de programas de salud pública, campañas educativas y atención en zonas vulnerables",
    },
    {
      name: "Gestión de Servicios de Alimentación",
      icon: "fa-concierge-bell",
      description: "Administración de comedores, catering, control de calidad y seguridad alimentaria",
    },
    {
      name: "Nutrición Deportiva y Bienestar",
      icon: "fa-dumbbell",
      description: "Planificación de dietas para atletas, asesoría en fitness y promoción de hábitos saludables"
    }
  ],
  keySkills: [
    {
      skill: "Evaluación nutricional",
      level: 95,
      description: "Diagnóstico del estado nutricional mediante indicadores clínicos, bioquímicos y antropométricos",
    },
    {
      skill: "Diseño de planes alimentarios",
      level: 92,
      description: "Elaboración de dietas personalizadas según edad, condición médica y estilo de vida",
    },
    {
      skill: "Gestión alimentaria",
      level: 90,
      description: "Supervisión de procesos de producción, higiene y calidad en servicios de alimentación",
    },
    {
      skill: "Educación en salud",
      level: 88,
      description: "Promoción de hábitos saludables y prevención de enfermedades crónicas"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas empáticas, pacientes y comprometidas con el bienestar humano",
      "Individuos organizados, comunicativos y con vocación de servicio",
      "Personalidades éticas, observadoras y con sensibilidad social",
      "Personas con interés por la ciencia, la salud y el impacto comunitario"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú puedes obtener certificaciones progresivas en Nutrición desde el sexto ciclo, incluyendo títulos como Técnico en Nutrición y Coach en Salud? Además, universidades como UCH y Wiener ofrecen prácticas en hospitales de nivel III y convenios internacionales con más de 75 instituciones educativas.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Nutrición y Dietética (10 semestres)",
      "Prácticas profesionales en hospitales, clínicas, programas sociales, industrias o centros deportivos",
      "Colegiatura en el Colegio de Nutricionistas del Perú",
      "Especialización en nutrición clínica, comunitaria, deportiva, pediátrica o gestión alimentaria"
    ]
  },
  salaryRange: {
    entry: "S/ 1,500 – S/ 3,200 PEN/mes",
    experienced: "S/ 4,000 – S/ 7,500+ PEN/mes",
    note:
      "Según UPN y UCH, el ingreso varía por especialización, tipo de institución, experiencia y ubicación geográfica"
  },
  relatedCareers: [
    "Enfermería",
    "Psicología",
    "Farmacia y Bioquímica",
    "Medicina",
    "Gastronomía y Gestión Culinaria"
  ]
};

careerDetails["Odontología"] = {
  title: "Odontología",
  subtitle: "Salud Bucal, Estética y Ciencia Clínica",
  description:
    "La carrera de Odontología forma profesionales capaces de prevenir, diagnosticar y tratar enfermedades bucodentales, así como de mejorar la estética y funcionalidad oral. En Perú, esta disciplina es esencial para la salud pública y privada, con alta demanda en clínicas, hospitales, consultorios, programas comunitarios y centros estéticos.",
  workAreas: [
    {
      name: "Odontología General y Preventiva",
      icon: "fa-tooth",
      description: "Evaluación, limpieza, diagnóstico y educación para la salud bucal",
    },
    {
      name: "Ortodoncia y Estética Dental",
      icon: "fa-smile",
      description: "Corrección de maloclusiones, diseño de sonrisa y tratamientos cosméticos",
    },
    {
      name: "Cirugía Bucal y Maxilofacial",
      icon: "fa-user-injured",
      description: "Extracciones complejas, implantes dentales y reconstrucción facial",
    },
    {
      name: "Odontopediatría y Rehabilitación",
      icon: "fa-child",
      description: "Atención especializada a niños, adultos mayores y pacientes con necesidades especiales"
    }
  ],
  keySkills: [
    {
      skill: "Diagnóstico clínico",
      level: 95,
      description: "Identificación de patologías bucodentales mediante exploración y radiografías",
    },
    {
      skill: "Procedimientos odontológicos",
      level: 92,
      description: "Dominio de técnicas restaurativas, quirúrgicas y estéticas",
    },
    {
      skill: "Empatía y comunicación",
      level: 90,
      description: "Acompañamiento emocional, orientación al paciente y manejo del dolor",
    },
    {
      skill: "Gestión de consultorio",
      level: 88,
      description: "Administración de recursos, atención al cliente y cumplimiento normativo"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas empáticas, pacientes y con vocación por el bienestar humano",
      "Individuos metódicos, resilientes y orientados al detalle",
      "Personalidades éticas, comunicativas y con sensibilidad estética",
      "Personas con interés por la ciencia médica, la salud pública y la transformación personal"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú puedes estudiar Odontología en universidades como San Marcos, Cayetano Heredia, UPC y Wiener, con acceso a laboratorios de simulación, prácticas clínicas desde los primeros ciclos y convenios internacionales? La carrera tiene una duración de 5 años y permite especializaciones en ortodoncia, cirugía, estética y rehabilitación.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Odontología (10 semestres)",
      "Prácticas profesionales en clínicas, hospitales, centros comunitarios o consultorios privados",
      "Colegiatura en el Colegio Odontológico del Perú",
      "Especialización en ortodoncia, cirugía maxilofacial, odontopediatría, estética dental o salud pública"
    ]
  },
  salaryRange: {
    entry: "S/ 1,800 – S/ 3,500 PEN/mes",
    experienced: "S/ 5,000 – S/ 10,000+ PEN/mes",
    note:
      "Según PerúDentistry y MiCertificado.pe, el ingreso varía por especialización, tipo de práctica, experiencia y ubicación geográfica"
  },
  relatedCareers: [
    "Medicina",
    "Enfermería",
    "Farmacia y Bioquímica",
    "Psicología",
    "Nutrición y Dietética"
  ]
};

careerDetails["Traducción e Interpretación Profesional"] = {
  title: "Traducción e Interpretación Profesional",
  subtitle: "Multilingüismo, Precisión y Puentes Culturales",
  description:
    "La carrera de Traducción e Interpretación Profesional forma expertos en comunicación multilingüe capaces de traducir textos especializados y realizar interpretación oral en tiempo real. En Perú, esta disciplina es clave para el comercio internacional, la diplomacia, los medios, la educación y la tecnología, con alta demanda en empresas, organismos internacionales, editoriales y productoras audiovisuales.",
  workAreas: [
    {
      name: "Traducción Técnica y Especializada",
      icon: "fa-file-alt",
      description: "Traducción de documentos legales, médicos, científicos, financieros y tecnológicos",
    },
    {
      name: "Interpretación Simultánea y Consecutiva",
      icon: "fa-headset",
      description: "Traducción oral en conferencias, eventos diplomáticos, juicios y medios de comunicación",
    },
    {
      name: "Localización y Subtitulación",
      icon: "fa-film",
      description: "Adaptación de contenidos audiovisuales, videojuegos y software a distintos idiomas y culturas",
    },
    {
      name: "Gestión de Proyectos Lingüísticos",
      icon: "fa-project-diagram",
      description: "Coordinación de equipos de traductores, uso de herramientas CAT y control de calidad"
    }
  ],
  keySkills: [
    {
      skill: "Dominio multilingüe",
      level: 95,
      description: "Manejo avanzado de inglés y una segunda lengua (francés, portugués, chino o quechua)",
    },
    {
      skill: "Precisión lingüística",
      level: 92,
      description: "Capacidad para transmitir el sentido, tono y estilo del mensaje original sin errores",
    },
    {
      skill: "Tecnología aplicada",
      level: 90,
      description: "Uso de software como SDL Trados, MemoQ, Terminus y cabinas de interpretación",
    },
    {
      skill: "Adaptación cultural",
      level: 88,
      description: "Sensibilidad para ajustar el lenguaje según el público, contexto y cultura de destino"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas detallistas, empáticas y con pasión por los idiomas",
      "Individuos con pensamiento rápido, memoria auditiva y capacidad de concentración",
      "Personalidades éticas, curiosas y con vocación por la comunicación intercultural",
      "Personas con interés por la diplomacia, el arte, la tecnología y los negocios globales"
    ]
  },
  curiosFact:
    "¿Sabías que la UPC es la única universidad en Latinoamérica acreditada por CIUTI, la red global de escuelas de traducción e interpretación de élite? Esto permite a sus egresados acceder a oportunidades internacionales en organismos como la ONU, la UE y empresas multinacionales.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Traducción e Interpretación Profesional (10 semestres)",
      "Prácticas profesionales en embajadas, productoras, editoriales, empresas o instituciones públicas",
      "Certificaciones en interpretación simultánea, subtitulación, localización o gestión de proyectos",
      "Especialización en traducción jurídica, médica, audiovisual, literaria o técnica"
    ]
  },
  salaryRange: {
    entry: "S/ 2,000 – S/ 3,000 PEN/mes",
    experienced: "S/ 4,000 – S/ 7,500+ PEN/mes",
    note:
      "Según EstudiaPerú y UPC, el ingreso varía por idioma, especialización, tipo de cliente y experiencia"
  },
  relatedCareers: [
    "Comunicación y Periodismo",
    "Comunicación y Fotografía",
    "Publicidad y Marketing Creativo",
    "Administración de Empresas",
    "Ciencias Políticas"
  ]
};

careerDetails["Comunicación y Periodismo"] = {
  title: "Comunicación y Periodismo",
  subtitle: "Narrativas, Veracidad y Transformación Digital",
  description:
    "La carrera de Comunicación y Periodismo forma profesionales capaces de investigar, interpretar y comunicar hechos relevantes con ética, creatividad y dominio tecnológico. En Perú, esta disciplina es clave para fortalecer la democracia, informar con responsabilidad y generar contenido en medios tradicionales y digitales, con alta demanda en prensa, radio, televisión, redes sociales, agencias y entidades públicas.",
  workAreas: [
    {
      name: "Periodismo Digital y Multimedia",
      icon: "fa-globe",
      description: "Creación de contenido informativo para plataformas web, redes sociales y medios interactivos",
    },
    {
      name: "Investigación y Reportería",
      icon: "fa-search",
      description: "Cobertura de noticias, entrevistas, crónicas y análisis en profundidad",
    },
    {
      name: "Producción Audiovisual",
      icon: "fa-video",
      description: "Guion, grabación, edición y difusión de contenido en radio, TV y streaming",
    },
    {
      name: "Comunicación Estratégica",
      icon: "fa-bullhorn",
      description: "Diseño de campañas, manejo de crisis y gestión de imagen institucional"
    }
  ],
  keySkills: [
    {
      skill: "Redacción y narrativa",
      level: 95,
      description: "Dominio del lenguaje escrito, estilo periodístico y construcción de historias relevantes",
    },
    {
      skill: "Análisis crítico",
      level: 92,
      description: "Evaluación de fuentes, verificación de datos y contextualización de hechos",
    },
    {
      skill: "Tecnología aplicada",
      level: 90,
      description: "Uso de herramientas como Adobe Premiere, Audacity, Canva, WordPress y redes sociales",
    },
    {
      skill: "Comunicación interpersonal",
      level: 88,
      description: "Entrevistas, trabajo en equipo, empatía y manejo de públicos diversos"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas curiosas, observadoras y comprometidas con la verdad",
      "Individuos creativos, resilientes y con vocación de servicio público",
      "Personalidades éticas, comunicativas y con sensibilidad social",
      "Personas con interés por la cultura, la política, el arte y la transformación digital"
    ]
  },
  curiosFact:
    "¿Sabías que la UPC tiene una alianza con El Comercio y la UPN con CNN para que sus estudiantes publiquen en medios reales y simulen coberturas en vivo? Además, ambas universidades ofrecen laboratorios de TV, radio, fotografía y redacción digital.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Comunicación y Periodismo (10 semestres)",
      "Prácticas profesionales en medios, agencias, ONGs, empresas o instituciones públicas",
      "Especialización en periodismo digital, audiovisual, político, cultural o de investigación",
      "Certificaciones en producción multimedia, análisis de datos, redacción creativa y ética periodística"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 – S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 – S/ 6,500+ PEN/mes",
    note:
      "Según UPN y DondeEstudiar.pe, el ingreso varía por medio, especialización, visibilidad profesional y experiencia"
  },
  relatedCareers: [
    "Publicidad y Marketing Creativo",
    "Comunicación Audiovisual",
    "Traducción e Interpretación Profesional",
    "Ciencias Políticas",
    "Comunicación y Fotografía"
  ]
};

careerDetails["Comunicación y Fotografía"] = {
  title: "Comunicación y Fotografía",
  subtitle: "Narrativa Visual, Cultura y Tecnología Creativa",
  description:
    "La carrera de Comunicación y Fotografía forma profesionales capaces de contar historias visuales con impacto cultural, estético y comunicacional. En Perú, esta disciplina combina arte, tecnología y estrategia, con alta demanda en medios digitales, publicidad, moda, periodismo visual, fotografía documental y emprendimientos creativos.",
  workAreas: [
    {
      name: "Fotografía Editorial y Publicitaria",
      icon: "fa-camera-retro",
      description: "Producción de imágenes para revistas, marcas, campañas y redes sociales",
    },
    {
      name: "Narrativa Documental y Visual",
      icon: "fa-image",
      description: "Cobertura de historias humanas, sociales y culturales con enfoque ético y artístico",
    },
    {
      name: "Dirección de Fotografía Audiovisual",
      icon: "fa-video",
      description: "Diseño de atmósferas visuales en cine, televisión, videoclips y contenido digital",
    },
    {
      name: "Gestión de Proyectos Fotográficos",
      icon: "fa-project-diagram",
      description: "Curaduría, edición, producción y difusión de obras fotográficas en medios y exposiciones"
    }
  ],
  keySkills: [
    {
      skill: "Técnica fotográfica",
      level: 95,
      description: "Dominio de iluminación, composición, edición y manejo de cámaras digitales y analógicas",
    },
    {
      skill: "Narrativa visual",
      level: 92,
      description: "Capacidad para construir relatos visuales con intención comunicativa y estética",
    },
    {
      skill: "Tecnología creativa",
      level: 90,
      description: "Uso de software como Lightroom, Photoshop, Capture One y herramientas de impresión digital",
    },
    {
      skill: "Cultura visual y crítica",
      level: 88,
      description: "Análisis de imágenes, historia de la fotografía y sensibilidad artística"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas creativas, sensibles y con pasión por la imagen",
      "Individuos observadores, pacientes y con vocación narrativa",
      "Personalidades curiosas, éticas y comprometidas con el entorno social",
      "Personas con interés por el arte, la comunicación y la innovación visual"
    ]
  },
  curiosFact:
    "¿Sabías que la UPC es la única universidad en Perú que ofrece el grado profesional en Comunicación y Fotografía? Sus estudiantes acceden a laboratorios analógicos, equipos PROFOTO, convenios internacionales y festivales como el de Valparaíso.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Comunicación y Fotografía (10 semestres)",
      "Prácticas profesionales en medios, agencias, productoras, editoriales o estudios independientes",
      "Especialización en fotografía documental, publicitaria, artística, audiovisual o de moda",
      "Certificaciones en edición digital, dirección de fotografía, gestión cultural y narrativa visual"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 – S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 – S/ 7,000+ PEN/mes",
    note:
      "Según UPC y Ponte en Carrera, el ingreso varía por especialización, visibilidad profesional, tipo de cliente y experiencia"
  },
  relatedCareers: [
    "Comunicación Audiovisual",
    "Diseño Gráfico y Multimedia",
    "Publicidad y Marketing Creativo",
    "Comunicación y Periodismo",
    "Bellas Artes"
  ]
};

careerDetails["Diseño Industrial"] = {
  title: "Diseño Industrial",
  subtitle: "Innovación Funcional, Estética y Producción Responsable",
  description:
    "La carrera de Diseño Industrial forma profesionales capaces de crear productos funcionales, estéticos y sostenibles que respondan a necesidades reales del mercado. En Perú, esta disciplina es clave para mejorar la competitividad de las empresas, impulsar la innovación y fortalecer la identidad cultural en sectores como manufactura, tecnología, mobiliario, moda y packaging.",
  workAreas: [
    {
      name: "Diseño de Productos",
      icon: "fa-cube",
      description: "Creación de objetos funcionales, ergonómicos y estéticamente atractivos para uso cotidiano o especializado",
    },
    {
      name: "Diseño de Mobiliario y Espacios",
      icon: "fa-chair",
      description: "Desarrollo de muebles, exhibidores y soluciones espaciales para hogares, oficinas y comercios",
    },
    {
      name: "Packaging y Diseño Sustentable",
      icon: "fa-box-open",
      description: "Diseño de envases, embalajes y sistemas de distribución con enfoque ecológico y comercial",
    },
    {
      name: "Prototipado y Producción",
      icon: "fa-tools",
      description: "Modelado 3D, impresión, pruebas de materiales y supervisión de procesos industriales"
    }
  ],
  keySkills: [
    {
      skill: "Creatividad aplicada",
      level: 95,
      description: "Generación de ideas innovadoras con enfoque funcional, estético y social",
    },
    {
      skill: "Modelado y prototipado",
      level: 92,
      description: "Uso de software CAD, impresión 3D, corte láser y técnicas de fabricación artesanal e industrial",
    },
    {
      skill: "Gestión de proyectos",
      level: 90,
      description: "Planificación, costos, cronogramas y coordinación con equipos multidisciplinarios",
    },
    {
      skill: "Pensamiento crítico y observación",
      level: 88,
      description: "Análisis de necesidades del usuario, tendencias del mercado y viabilidad técnica"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas creativas, observadoras y con sensibilidad estética",
      "Individuos curiosos, perseverantes y orientados a la mejora continua",
      "Personalidades colaborativas, éticas y con vocación por el diseño responsable",
      "Personas con interés por la innovación, la cultura material y el impacto social"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú puedes estudiar Diseño Industrial en la PUCP, UPC, UPN y Toulouse Lautrec, con acceso a laboratorios de fabricación digital, talleres de materiales y convenios internacionales? Además, esta carrera está entre las más versátiles en cuanto a empleabilidad creativa.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Diseño Industrial (10 semestres)",
      "Prácticas profesionales en empresas de diseño, industrias, estudios creativos o emprendimientos propios",
      "Especialización en diseño de producto, mobiliario, packaging, innovación social o sostenibilidad",
      "Certificaciones en software CAD, impresión 3D, gestión de diseño y metodologías ágiles"
    ]
  },
  salaryRange: {
    entry: "S/ 1,000 – S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 – S/ 6,500+ PEN/mes",
    note:
      "Según EstudiaPerú y DondeEstudiar.pe, el ingreso varía por especialización, tipo de empresa, experiencia y visibilidad profesional"
  },
  relatedCareers: [
    "Diseño Gráfico y Multimedia",
    "Arquitectura",
    "Diseño Profesional de Interiores",
    "Ingeniería Mecatrónica",
    "Publicidad y Marketing Creativo"
  ]
};

careerDetails["Diseño Profesional de Interiores"] = {
  title: "Diseño Profesional de Interiores",
  subtitle: "Espacios Funcionales, Estéticos y Emocionales",
  description:
    "La carrera de Diseño Profesional de Interiores forma expertos en la creación de ambientes que combinan funcionalidad, estética y bienestar. En Perú, esta disciplina es clave para transformar viviendas, oficinas, locales comerciales y espacios públicos, con alta demanda en estudios de arquitectura, constructoras, marcas de retail, hoteles y emprendimientos creativos.",
  workAreas: [
    {
      name: "Diseño Residencial y Comercial",
      icon: "fa-home",
      description: "Creación de espacios habitables, tiendas, restaurantes y oficinas con identidad propia",
    },
    {
      name: "Diseño de Mobiliario y Equipamiento",
      icon: "fa-couch",
      description: "Desarrollo de piezas funcionales y decorativas adaptadas al usuario y al entorno",
    },
    {
      name: "Iluminación y Ambientación",
      icon: "fa-lightbulb",
      description: "Diseño de atmósferas sensoriales mediante luz, color, texturas y materiales",
    },
    {
      name: "Gestión de Proyectos Espaciales",
      icon: "fa-drafting-compass",
      description: "Supervisión de obras, coordinación con proveedores y cumplimiento de normativas"
    }
  ],
  keySkills: [
    {
      skill: "Creatividad espacial",
      level: 95,
      description: "Capacidad para imaginar y transformar ambientes con sentido estético y funcional",
    },
    {
      skill: "Tecnología aplicada",
      level: 92,
      description: "Dominio de software como AutoCAD, SketchUp, Revit, Lumion y Adobe Suite",
    },
    {
      skill: "Gestión de diseño",
      level: 90,
      description: "Planificación de proyectos, presupuestos, cronogramas y coordinación multidisciplinaria",
    },
    {
      skill: "Sensibilidad estética",
      level: 88,
      description: "Conocimiento de tendencias, estilos, materiales y composición visual"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas creativas, detallistas y con sensibilidad artística",
      "Individuos organizados, empáticos y orientados al bienestar del usuario",
      "Personalidades curiosas, resilientes y con vocación transformadora",
      "Personas con interés por el diseño, la arquitectura, la cultura y la innovación"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú puedes estudiar Diseño Profesional de Interiores en universidades como UTP, UPC y Toulouse Lautrec, con acceso a laboratorios de fabricación digital, talleres de materiales, simuladores de iluminación y convenios internacionales? Esta carrera combina arte, técnica y estrategia.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Diseño Profesional de Interiores (10 semestres)",
      "Prácticas profesionales en estudios de arquitectura, constructoras, marcas de diseño o emprendimientos propios",
      "Especialización en diseño residencial, comercial, hotelero, institucional o escenográfico",
      "Certificaciones en software CAD, diseño sostenible, gestión de obra y ambientación emocional"
    ]
  },
  salaryRange: {
    entry: "S/ 1,200 – S/ 2,800 PEN/mes",
    experienced: "S/ 3,500 – S/ 6,500+ PEN/mes",
    note:
      "Según UTP y DondeEstudiar.pe, el ingreso varía por especialización, tipo de cliente, experiencia y visibilidad profesional"
  },
  relatedCareers: [
    "Diseño Gráfico y Multimedia",
    "Arquitectura",
    "Diseño Profesional de Interiores",
    "Ingeniería Mecatrónica",
    "Publicidad y Marketing Creativo"
  ]
};

careerDetails["Ciencias Políticas"] = {
  title: "Ciencias Políticas",
  subtitle: "Gobernanza, Sociedad y Estrategia Global",
  description:
    "La carrera de Ciencias Políticas forma profesionales capaces de analizar, diseñar y liderar procesos políticos, sociales y económicos con enfoque ético, estratégico y multidisciplinario. En Perú, esta disciplina es clave para fortalecer la democracia, gestionar instituciones públicas y privadas, y participar en organismos nacionales e internacionales.",
  workAreas: [
    {
      name: "Gestión Pública y Políticas Sociales",
      icon: "fa-landmark",
      description: "Diseño, implementación y evaluación de políticas públicas en gobiernos locales y nacionales",
    },
    {
      name: "Relaciones Internacionales y Diplomacia",
      icon: "fa-globe",
      description: "Representación del país ante organismos internacionales, análisis geopolítico y cooperación global",
    },
    {
      name: "Comunicación y Marketing Político",
      icon: "fa-bullhorn",
      description: "Diseño de campañas, manejo de imagen pública y asesoría estratégica a líderes y partidos",
    },
    {
      name: "Investigación y Análisis Político",
      icon: "fa-chart-line",
      description: "Estudios de opinión, análisis de coyuntura, prospectiva política y asesoría institucional"
    }
  ],
  keySkills: [
    {
      skill: "Pensamiento crítico",
      level: 95,
      description: "Capacidad para analizar contextos complejos, identificar problemas y proponer soluciones",
    },
    {
      skill: "Gestión institucional",
      level: 92,
      description: "Conocimiento del funcionamiento del Estado, administración pública y liderazgo organizacional",
    },
    {
      skill: "Comunicación estratégica",
      level: 90,
      description: "Manejo de discursos, medios, redes sociales y relaciones con diversos públicos",
    },
    {
      skill: "Análisis internacional",
      level: 88,
      description: "Comprensión de dinámicas globales, tratados, conflictos y cooperación entre países"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas analíticas, empáticas y comprometidas con el cambio social",
      "Individuos resilientes, diplomáticos y con vocación de servicio público",
      "Personalidades éticas, curiosas y con sensibilidad política",
      "Personas con interés por la justicia, la gobernanza y los desafíos globales"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú puedes estudiar Ciencias Políticas en universidades como PUCP, UNMSM, Villarreal, Científica del Sur y Ruiz de Montoya? Algunas ofrecen enfoques en relaciones internacionales, gestión pública y análisis estratégico con docentes vinculados a organismos como la ONU y la OEA.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ciencias Políticas (10 semestres)",
      "Prácticas profesionales en ministerios, ONGs, embajadas, partidos políticos o medios de comunicación",
      "Especialización en políticas públicas, relaciones internacionales, comunicación política o análisis electoral",
      "Certificaciones en gestión pública, negociación internacional, análisis de datos y liderazgo político"
    ]
  },
  salaryRange: {
    entry: "S/ 1,900 – S/ 3,500 PEN/mes",
    experienced: "S/ 4,500 – S/ 9,000+ PEN/mes",
    note:
      "Según EstudiaPerú, el ingreso varía por especialización, tipo de institución, visibilidad pública y experiencia"
  },
  relatedCareers: [
    "Derecho",
    "Comunicación y Periodismo",
    "Sociología y Antropología",
    "Publicidad y Marketing Creativo",
    "Administración de Empresas"
  ]
};

careerDetails["Ciberseguridad"] = {
  title: "Ciberseguridad",
  subtitle: "Protección Digital, Inteligencia y Resiliencia Tecnológica",
  description:
    "La carrera de Ciberseguridad forma profesionales capaces de prevenir, detectar y responder a amenazas digitales que afectan sistemas, redes y datos. En Perú, esta disciplina es estratégica para el sector público, financiero, educativo y empresarial, con alta demanda en instituciones que buscan proteger su infraestructura crítica frente al aumento de ciberataques.",
  workAreas: [
    {
      name: "Seguridad de Redes y Sistemas",
      icon: "fa-network-wired",
      description: "Diseño de arquitecturas seguras, monitoreo de tráfico y protección contra intrusiones",
    },
    {
      name: "Gestión de Incidentes y Respuesta",
      icon: "fa-shield-virus",
      description: "Detección de amenazas, análisis forense digital y recuperación ante ataques",
    },
    {
      name: "Auditoría y Cumplimiento Normativo",
      icon: "fa-file-shield",
      description: "Evaluación de vulnerabilidades, certificaciones y cumplimiento de estándares legales",
    },
    {
      name: "Inteligencia de Amenazas y Hacking Ético",
      icon: "fa-user-secret",
      description: "Simulación de ataques, análisis de malware y desarrollo de estrategias defensivas"
    }
  ],
  keySkills: [
    {
      skill: "Análisis de vulnerabilidades",
      level: 95,
      description: "Identificación de fallos en sistemas, redes y aplicaciones mediante escaneo y pruebas",
    },
    {
      skill: "Criptografía y protección de datos",
      level: 92,
      description: "Aplicación de algoritmos para asegurar la confidencialidad, integridad y autenticidad de la información",
    },
    {
      skill: "Gestión de riesgos digitales",
      level: 90,
      description: "Evaluación de amenazas, diseño de políticas de seguridad y continuidad operativa",
    },
    {
      skill: "Uso de herramientas especializadas",
      level: 88,
      description: "Dominio de software como Wireshark, Metasploit, Nessus, Splunk y SIEMs"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas analíticas, metódicas y con pensamiento estratégico",
      "Individuos éticos, resilientes y orientados a la protección digital",
      "Personalidades curiosas, discretas y comprometidas con la seguridad",
      "Personas con interés por la tecnología, la justicia y la defensa de la privacidad"
    ]
  },
  curiosFact:
    "¿Sabías que en Perú el mercado de ciberseguridad crecerá más del 25% anual hasta 2029, según el estudio de ICEX? Las amenazas como ransomware, phishing y ataques DDoS han impulsado la demanda de profesionales especializados en todos los sectores.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ciberseguridad o Ingeniería de Sistemas con mención en Seguridad Informática (10 semestres)",
      "Prácticas profesionales en bancos, empresas tecnológicas, entidades públicas o consultoras",
      "Certificaciones internacionales como CEH, CISSP, CompTIA Security+, ISO 27001 o CISM",
      "Especialización en análisis forense, seguridad ofensiva, inteligencia de amenazas o arquitectura segura"
    ]
  },
  salaryRange: {
    entry: "S/ 2,500 – S/ 4,500 PEN/mes",
    experienced: "S/ 6,000 – S/ 12,000+ PEN/mes",
    note:
      "Según VisionGeek y Prosegur, el ingreso varía por certificación, experiencia, tipo de empresa y nivel de especialización"
  },
  relatedCareers: [
    "Ingeniería de Software",
    "Ingeniería de Inteligencia Artificial",
    "Ciencias de la Computación",
    "Ingeniería de Sistemas de Información",
    "Administración y Negocios Digitales"
  ]
};

careerDetails["Ingeniería de Inteligencia Artificial"] = {
  title: "Ingeniería de Inteligencia Artificial",
  subtitle: "Algoritmos, Automatización y Soluciones Inteligentes",
  description:
    "La carrera de Ingeniería de Inteligencia Artificial forma profesionales capaces de diseñar, desarrollar e implementar sistemas inteligentes que resuelvan problemas complejos en diversos sectores. En Perú, esta disciplina está en expansión, con alta demanda en banca, salud, educación, retail, telecomunicaciones y startups tecnológicas.",
  workAreas: [
    {
      name: "Machine Learning y Deep Learning",
      icon: "fa-brain",
      description: "Diseño de modelos predictivos, redes neuronales y sistemas de aprendizaje automático",
    },
    {
      name: "Procesamiento de Lenguaje Natural (NLP)",
      icon: "fa-comment-dots",
      description: "Desarrollo de asistentes virtuales, traductores automáticos y análisis de texto",
    },
    {
      name: "Visión Computacional",
      icon: "fa-eye",
      description: "Reconocimiento facial, análisis de imágenes médicas, monitoreo industrial y vehículos autónomos",
    },
    {
      name: "Ingeniería de Datos e Infraestructura IA",
      icon: "fa-database",
      description: "Gestión de datos, arquitectura de sistemas inteligentes y despliegue en la nube"
    }
  ],
  keySkills: [
    {
      skill: "Programación avanzada",
      level: 95,
      description: "Dominio de Python, C++, Java y frameworks como TensorFlow, PyTorch y Scikit-learn",
    },
    {
      skill: "Matemática aplicada",
      level: 92,
      description: "Conocimientos sólidos en álgebra lineal, estadística, cálculo y optimización",
    },
    {
      skill: "Diseño de algoritmos",
      level: 90,
      description: "Capacidad para crear soluciones eficientes, escalables y éticas",
    },
    {
      skill: "Infraestructura tecnológica",
      level: 88,
      description: "Uso de servidores, contenedores, APIs y plataformas como AWS, Azure y Google Cloud"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas analíticas, curiosas y con pensamiento lógico",
      "Individuos resilientes, autodidactas y orientados a la innovación",
      "Personalidades éticas, colaborativas y con visión global",
      "Personas con interés por la tecnología, la automatización y el impacto social"
    ]
  },
  curiosFact:
    "¿Sabías que la UPC ofrece la carrera de Ingeniería de Inteligencia Artificial con mención en Tecnologías Inteligentes para los Negocios, acceso a laboratorios especializados y formación basada en estándares internacionales como ABET y ACM? Además, el mercado peruano proyecta un crecimiento anual del 25% en demanda de profesionales en IA.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Ingeniería de Inteligencia Artificial (10 semestres)",
      "Prácticas profesionales en empresas tecnológicas, bancos, hospitales, startups o entidades públicas",
      "Certificaciones en IA, machine learning, cloud computing, ciberseguridad y ética algorítmica",
      "Especialización en visión computacional, NLP, robótica, IA generativa o ingeniería de datos"
    ]
  },
  salaryRange: {
    entry: "S/ 3,000 – S/ 6,000 PEN/mes",
    experienced: "S/ 7,000 – S/ 18,000+ PEN/mes",
    note:
      "Según [La República](https://larepublica.pe/sociedad/2024/11/06/esta-es-la-mejor-carrera-de-ingenieria-para-estudiar-en-peru-en-2025-segun-la-ia-egresados-podrian-ganar-de-s3000-a-s6000-121866) y [UPC](https://pregrado.upc.edu.pe/facultad-de-ingenieria/ingenieria-de-inteligencia-artificial/), el ingreso varía por especialización, experiencia, certificaciones y tipo de empresa"
  },
  relatedCareers: [
    "Ciberseguridad",
    "Ingeniería de Software",
    "Ciencias de la Computación",
    "Ingeniería Mecatrónica",
    "Ingeniería de Sistemas de Información"
  ]
};

careerDetails["Administración y Agronegocios"] = {
  title: "Administración y Agronegocios",
  subtitle: "Gestión Agroalimentaria, Innovación y Desarrollo Sostenible",
  description:
    "La carrera de Administración y Agronegocios forma profesionales capaces de liderar la cadena de valor agroalimentaria, desde la producción hasta la comercialización, con enfoque estratégico, tecnológico y sostenible. En Perú, esta disciplina es clave para el crecimiento económico, la agroexportación y la transformación rural, con alta demanda en empresas agrícolas, industrias alimentarias, organismos internacionales y emprendimientos.",
  workAreas: [
    {
      name: "Gestión de Empresas Agroalimentarias",
      icon: "fa-seedling",
      description: "Administración de fincas, cooperativas, agroindustrias y cadenas de suministro",
    },
    {
      name: "Comercio Internacional y Agroexportación",
      icon: "fa-globe",
      description: "Diseño de estrategias comerciales, negociación internacional y posicionamiento de productos peruanos",
    },
    {
      name: "Innovación y Tecnología Agraria",
      icon: "fa-robot",
      description: "Aplicación de biotecnología, agrotech, trazabilidad y sistemas inteligentes en el agro",
    },
    {
      name: "Sostenibilidad y Responsabilidad Social",
      icon: "fa-leaf",
      description: "Gestión ambiental, inclusión rural, certificaciones y desarrollo territorial"
    }
  ],
  keySkills: [
    {
      skill: "Gestión empresarial",
      level: 95,
      description: "Planificación, finanzas, marketing y liderazgo en contextos agroindustriales",
    },
    {
      skill: "Conocimiento agroproductivo",
      level: 92,
      description: "Comprensión de procesos agrícolas, pecuarios y agroindustriales",
    },
    {
      skill: "Innovación comercial",
      level: 90,
      description: "Diseño de productos, marcas y estrategias de valor agregado",
    },
    {
      skill: "Sostenibilidad y ética",
      level: 88,
      description: "Compromiso con el medio ambiente, la equidad y la seguridad alimentaria"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas emprendedoras, estratégicas y con sensibilidad social",
      "Individuos organizados, curiosos y comprometidos con el desarrollo rural",
      "Personalidades éticas, colaborativas y orientadas a resultados",
      "Personas con interés por la agricultura, la innovación y el impacto económico"
    ]
  },
  curiosFact:
    "¿Sabías que los egresados de Administración y Agronegocios en Perú pueden llegar a ganar hasta S/17,900 mensuales según el MTPE, especialmente si lideran operaciones agroexportadoras o trabajan en organismos internacionales? Esta carrera está entre las más rentables y estratégicas del país.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Administración y Agronegocios (10 semestres)",
      "Prácticas profesionales en agroindustrias, exportadoras, ONGs, consultoras o emprendimientos",
      "Especialización en agroexportación, innovación agraria, gestión rural o sostenibilidad",
      "Certificaciones en comercio internacional, trazabilidad, seguridad alimentaria y gestión de proyectos"
    ]
  },
  salaryRange: {
    entry: "S/ 2,500 – S/ 4,500 PEN/mes",
    experienced: "S/ 6,000 – S/ 17,900+ PEN/mes",
    note:
      "Según el Ministerio de Trabajo y universidades como UPC y La Molina, el ingreso varía por especialización, experiencia, tipo de empresa y visibilidad internacional"
  },
  relatedCareers: [
    "Administración de Empresas",
    "Comercio Internacional",
    "Economía y Finanzas",
    "Ingeniería Ambiental",
    "Ingeniería Industrial"
  ]
};

careerDetails["Administración y Negocios Digitales"] = {
  title: "Administración y Negocios Digitales",
  subtitle: "Innovación Empresarial, Tecnología y Estrategia Global",
  description:
    "La carrera de Administración y Negocios Digitales forma profesionales capaces de liderar la transformación empresarial en entornos digitales, integrando pensamiento estratégico, herramientas tecnológicas y modelos de negocio innovadores. En Perú, esta disciplina es clave para el crecimiento de startups, empresas tradicionales y organizaciones públicas que buscan adaptarse a la era digital.",
  workAreas: [
    {
      name: "Gestión de Proyectos Digitales",
      icon: "fa-diagram-project",
      description: "Planificación, ejecución y supervisión de iniciativas tecnológicas en empresas y startups",
    },
    {
      name: "Comercio Electrónico y Marketing Digital",
      icon: "fa-shopping-cart",
      description: "Diseño de estrategias de venta online, posicionamiento SEO/SEM y gestión de redes sociales",
    },
    {
      name: "Transformación Digital Empresarial",
      icon: "fa-sync-alt",
      description: "Optimización de procesos, automatización, innovación organizacional y cultura digital",
    },
    {
      name: "Analítica de Datos y Business Intelligence",
      icon: "fa-chart-line",
      description: "Interpretación de datos para la toma de decisiones, segmentación de clientes y predicción de tendencias"
    }
  ],
  keySkills: [
    {
      skill: "Pensamiento estratégico",
      level: 95,
      description: "Capacidad para diseñar modelos de negocio sostenibles y escalables en entornos digitales",
    },
    {
      skill: "Dominio tecnológico",
      level: 92,
      description: "Uso de herramientas como CRM, ERP, plataformas de e-commerce, IA y automatización",
    },
    {
      skill: "Gestión ágil",
      level: 90,
      description: "Aplicación de metodologías como Scrum, Design Thinking y Lean Startup",
    },
    {
      skill: "Comunicación digital",
      level: 88,
      description: "Creación de contenido, storytelling, branding y manejo de comunidades online"
    }
  ],
  emotionalProfile: {
    title: "Perfil Emocional Ideal",
    traits: [
      "Personas creativas, analíticas y con visión emprendedora",
      "Individuos curiosos, adaptables y orientados a resultados",
      "Personalidades colaborativas, resilientes y con sensibilidad tecnológica",
      "Personas con interés por la innovación, el liderazgo y el impacto digital"
    ]
  },
  curiosFact:
    "¿Sabías que la UPC y UTEC ofrecen esta carrera con enfoque en inteligencia artificial, comercio electrónico y gestión ágil desde el primer ciclo? Además, puedes obtener certificaciones internacionales como Scrum Master, Google Analytics y Meta Blueprint mientras estudias.",
  careerPath: {
    duration: "5 años",
    stages: [
      "Bachillerato en Administración y Negocios Digitales (10 semestres)",
      "Prácticas profesionales en startups, empresas tecnológicas, agencias digitales o entidades públicas",
      "Especialización en transformación digital, e-commerce, analítica de datos o innovación empresarial",
      "Certificaciones en gestión ágil, marketing digital, inteligencia artificial y ciberseguridad"
    ]
  },
  salaryRange: {
    entry: "S/ 2,500 – S/ 4,800 PEN/mes",
    experienced: "S/ 6,000 – S/ 12,000+ PEN/mes",
    note:
      "Según UPC y UTEC, el ingreso varía por especialización, experiencia, tipo de empresa y certificaciones obtenidas"
  },
  relatedCareers: [
    "Administración de Empresas",
    "Marketing y Ventas",
    "Ingeniería de Software",
    "Ciencias de la Computación",
    "Ingeniería de Sistemas de Información"
  ]
};