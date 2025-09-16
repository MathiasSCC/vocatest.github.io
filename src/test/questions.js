const testQuestions = [
    {
        question: "Si tuvieras que elegir un taller extracurricular, ¿cuál sería?",
        options: [
            { text: "Club de robótica o programación", category: "stem_tecnico" },
            { text: "Taller de pintura o escritura creativa", category: "creativo_artistico" },
            { text: "Grupo de debate o voluntariado social", category: "socio_humanistico" },
            { text: "Simulación de startups o inversiones", category: "empresarial_economico" },
            { text: "Prácticas en laboratorio de investigación", category: "investigacion_cientifica" },
            { text: "Taller de fotografía o producción audiovisual", category: "comunicacion_medios" },
            { text: "Voluntariado en hospital o centro de salud", category: "ciencias_salud" },
            { text: "Gestión de eventos y atención al cliente", category: "gestion_servicios" }
        ]
    },
    {
        question: "Ante un problema en tu grupo de estudio, tu primer impulso es:",
        options: [
            { text: "Desglosarlo en partes más pequeñas para analizarlo sistemáticamente", category: "stem_tecnico" },
            { text: "Diseñar un mapa mental o diagrama visual para ver nuevas conexiones", category: "creativo_artistico" },
            { text: "Conversar con cada miembro para entender sus perspectivas", category: "socio_humanistico" },
            { text: "Asignar roles y establecer un plan de acción con fechas límite", category: "empresarial_economico" },
            { text: "Investigar antecedentes y métodos científicos aplicables", category: "investigacion_cientifica" },
            { text: "Crear una presentación visual para explicar el problema", category: "comunicacion_medios" },
            { text: "Priorizar el bienestar del grupo y buscar soluciones inclusivas", category: "ciencias_salud" },
            { text: "Organizar los recursos disponibles eficientemente", category: "gestion_servicios" }
        ]
    },
    {
        question: "¿Qué tipo de documental verías con más gusto?",
        options: [
            { text: "Avances tecnológicos y descubrimientos ingenieriles", category: "stem_tecnico" },
            { text: "La vida de un artista famoso o el making of de una película", category: "creativo_artistico" },
            { text: "Movimientos sociales y desafíos en comunidades vulnerables", category: "socio_humanistico" },
            { text: "Emprendedores que construyeron imperios desde cero", category: "empresarial_economico" },
            { text: "Descubrimientos científicos y exploración del universo", category: "investigacion_cientifica" },
            { text: "Detrás de cámaras de producciones cinematográficas", category: "comunicacion_medios" },
            { text: "Avances médicos y historias de superación en salud", category: "ciencias_salud" },
            { text: "Innovación en servicios y experiencias de turismo", category: "gestion_servicios" }
        ]
    },
    {
        question: "Te asignan planificar una salida con amigos. ¿Qué haces?",
        options: [
            { text: "Creo una app para optimizar rutas y costos", category: "stem_tecnico" },
            { text: "Diseño una experiencia estética y memorable", category: "creativo_artistico" },
            { text: "Me aseguro de que todos participen y se sientan incluidos", category: "socio_humanistico" },
            { text: "Negocio descuentos y gestiono el presupuesto eficientemente", category: "empresarial_economico" },
            { text: "Investigo cada opción científicamente antes de decidir", category: "investigacion_cientifica" },
            { text: "Documento todo con fotos y videos para crear memorias", category: "comunicacion_medios" },
            { text: "Me preocupo por la seguridad y bienestar de todos", category: "ciencias_salud" },
            { text: "Organizo cada detalle logístico para perfecta ejecución", category: "gestion_servicios" }
        ]
    },
    {
        question: "Prefieres leer un libro que:",
        options: [
            { text: "Explique teorías técnicas y aplicaciones tecnológicas", category: "stem_tecnico" },
            { text: "Cuente una historia de manera hermosa que te haga sentir emociones", category: "creativo_artistico" },
            { text: "Profundice en las relaciones humanas y dinámica social", category: "socio_humanistico" },
            { text: "Enseñe estrategias para éxito profesional y financiero", category: "empresarial_economico" },
            { text: "Presente descubrimientos científicos revolucionarios", category: "investigacion_cientifica" },
            { text: "Analice medios de comunicación y su impacto cultural", category: "comunicacion_medios" },
            { text: "Aborde temas de salud mental y bienestar integral", category: "ciencias_salud" },
            { text: "Explique gestión de servicios y experiencias de cliente", category: "gestion_servicios" }
        ]
    },
    {
        question: "En una feria de tu colegio, es más probable que te encuentres:",
        options: [
            { text: "Explicando un proyecto de tecnología o ingeniería", category: "stem_tecnico" },
            { text: "Decorando el salón principal o tocando música en vivo", category: "creativo_artistico" },
            { text: "Recibiendo a las personas y ayudando a integrar a todos", category: "socio_humanistico" },
            { text: "Vendiendo boletos o manejando la caja", category: "empresarial_economico" },
            { text: "Demostrando un experimento científico complejo", category: "investigacion_cientifica" },
            { text: "Tomando fotos o grabando videos del evento", category: "comunicacion_medios" },
            { text: "Asistiendo a alguien que no se siente bien", category: "ciencias_salud" },
            { text: "Coordinandó la logística y organización general", category: "gestion_servicios" }
        ]
    },
    {
        question: "Tu idea de un proyecto ideal para una clase es:",
        options: [
            { text: "Desarrollar un prototipo tecnológico funcional", category: "stem_tecnico" },
            { text: "Producir un cortometraje o exposición artística", category: "creativo_artistico" },
            { text: "Organizar una campaña de concienciación social", category: "socio_humanistico" },
            { text: "Elaborar un plan de negocio completo y viable", category: "empresarial_economico" },
            { text: "Realizar una investigación con método científico", category: "investigacion_cientifica" },
            { text: "Crear un documental o podcast sobre un tema relevante", category: "comunicacion_medios" },
            { text: "Diseñar una campaña de promoción de salud", category: "ciencias_salud" },
            { text: "Planificar un evento completo con todos los detalles", category: "gestion_servicios" }
        ]
    },
    {
        question: "¿Qué app usas más o te gusta más?",
        options: [
            { text: "Una para aprender a codificar o modelar en 3D", category: "stem_tecnico" },
            { text: "Una para editar fotos/videos o dibujar digitalmente", category: "creativo_artistico" },
            { text: "Una para conectar con grupos de interés social", category: "socio_humanistico" },
            { text: "Una para gestionar finanzas o seguir mercados", category: "empresarial_economico" },
            { text: "Una de divulgación científica o artículos académicos", category: "investigacion_cientifica" },
            { text: "Una de redes sociales para crear contenido", category: "comunicacion_medios" },
            { text: "Una de monitoreo de salud y bienestar", category: "ciencias_salud" },
            { text: "Una de organización de tareas y productividad", category: "gestion_servicios" }
        ]
    },
    {
        question: "Si ganas un premio, ¿por qué logro sería?",
        options: [
            { text: "Haber resuelto un problema técnico muy complejo", category: "stem_tecnico" },
            { text: "Haber ganado un concurso de arte o diseño", category: "creativo_artistico" },
            { text: "Haber organizado una iniciativa de impacto social", category: "socio_humanistico" },
            { text: "Haber liderado un equipo que superó metas comerciales", category: "empresarial_economico" },
            { text: "Haber publicado una investigación innovadora", category: "investigacion_cientifica" },
            { text: "Haber producido un contenido viral o influyente", category: "comunicacion_medios" },
            { text: "Haber ayudado a mejorar la salud de muchas personas", category: "ciencias_salud" },
            { text: "Haber optimizado un servicio al nivel de excelencia", category: "gestion_servicios" }
        ]
    },
    {
        question: "Elige una frase con la que más te identifiques:",
        options: [
            { text: "\"La tecnología es solo una herramienta\"", category: "stem_tecnico" },
            { text: "\"La belleza salvará al mundo\"", category: "creativo_artistico" },
            { text: "\"El cambio social comienza con la empatía\"", category: "socio_humanistico" },
            { text: "\"La oportunidad de negocio está en cada problema\"", category: "empresarial_economico" },
            { text: "\"La curiosidad es el motor del descubrimiento\"", category: "investigacion_cientifica" },
            { text: "\"Una imagen vale más que mil palabras\"", category: "comunicacion_medios" },
            { text: "\"La salud es el mayor tesoro\"", category: "ciencias_salud" },
            { text: "\"La excelencia está en los detalles\"", category: "gestion_servicios" }
        ]
    },
    {
        question: "¿Qué te genera más satisfacción inmediata?",
        options: [
            { text: "Resolver un problema lógico después de mucho esfuerzo", category: "stem_tecnico" },
            { text: "Terminar una pieza creativa que expresa algo tuyo", category: "creativo_artistico" },
            { text: "Ver que alguien se siente mejor gracias a tu ayuda", category: "socio_humanistico" },
            { text: "Cumplir una meta difícil antes de lo previsto", category: "empresarial_economico" },
            { text: "Confirmar una hipótesis mediante experimentación", category: "investigacion_cientifica" },
            { text: "Que tu contenido comunique exactamente lo planeado", category: "comunicacion_medios" },
            { text: "Aliviar el dolor o malestar de una persona", category: "ciencias_salud" },
            { text: "Recibir feedback positivo por un servicio excelente", category: "gestion_servicios" }
        ]
    },
    {
        question: "Prefieres una clase donde:",
        options: [
            { text: "Hay laboratorios prácticos con tecnología avanzada", category: "stem_tecnico" },
            { text: "Se fomenta la interpretación personal y creación libre", category: "creativo_artistico" },
            { text: "Se discuten casos reales de dinámica social", category: "socio_humanistico" },
            { text: "Se analizan casos de estudio de empresas reales", category: "empresarial_economico" },
            { text: "Se realiza experimentación y método científico", category: "investigacion_cientifica" },
            { text: "Se producen contenidos multimedia prácticos", category: "comunicacion_medios" },
            { text: "Se practican procedimientos de cuidado y salud", category: "ciencias_salud" },
            { text: "Se simulan situaciones reales de gestión operativa", category: "gestion_servicios" }
        ]
    },
    {
        question: "Si tuvieras que elegir un trabajo de medio tiempo, sería:",
        options: [
            { text: "Asistente en laboratorio de tecnología", category: "stem_tecnico" },
            { text: "Vender tus manualidades o diseños online", category: "creativo_artistico" },
            { text: "Trabajar en un campamento de verano con niños", category: "socio_humanistico" },
            { text: "Ayudar en el departamento de ventas de una empresa", category: "empresarial_economico" },
            { text: "Asistente de investigación en universidad", category: "investigacion_cientifica" },
            { text: "Community manager o creador de contenido", category: "comunicacion_medios" },
            { text: "Asistente en clínica o centro de salud", category: "ciencias_salud" },
            { text: "Recepcionista en hotel o centro turístico", category: "gestion_servicios" }
        ]
    },
    {
        question: "Tu estilo de aprendizaje preferido es:",
        options: [
            { text: "A través de la práctica técnica y manipulación de herramientas", category: "stem_tecnico" },
            { text: "A través de la imitación y experimentación visual/sonora", category: "creativo_artistico" },
            { text: "A través del diálogo y ejemplos humanos reales", category: "socio_humanistico" },
            { text: "A través de casos prácticos y resultados medibles", category: "empresarial_economico" },
            { text: "A través de método científico y verificación empírica", category: "investigacion_cientifica" },
            { text: "A través de producción de contenidos y feedback", category: "comunicacion_medios" },
            { text: "A través de práctica clínica y aprendizaje experiencial", category: "ciencias_salud" },
            { text: "A través de simulación de servicios y gestión operativa", category: "gestion_servicios" }
        ]
    },
    {
        question: "¿Qué revista o blog leerías online?",
        options: [
            { text: "MIT Technology Review o Wired", category: "stem_tecnico" },
            { text: "Juxtapoz o Dezeen (diseño y arte)", category: "creativo_artistico" },
            { text: "Human Rights Watch o Psychology Today", category: "socio_humanistico" },
            { text: "The Economist o Harvard Business Review", category: "empresarial_economico" },
            { text: "Nature o Scientific American", category: "investigacion_cientifica" },
            { text: "Communication Arts o PetaPixel", category: "comunicacion_medios" },
            { text: "The Lancet o Medscape", category: "ciencias_salud" },
            { text: "Hospitality Net o Skift", category: "gestion_servicios" }
        ]
    },
    {
        question: "Te motiva más un profesor que:",
        options: [
            { text: "Te desafía con problemas técnicos complejos", category: "stem_tecnico" },
            { text: "Valora tu expresión única y pensamiento creativo", category: "creativo_artistico" },
            { text: "Crea un ambiente inclusivo donde todos participan", category: "socio_humanistico" },
            { text: "Muestra cómo los conocimientos dan ventaja profesional", category: "empresarial_economico" },
            { text: "Fomenta el escepticismo científico y la curiosidad", category: "investigacion_cientifica" },
            { text: "Enseña a comunicar efectivamente cualquier idea", category: "comunicacion_medios" },
            { text: "Enfatiza la ética del cuidado y servicio humano", category: "ciencias_salud" },
            { text: "Enseña gestión eficiente y atención al detalle", category: "gestion_servicios" }
        ]
    },
    {
        question: "¿Cómo organizas tu espacio de estudio?",
        options: [
            { text: "Con gráficos técnicos, fórmulas y todo funcional", category: "stem_tecnico" },
            { text: "Con inspiración visual y un toque personal único", category: "creativo_artistico" },
            { text: "Cómodo para estudiar en grupo y conversar", category: "socio_humanistico" },
            { text: "Con pizarra de metas y calendario de proyectos", category: "empresarial_economico" },
            { text: "Con libros de referencia y espacio para experimentar", category: "investigacion_cientifica" },
            { text: "Con equipo multimedia y buena iluminación", category: "comunicacion_medios" },
            { text: "Ordenado, higiénico y con materiales de consulta médica", category: "ciencias_salud" },
            { text: "Optimizado para eficiencia y productividad", category: "gestion_servicios" }
        ]
    },
    {
        question: "Imagina tu futuro lugar de trabajo ideal. ¿Qué tiene?",
        options: [
            { text: "Tecnología de punta y silencio para concentrarse", category: "stem_tecnico" },
            { text: "Espacios abiertos, luz natural y libertad creativa", category: "creativo_artistico" },
            { text: "Constante interacción con colegas y comunidades", category: "socio_humanistico" },
            { text: "Oficinas ejecutivas con vista y pantallas con datos", category: "empresarial_economico" },
            { text: "Laboratorios equipados y biblioteca especializada", category: "investigacion_cientifica" },
            { text: "Estudios de grabación y equipos de producción", category: "comunicacion_medios" },
            { text: "Equipos médicos modernos y ambiente de cuidado", category: "ciencias_salud" },
            { text: "Instalaciones modernas y flujo de trabajo optimizado", category: "gestion_servicios" }
        ]
    },
    {
        question: "¿Qué te parece más desafiante y gratificante?",
        options: [
            { text: "Dominar un software de programación complejo", category: "stem_tecnico" },
            { text: "Aprender técnica artística nueva para una obra maestra", category: "creativo_artistico" },
            { text: "Mediar en conflicto y lograr acuerdo entre partes", category: "socio_humanistico" },
            { text: "Rescatar proyecto fracasado y hacerlo rentable", category: "empresarial_economico" },
            { text: "Descubrir algo que nadie había documentado antes", category: "investigacion_cientifica" },
            { text: "Comunicar idea compleja de manera simple y efectiva", category: "comunicacion_medios" },
            { text: "Diagnosticar correctamente y salvar una vida", category: "ciencias_salud" },
            { text: "Transformar servicio mediocre en experiencia excelente", category: "gestion_servicios" }
        ]
    },
    {
        question: "Tu héroe o persona a admirar pertenece al campo de:",
        options: [
            { text: "Tecnología e innovación (Elon Musk, Ada Lovelace)", category: "stem_tecnico" },
            { text: "Artes y creatividad (Frida Kahlo, Hayao Miyazaki)", category: "creativo_artistico" },
            { text: "Activismo y derechos humanos (Malala, Mandela)", category: "socio_humanistico" },
            { text: "Negocios y emprendimiento (Steve Jobs, Oprah)", category: "empresarial_economico" },
            { text: "Ciencia y descubrimiento (Marie Curie, Einstein)", category: "investigacion_cientifica" },
            { text: "Comunicación y medios (Edward Murrow, Warhol)", category: "comunicacion_medios" },
            { text: "Medicina y cuidado (Florence Nightingale)", category: "ciencias_salud" },
            { text: "Innovación en servicios (Ritz, Disney)", category: "gestion_servicios" }
        ]
    }
];