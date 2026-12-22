const gradeCurriculum = {
  1: {
    math: ["Números, sumas y restas", "Cuenta, compara cantidades y resuelve sumas y restas con objetos y números pequeños."],
    language: ["Lectura y escritura inicial", "Reconoce sonidos y letras, forma palabras y practica la lectura y escritura de frases cortas."],
    science: ["Seres vivos y el cuerpo", "Identifica características de los seres vivos y conoce las partes principales de tu cuerpo."],
  },
  2: {
    math: ["Llevar y prestar; inicio de la multiplicación", "Practica sumas llevando, restas prestando y entiende la multiplicación como grupos iguales."],
    language: ["Oraciones y comprensión lectora", "Construye oraciones completas y encuentra información e ideas principales en textos breves."],
    science: ["Plantas, animales y materia", "Compara plantas y animales, y observa propiedades de los materiales que te rodean."],
  },
  3: {
    math: ["Multiplicación y división", "Resuelve multiplicaciones y divisiones, y comprueba cómo se relacionan ambas operaciones."],
    language: ["Sustantivos, adjetivos y verbos", "Reconoce quién o qué se nombra, cómo es y qué acción realiza en una oración."],
    science: ["Ecosistemas y estados de la materia", "Explora cómo se relacionan los seres vivos en un ecosistema y distingue los estados de la materia."],
  },
  4: {
    math: ["Fracciones y geometría básica", "Representa fracciones sencillas y explora figuras, ángulos y perímetros."],
    language: ["Tipos de texto y ortografía", "Identifica textos narrativos e informativos y practica reglas ortográficas de uso frecuente."],
    science: ["Sistemas del cuerpo y energía", "Conoce sistemas del cuerpo humano y reconoce distintas formas y transformaciones de energía."],
  },
  5: {
    math: ["Decimales, porcentajes y áreas", "Compara números decimales, calcula porcentajes sencillos y encuentra el área de figuras básicas."],
    language: ["Resumen y argumentación básica", "Resume las ideas principales de un texto y expresa una opinión con razones claras."],
    science: ["La célula y las mezclas", "Observa la célula como unidad de los seres vivos y aprende a reconocer mezclas y sus componentes."],
  },
  6: {
    math: ["Números enteros y fracciones", "Compara números positivos y negativos y resuelve operaciones con fracciones."],
    language: ["Géneros literarios, mito y leyenda", "Distingue géneros literarios y explora personajes, símbolos y enseñanzas de mitos y leyendas."],
    science: ["La célula y la materia", "Estudia la célula y describe propiedades y cambios de la materia."],
  },
  7: {
    math: ["Racionales, proporciones y regla de tres", "Opera con números racionales y resuelve proporciones y situaciones de regla de tres."],
    language: ["Narrativa y medios de comunicación", "Analiza elementos de una narración y compara cómo los medios presentan información."],
    science: ["Nutrición, circulación y átomo", "Explora cómo funcionan los sistemas de nutrición y circulación y conoce la estructura del átomo."],
  },
  8: {
    math: ["Álgebra y factorización", "Usa expresiones algebraicas, productos notables y factorización para representar y resolver problemas."],
    language: ["Literatura y texto argumentativo", "Interpreta obras literarias y organiza argumentos con una tesis, razones y ejemplos."],
    science: ["Reproducción, tabla periódica y enlaces", "Estudia la reproducción y relaciona la organización de los elementos con sus enlaces químicos."],
  },
  9: {
    math: ["Ecuaciones, sistemas y funciones", "Resuelve ecuaciones y sistemas, e interpreta relaciones entre variables mediante funciones."],
    language: ["Literatura latinoamericana y ensayo", "Explora voces de la literatura latinoamericana y construye ensayos con ideas sustentadas."],
    science: ["Genética, evolución y reacciones químicas", "Relaciona la herencia y la evolución, y representa cambios mediante reacciones químicas."],
  },
  10: {
    math: ["Trigonometría", "Relaciona ángulos y lados de triángulos con razones trigonométricas y resuelve problemas."],
    language: ["Literatura española y clásica", "Lee obras españolas y clásicas en su contexto y analiza sus temas y recursos literarios."],
    science: ["Mecánica y química inorgánica", "Estudia el movimiento y las fuerzas, y reconoce compuestos y transformaciones de la química inorgánica."],
  },
  11: {
    math: ["Cálculo: límites y derivadas", "Explora límites y usa derivadas para describir cómo cambia una función."],
    language: ["Literatura universal y análisis crítico", "Interpreta obras de distintas tradiciones y argumenta una lectura crítica con evidencia."],
    science: ["Ondas, electricidad y química orgánica", "Analiza fenómenos ondulatorios y eléctricos y conoce compuestos basados en carbono."],
  },
};

const primaryLessonDetails = {
  1: {
    math: {
      goal: "Representar cantidades hasta 20 y resolver sumas y restas sencillas.",
      keyIdea: "Sumar junta cantidades; restar quita una parte o compara dos grupos.",
      example: "Si tienes 7 fichas, recibes 5 y luego entregas 3: 7 + 5 = 12 y 12 − 3 = 9.",
      practice: "Dibuja 9 puntos, agrega 4 y escribe la suma.",
    },
    language: {
      goal: "Relacionar sonidos con letras para leer y escribir palabras y frases cortas.",
      keyIdea: "Las letras representan sonidos; al unirlos puedes formar sílabas y palabras.",
      example: "Las sílabas ma y no se unen para formar la palabra «mano».",
      practice: "Separa «mesa» en sílabas y úsala en una oración.",
    },
  },
  2: {
    math: {
      goal: "Resolver sumas llevando, restas prestando y multiplicaciones como grupos iguales.",
      keyIdea: "Diez unidades forman una decena; en una multiplicación se repite una cantidad.",
      example: "27 + 15 = 42: las 12 unidades forman 1 decena y sobran 2 unidades.",
      practice: "Resuelve 36 − 18 y dibuja 3 grupos de 4 objetos.",
    },
    language: {
      goal: "Escribir oraciones completas e identificar de quién o de qué hablan.",
      keyIdea: "Una oración comunica una idea; comienza con mayúscula y termina con un signo.",
      example: "«Las aves vuelan.» tiene sentido completo y termina con punto.",
      practice: "Escribe una oración sobre un animal y léela en voz alta.",
    },
  },
  3: {
    math: {
      goal: "Usar multiplicaciones y divisiones para resolver situaciones de grupos iguales.",
      keyIdea: "Multiplicar reúne grupos iguales; dividir reparte o forma grupos del mismo tamaño.",
      example: "4 × 3 = 12, por eso 12 ÷ 4 = 3.",
      practice: "Reparte 15 botones en 3 grupos iguales. ¿Cuántos quedan en cada grupo?",
    },
    language: {
      goal: "Reconocer sustantivos, adjetivos y verbos en oraciones sencillas.",
      keyIdea: "El sustantivo nombra, el adjetivo describe y el verbo expresa una acción o estado.",
      example: "En «El perro negro corre», perro nombra, negro describe y corre expresa la acción.",
      practice: "En «La niña curiosa lee», identifica qué palabra nombra, cuál describe y cuál expresa la acción.",
    },
  },
  4: {
    math: {
      goal: "Representar fracciones sencillas y calcular perímetros de rectángulos.",
      keyIdea: "Una fracción representa partes iguales; el perímetro suma las longitudes de todos los lados.",
      example: "1/4 + 2/4 = 3/4. Un rectángulo de 5 cm por 3 cm tiene perímetro 2 × (5 + 3) = 16 cm.",
      practice: "Dibuja una figura dividida en 4 partes iguales y colorea 3. ¿Qué fracción coloreaste?",
    },
    language: {
      goal: "Distinguir narraciones e información y revisar mayúsculas y ortografía frecuente.",
      keyIdea: "Una narración cuenta hechos; un texto informativo presenta datos sobre un tema.",
      example: "«Bogotá es la capital de Colombia» informa; «Ayer viajé a Bogotá» cuenta un hecho.",
      practice: "Escribe dos frases sobre tu barrio: una que informe y otra que cuente algo que pasó.",
    },
  },
  5: {
    math: {
      goal: "Operar con decimales, calcular porcentajes sencillos y hallar áreas rectangulares.",
      keyIdea: "Alinea las comas al sumar decimales; el área del rectángulo es largo × ancho.",
      example: "2,5 + 1,3 = 3,8. El 25 % de 80 es 20; un rectángulo de 6 cm por 4 cm tiene 24 cm².",
      practice: "Calcula el 10 % de 150 y el área de un rectángulo de 7 cm por 3 cm.",
    },
    language: {
      goal: "Resumir ideas principales y expresar una opinión con razones pertinentes.",
      keyIdea: "Un resumen conserva lo esencial; una opinión argumentada explica por qué la sostienes.",
      example: "«Leer a diario ayuda a aprender vocabulario porque expone a nuevas palabras» incluye opinión y razón.",
      practice: "Escribe una opinión sobre una lectura e incluye una razón que la apoye.",
    },
  },
};

const subjectInfo = {
  "Matemáticas": { icon: "🧮", detail: "Números, patrones y resolución de problemas" },
  "Lengua Castellana": { icon: "📚", detail: "Lectura, escritura y comunicación" },
  "Inglés": { icon: "🔤", detail: "Vocabulario y comunicación en inglés" },
  "Ciencias Naturales": { icon: "🌿", detail: "Seres vivos, materia y entorno" },
  "Biología": { icon: "🧬", detail: "Seres vivos y biodiversidad" },
  "Ciencias Sociales": { icon: "🌎", detail: "Historia, geografía y ciudadanía" },
  "Ética y Valores": { icon: "🤝", detail: "Convivencia, respeto y decisiones" },
  "Religión": { icon: "🕊️", detail: "Creencias, sentido y diversidad" },
  "Artística": { icon: "🎨", detail: "Expresión y creación artística" },
  "Educación Física": { icon: "⚽", detail: "Movimiento y vida saludable" },
  "Tecnología e Informática": { icon: "💻", detail: "Herramientas digitales y tecnología" },
  "Física": { icon: "⚡", detail: "Movimiento, energía y fenómenos físicos" },
  "Química": { icon: "🧪", detail: "Materia, elementos y reacciones" },
  "Geometría": { icon: "📐", detail: "Figuras, espacio y medidas" },
  "Estadística": { icon: "📊", detail: "Datos, gráficas y probabilidad" },
  "Filosofía": { icon: "💭", detail: "Preguntas, ideas y argumentos" },
  "Ciencias Económicas y Políticas": { icon: "🏛️", detail: "Economía, sociedad y participación" },
};

const subjectGuides = {
  Inglés: {
    primary: ["Saludos y vocabulario cotidiano", "Aprende palabras y expresiones sencillas para saludar, nombrar objetos y hablar de tu entorno."],
    secondary: ["Conversaciones y comprensión en inglés", "Practica expresiones, vocabulario y comprensión de mensajes y textos de distintos temas."],
    media: ["Comunicación y lectura crítica en inglés", "Interpreta textos y expresa ideas con vocabulario y estructuras apropiadas al contexto."],
  },
  "Ciencias Sociales": {
    primary: ["Familia, comunidad y entorno", "Reconoce grupos, lugares y acuerdos que hacen parte de tu vida cotidiana."],
    secondary: ["Geografía, historia y ciudadanía", "Relaciona el territorio y los procesos históricos con la organización de las sociedades."],
    media: ["Procesos sociales y ciudadanía crítica", "Analiza cambios sociales, instituciones y distintas perspectivas sobre la vida colectiva."],
  },
  "Ética y Valores": {
    primary: ["Respeto, empatía y acuerdos", "Practica la escucha, el cuidado mutuo y la construcción de acuerdos en situaciones cotidianas."],
    secondary: ["Identidad, convivencia y decisiones", "Reflexiona sobre tus decisiones, la convivencia y el respeto por las diferencias."],
    media: ["Dilemas éticos y participación", "Compara perspectivas y sustenta decisiones responsables ante situaciones complejas."],
  },
  Religión: {
    primary: ["Creencias y respeto por la diversidad", "Conoce que las personas pueden tener distintas creencias y merecen respeto."],
    secondary: ["Tradiciones y preguntas sobre el sentido", "Explora cómo distintas tradiciones responden preguntas sobre la vida y la comunidad."],
    media: ["Diálogo interreligioso y diversidad", "Compara perspectivas con respeto y reconoce la diversidad de convicciones."],
  },
  Artística: {
    primary: ["Color, forma y expresión", "Explora materiales, sonidos y movimientos para expresar ideas propias."],
    secondary: ["Técnicas y lenguajes artísticos", "Experimenta con técnicas visuales, musicales o escénicas y comunica una intención."],
    media: ["Creación, contexto e interpretación", "Desarrolla propuestas artísticas y analiza sus decisiones y contextos."],
  },
  "Educación Física": {
    primary: ["Movimiento y hábitos saludables", "Practica habilidades motrices y reconoce hábitos que ayudan al bienestar."],
    secondary: ["Coordinación, juego y condición física", "Relaciona la práctica física, las reglas de juego y el cuidado del cuerpo."],
    media: ["Actividad física y bienestar", "Planea prácticas seguras y reflexiona sobre el movimiento y la salud."],
  },
  "Tecnología e Informática": {
    primary: ["Herramientas digitales y cuidado en línea", "Usa herramientas digitales básicas y aprende a cuidar tu información personal."],
    secondary: ["Pensamiento computacional y ciudadanía digital", "Organiza pasos para resolver problemas y participa de forma responsable en línea."],
    media: ["Tecnología, datos y soluciones", "Evalúa herramientas digitales y diseña soluciones considerando sus efectos y usuarios."],
  },
  "Física": {
    primary: ["Observación del movimiento y la energía", "Describe movimientos y cambios de energía a partir de observaciones sencillas."],
    secondary: ["Movimiento, fuerzas y energía", "Relaciona fuerzas y movimiento, y usa modelos para explicar fenómenos físicos."],
    media: ["Mecánica, ondas y electricidad", "Modela el movimiento y estudia fenómenos ondulatorios y eléctricos según el grado."],
  },
  "Química": {
    primary: ["Materiales y sus propiedades", "Observa y compara propiedades de materiales y cambios que ocurren a tu alrededor."],
    secondary: ["Átomos, tabla periódica y reacciones", "Relaciona la estructura de la materia con los elementos y sus transformaciones."],
    media: ["Química inorgánica y orgánica", "Analiza sustancias y reacciones inorgánicas u orgánicas según el grado."],
  },
  "Geometría": {
    primary: ["Figuras y ubicación en el espacio", "Reconoce figuras, describe posiciones y compara formas del entorno."],
    secondary: ["Ángulos, figuras y relaciones geométricas", "Usa propiedades y medidas geométricas para resolver problemas."],
    media: ["Geometría analítica y trigonometría", "Relaciona representaciones algebraicas y geométricas para modelar situaciones."],
  },
  "Estadística": {
    primary: ["Recolectar y organizar datos", "Registra datos sencillos y represéntalos en tablas o gráficas."],
    secondary: ["Tablas, gráficas y medidas", "Resume y compara conjuntos de datos mediante gráficas y medidas estadísticas."],
    media: ["Análisis de datos y probabilidad", "Interpreta datos y evalúa la incertidumbre para sustentar conclusiones."],
  },
  "Filosofía": {
    primary: ["Preguntas y curiosidad filosófica", "Formula preguntas sobre lo que consideras justo, verdadero y valioso."],
    secondary: ["Preguntas filosóficas y argumentación", "Compara ideas y distingue razones y conclusiones en una conversación."],
    media: ["Problemas filosóficos y pensamiento crítico", "Examina argumentos y perspectivas filosóficas sobre problemas humanos y sociales."],
  },
  "Ciencias Económicas y Políticas": {
    primary: ["Necesidades, acuerdos y comunidad", "Reconoce cómo las decisiones y los acuerdos ayudan a organizar una comunidad."],
    secondary: ["Recursos, economía y organización política", "Explora cómo se toman decisiones colectivas y cómo se distribuyen recursos."],
    media: ["Economía, instituciones y participación", "Analiza conceptos económicos e instituciones y relaciona sus decisiones con la ciudadanía."],
  },
};

const topicQuizBank = {
  1: {
    "Lengua Castellana": {
      prompts: ["¿Qué relacionas para empezar a leer una palabra?"],
      answer: "Las letras y los sonidos que representan.",
      distractors: ["El tamaño de la página y el color del dibujo.", "El número de renglones del cuento."],
      explanation: "Relacionar grafías y sonidos ayuda a reconocer y formar palabras.",
      followUps: [{
        prompt: "¿Cuál palabra rima con «casa»?",
        answer: "Taza.",
        distractors: ["Sol.", "Tren."],
        explanation: "«Casa» y «taza» comparten el sonido final «asa».",
      }],
    },
    "Ciencias Naturales": {
      prompts: ["¿Cuál de estos ejemplos es un ser vivo?"],
      answer: "Una planta que crece y necesita agua.",
      distractors: ["Una piedra que cambia de lugar.", "Un vaso con agua."],
      explanation: "Las plantas son seres vivos: crecen y necesitan recursos para vivir.",
    },
  },
  2: {
    "Lengua Castellana": {
      prompts: ["¿Qué hace que una oración comunique una idea completa?"],
      answer: "Que sus palabras tengan sentido juntas.",
      distractors: ["Que todas las palabras empiecen con la misma letra.", "Que termine siempre con un signo de pregunta."],
      explanation: "Una oración organiza palabras para expresar una idea completa.",
      followUps: [{
        prompt: "¿Qué signo suele cerrar una oración que afirma algo?",
        answer: "El punto.",
        distractors: ["El signo de interrogación.", "El guion."],
        explanation: "El punto puede cerrar una oración afirmativa; las preguntas usan signos de interrogación.",
      }],
    },
    "Ciencias Naturales": {
      prompts: ["¿Qué parte de la planta absorbe principalmente agua del suelo?"],
      answer: "La raíz.",
      distractors: ["La flor.", "El fruto."],
      explanation: "Las raíces sujetan la planta y absorben agua y minerales del suelo.",
    },
  },
  3: {
    "Lengua Castellana": {
      prompts: ["En «la mariposa azul vuela», ¿cuál palabra expresa una acción?"],
      answer: "Vuela.",
      distractors: ["Mariposa.", "Azul."],
      explanation: "El verbo expresa una acción o un estado; «vuela» es la acción.",
      followUps: [{
        prompt: "En «la casa pequeña», ¿qué palabra describe a la casa?",
        answer: "Pequeña.",
        distractors: ["Casa.", "La."],
        explanation: "«Pequeña» es un adjetivo que describe cómo es la casa.",
      }],
    },
    "Ciencias Naturales": {
      prompts: ["¿Qué describe mejor un ecosistema?"],
      answer: "Las relaciones entre los seres vivos y el lugar donde viven.",
      distractors: ["Una lista de animales sin relación con su entorno.", "Un material formado por una sola sustancia."],
      explanation: "Un ecosistema incluye a los seres vivos, su entorno y las relaciones entre ellos.",
    },
  },
  4: {
    "Lengua Castellana": {
      prompts: ["¿Cuál característica corresponde a un texto informativo?"],
      answer: "Presenta datos sobre un tema.",
      distractors: ["Cuenta una secuencia de acontecimientos imaginarios.", "Indica pasos para realizar una tarea."],
      explanation: "El texto informativo presenta datos; la narración cuenta hechos y las instrucciones ordenan pasos.",
      followUps: [{
        prompt: "¿Cuál oración usa correctamente la mayúscula en un nombre propio?",
        answer: "Mi amiga vive en Cali.",
        distractors: ["Mi amiga vive en cali.", "mi amiga vive en Cali."],
        explanation: "Los nombres propios, como Cali, se escriben con mayúscula inicial.",
      }],
    },
    "Ciencias Naturales": {
      prompts: ["¿Qué sistema transporta la sangre por el cuerpo?"],
      answer: "El sistema circulatorio.",
      distractors: ["El sistema digestivo.", "El sistema óseo."],
      explanation: "El corazón y los vasos sanguíneos forman parte del sistema circulatorio.",
    },
  },
  5: {
    "Lengua Castellana": {
      prompts: ["¿Para qué sirve principalmente un resumen?"],
      answer: "Para presentar las ideas principales de un texto brevemente.",
      distractors: ["Para copiar cada oración del texto original.", "Para agregar detalles que el texto no menciona."],
      explanation: "Un resumen conserva lo esencial y deja por fuera detalles secundarios.",
      followUps: [{
        prompt: "¿Cuál opinión incluye una razón que la apoya?",
        answer: "Debemos cuidar los parques porque son espacios de encuentro.",
        distractors: ["Me gustan los parques.", "El parque queda cerca de mi casa."],
        explanation: "La expresión «porque» introduce una razón que sustenta la opinión.",
      }],
    },
    "Ciencias Naturales": {
      prompts: ["¿Qué afirmación describe mejor a la célula?"],
      answer: "Es una unidad básica de los seres vivos.",
      distractors: ["Es un tipo de mezcla que siempre se puede ver a simple vista.", "Es un órgano que bombea sangre."],
      explanation: "Los seres vivos están formados por una o más células.",
    },
  },
  6: {
    "Lengua Castellana": {
      prompts: ["¿Qué característica aparece con frecuencia en los mitos?"],
      answer: "Relatan explicaciones tradicionales sobre el mundo o sus orígenes.",
      distractors: ["Presentan únicamente instrucciones para usar un objeto.", "Informan resultados de un experimento reciente."],
      explanation: "Los mitos son relatos tradicionales que suelen explicar orígenes y fenómenos.",
    },
    "Ciencias Naturales": {
      prompts: ["¿Qué función cumple la membrana celular?"],
      answer: "Delimita la célula y regula el intercambio con el entorno.",
      distractors: ["Produce la luz del Sol.", "Convierte todas las células en órganos."],
      explanation: "La membrana separa el interior celular y participa en el intercambio de sustancias.",
    },
  },
  7: {
    "Lengua Castellana": {
      prompts: ["Al revisar una noticia, ¿qué dato ayuda a valorar su origen?"],
      answer: "Quién la publicó y cuándo.",
      distractors: ["Cuántos colores tiene el titular.", "Si el texto usa letras grandes."],
      explanation: "La autoría y la fecha son pistas para evaluar una fuente y su contexto.",
    },
    "Ciencias Naturales": {
      prompts: ["¿Qué transporta la sangre durante la circulación?"],
      answer: "Sustancias como oxígeno y nutrientes.",
      distractors: ["La luz necesaria para ver.", "La información de una tabla periódica."],
      explanation: "La circulación distribuye oxígeno y nutrientes y recoge productos de desecho.",
    },
  },
  8: {
    "Lengua Castellana": {
      prompts: ["¿Qué función cumple la tesis en un texto argumentativo?"],
      answer: "Presenta la postura que el texto busca sustentar.",
      distractors: ["Enumera personajes de una narración.", "Indica los pasos para preparar una mezcla."],
      explanation: "Los argumentos y la evidencia se organizan para apoyar la tesis.",
    },
    "Ciencias Naturales": {
      prompts: ["¿Cómo se organizan los elementos en la tabla periódica moderna?"],
      answer: "Por número atómico creciente.",
      distractors: ["Por el tamaño de sus nombres.", "Por el orden en que fueron descubiertos solamente."],
      explanation: "El número atómico indica la cantidad de protones del átomo.",
    },
  },
  9: {
    "Lengua Castellana": {
      prompts: ["¿Qué fortalece una afirmación en un ensayo?"],
      answer: "Razones y evidencias relacionadas con la tesis.",
      distractors: ["Repetir la misma opinión sin justificarla.", "Agregar datos que no tienen relación con el tema."],
      explanation: "La evidencia pertinente permite sustentar y evaluar los argumentos.",
    },
    "Ciencias Naturales": {
      prompts: ["¿Qué molécula contiene gran parte de la información hereditaria?"],
      answer: "El ADN.",
      distractors: ["El vapor de agua.", "La glucosa de los alimentos."],
      explanation: "El ADN almacena información genética que puede heredarse.",
    },
  },
  10: {
    "Lengua Castellana": {
      prompts: ["¿Qué puede ayudar a interpretar una obra clásica?"],
      answer: "Conocer su contexto histórico y cultural.",
      distractors: ["Ignorar cuándo y dónde se escribió.", "Contar las páginas sin leer el texto."],
      explanation: "El contexto aporta pistas sobre los temas y recursos de una obra.",
    },
    Biología: {
      prompts: ["¿Qué significa biodiversidad?"],
      answer: "La variedad de seres vivos y ecosistemas.",
      distractors: ["El movimiento de un objeto.", "La cantidad de protones de un átomo."],
      explanation: "La biodiversidad incluye diversidad de especies, genes y ecosistemas.",
    },
    Física: {
      prompts: ["¿Qué magnitud relaciona la distancia recorrida con el tiempo?"],
      answer: "La rapidez.",
      distractors: ["La masa.", "La temperatura."],
      explanation: "La rapidez media se calcula dividiendo la distancia recorrida entre el tiempo.",
    },
    Química: {
      prompts: ["¿Cuál es un ejemplo de compuesto inorgánico común?"],
      answer: "El cloruro de sodio.",
      distractors: ["Una novela.", "La luz visible."],
      explanation: "El cloruro de sodio es una sustancia inorgánica formada por sodio y cloro.",
    },
  },
  11: {
    "Lengua Castellana": {
      prompts: ["En un análisis crítico, ¿qué conviene hacer con una interpretación?"],
      answer: "Sustentarla con razones y evidencia del texto.",
      distractors: ["Presentarla sin explicar de dónde surge.", "Reemplazarla por un resumen de la portada."],
      explanation: "Una lectura crítica conecta sus afirmaciones con evidencia y razonamiento.",
    },
    Biología: {
      prompts: ["¿Qué papel cumplen los genes?"],
      answer: "Contienen instrucciones relacionadas con características heredables.",
      distractors: ["Transportan electricidad por un cable.", "Miden la velocidad de una onda."],
      explanation: "Los genes son segmentos de ADN que participan en la transmisión de información hereditaria.",
    },
    Física: {
      prompts: ["¿Qué transporta una onda de un lugar a otro?"],
      answer: "Energía, sin trasladar materia de forma neta.",
      distractors: ["Materia que desaparece por completo.", "Únicamente electricidad estática."],
      explanation: "Una onda transmite energía; las partículas del medio oscilan alrededor de su posición.",
    },
    Química: {
      prompts: ["¿Qué elemento es central en la química orgánica?"],
      answer: "El carbono.",
      distractors: ["El helio.", "El neón."],
      explanation: "La química orgánica estudia principalmente compuestos basados en carbono.",
    },
  },
};

const subjectQuizBank = {
  Inglés: {
    prompt: "¿Qué estrategia ayuda a entender una palabra nueva en inglés?",
    answer: "Usar el contexto de la frase y las palabras cercanas.",
    distractors: ["Ignorar toda la frase.", "Cambiar el significado sin revisar el texto."],
    explanation: "El contexto y las palabras que rodean un término ayudan a inferir su significado.",
  },
  "Ciencias Sociales": {
    prompt: "Para entender un proceso histórico, ¿qué conviene comparar?",
    answer: "Sus causas, los grupos involucrados y sus consecuencias.",
    distractors: ["Solo el color de los mapas.", "Únicamente el nombre de una fecha."],
    explanation: "Relacionar causas, actores y consecuencias ayuda a explicar los cambios sociales.",
  },
  "Ética y Valores": {
    prompt: "¿Qué acción muestra empatía durante un desacuerdo?",
    answer: "Escuchar la perspectiva de la otra persona antes de responder.",
    distractors: ["Interrumpir para imponer una opinión.", "Burlarse de quien piensa distinto."],
    explanation: "La empatía implica reconocer y considerar las experiencias de otras personas.",
  },
  Religión: {
    prompt: "¿Cómo se dialoga respetuosamente sobre distintas creencias?",
    answer: "Escuchando sin burlas y reconociendo la diversidad.",
    distractors: ["Exigiendo que todos crean lo mismo.", "Descalificando las tradiciones ajenas."],
    explanation: "El respeto permite conversar sobre convicciones distintas sin imponerlas.",
  },
  Artística: {
    prompt: "¿Qué ayuda a comunicar una intención en una obra artística?",
    answer: "Elegir conscientemente formas, colores, sonidos o movimientos.",
    distractors: ["Usar materiales sin pensar en el efecto.", "Copiar una obra sin explicar ninguna decisión."],
    explanation: "Las decisiones sobre los lenguajes artísticos ayudan a expresar ideas.",
  },
  "Educación Física": {
    prompt: "¿Qué práctica ayuda a preparar el cuerpo para hacer ejercicio?",
    answer: "Un calentamiento progresivo y adecuado a la actividad.",
    distractors: ["Empezar con el máximo esfuerzo sin preparación.", "Ignorar el dolor durante toda la actividad."],
    explanation: "Un calentamiento gradual prepara el cuerpo para moverse con más seguridad.",
  },
  "Tecnología e Informática": {
    prompt: "Antes de compartir información personal en línea, ¿qué conviene hacer?",
    answer: "Pensar si es necesaria y consultar a un adulto o docente de confianza.",
    distractors: ["Publicarla para que cualquiera la encuentre.", "Compartirla con un enlace desconocido."],
    explanation: "Limitar los datos compartidos ayuda a proteger la privacidad.",
  },
  Física: {
    prompt: "¿Qué puede hacer una fuerza sobre un objeto?",
    answer: "Cambiar su movimiento o deformarlo.",
    distractors: ["Crear materia de la nada.", "Cambiar su nombre sin interacción."],
    explanation: "Una fuerza puede cambiar la velocidad, dirección o forma de un objeto.",
  },
  Química: {
    prompt: "¿Qué representa el número atómico de un elemento?",
    answer: "La cantidad de protones en su núcleo.",
    distractors: ["La cantidad de letras de su símbolo.", "Su temperatura al ambiente."],
    explanation: "Cada elemento se identifica por su número de protones.",
  },
  Geometría: {
    prompt: "¿Cuánto suman los ángulos interiores de un triángulo plano?",
    answer: "180 grados.",
    distractors: ["90 grados.", "360 grados."],
    explanation: "La suma de los tres ángulos interiores de un triángulo es 180°.",
  },
  Estadística: {
    prompt: "¿Qué permite hacer una gráfica de barras?",
    answer: "Comparar cantidades entre categorías.",
    distractors: ["Demostrar que una opinión siempre es cierta.", "Ordenar hechos históricos por fecha automáticamente."],
    explanation: "Las barras representan valores y facilitan comparar categorías.",
  },
  Filosofía: {
    prompt: "¿Qué hace que una conclusión esté bien argumentada?",
    answer: "Que se apoye en razones relacionadas con la pregunta.",
    distractors: ["Que sea la frase más larga.", "Que repita una idea sin justificarla."],
    explanation: "Un argumento conecta razones pertinentes con una conclusión.",
  },
  "Ciencias Económicas y Políticas": {
    prompt: "Cuando los recursos son limitados, ¿qué ayuda a tomar una decisión?",
    answer: "Comparar opciones, necesidades y consecuencias.",
    distractors: ["Elegir sin considerar ningún efecto.", "Suponer que los recursos son ilimitados."],
    explanation: "La economía estudia decisiones sobre recursos limitados y sus consecuencias.",
  },
};

const vocabularyBank = {
  "Matemáticas": {
    primary: [
      { word: "suma", clue: "Operación que reúne dos o más cantidades." },
      { word: "fracción", clue: "Número que representa partes iguales de un todo." },
      { word: "área", clue: "Medida de la superficie que ocupa una figura." },
    ],
    secondary: [
      { word: "entero", clue: "Número sin parte decimal que puede ser positivo, negativo o cero." },
      { word: "proporción", clue: "Igualdad entre dos razones." },
      { word: "variable", clue: "Símbolo que representa un valor que puede cambiar." },
    ],
    media: [
      { word: "límite", clue: "Valor al que se aproxima una función cerca de un punto." },
      { word: "derivada", clue: "Medida de cómo cambia una función respecto a su variable." },
      { word: "tangente", clue: "Recta que toca una curva en un punto y ayuda a estudiar su pendiente." },
    ],
  },
  "Lengua Castellana": {
    primary: [
      { word: "verbo", clue: "Palabra que expresa una acción, un proceso o un estado." },
      { word: "adjetivo", clue: "Palabra que describe o caracteriza a un sustantivo." },
      { word: "resumen", clue: "Texto breve que conserva las ideas principales." },
    ],
    secondary: [
      { word: "narrador", clue: "Voz que cuenta los acontecimientos de una historia." },
      { word: "mito", clue: "Relato tradicional que suele explicar orígenes o fenómenos." },
      { word: "tesis", clue: "Postura central que un texto argumentativo busca defender." },
    ],
    media: [
      { word: "contexto", clue: "Circunstancias históricas y culturales que rodean una obra." },
      { word: "argumento", clue: "Razón o conjunto de razones que respaldan una postura." },
      { word: "metáfora", clue: "Recurso que nombra una idea mediante otra por semejanza." },
    ],
  },
  "Ciencias Naturales": {
    primary: [
      { word: "raíz", clue: "Parte de la planta que la fija y absorbe agua del suelo." },
      { word: "célula", clue: "Unidad básica que forma los seres vivos." },
      { word: "ecosistema", clue: "Conjunto de seres vivos, entorno y relaciones." },
    ],
    secondary: [
      { word: "átomo", clue: "Unidad de la materia que conserva las propiedades de un elemento." },
      { word: "nutrición", clue: "Proceso por el que el cuerpo obtiene y utiliza sustancias necesarias." },
      { word: "genética", clue: "Área que estudia la herencia y la variación de los seres vivos." },
    ],
    media: [
      { word: "biodiversidad", clue: "Variedad de seres vivos, genes y ecosistemas." },
      { word: "onda", clue: "Perturbación que se propaga y transporta energía." },
      { word: "carbono", clue: "Elemento central en la química de muchos compuestos orgánicos." },
    ],
  },
  Biología: {
    media: [
      { word: "biodiversidad", clue: "Variedad de seres vivos, genes y ecosistemas." },
      { word: "gen", clue: "Segmento de ADN relacionado con una característica heredable." },
      { word: "ecosistema", clue: "Conjunto de seres vivos, entorno y relaciones." },
    ],
  },
  Inglés: { primary: [{ word: "hello", clue: "Palabra en inglés que puedes usar para saludar." }], secondary: [{ word: "context", clue: "Pistas de una frase que ayudan a entender vocabulario." }], media: [{ word: "evidence", clue: "Información que respalda una interpretación o afirmación." }] },
  "Ciencias Sociales": { primary: [{ word: "mapa", clue: "Representación que ayuda a ubicar lugares." }], secondary: [{ word: "territorio", clue: "Espacio organizado y vivido por una comunidad." }], media: [{ word: "ciudadanía", clue: "Participación y pertenencia a una comunidad política." }] },
  "Ética y Valores": { primary: [{ word: "respeto", clue: "Trato que reconoce el valor y los límites de otras personas." }], secondary: [{ word: "empatía", clue: "Capacidad de considerar cómo se siente o piensa otra persona." }], media: [{ word: "dilema", clue: "Situación que obliga a valorar decisiones y consecuencias." }] },
  Religión: { primary: [{ word: "creencia", clue: "Convicción o idea que una persona considera verdadera." }], secondary: [{ word: "tradición", clue: "Práctica o relato transmitido entre generaciones." }], media: [{ word: "diversidad", clue: "Convivencia de distintas convicciones y perspectivas." }] },
  Artística: { primary: [{ word: "color", clue: "Elemento visual que ayuda a crear contrastes y sensaciones." }], secondary: [{ word: "textura", clue: "Cualidad visual o táctil de una superficie." }], media: [{ word: "composición", clue: "Organización de elementos dentro de una obra." }] },
  "Educación Física": { primary: [{ word: "equilibrio", clue: "Habilidad para mantener o recuperar estabilidad." }], secondary: [{ word: "coordinación", clue: "Capacidad de organizar movimientos de manera eficaz." }], media: [{ word: "resistencia", clue: "Capacidad de sostener un esfuerzo durante cierto tiempo." }] },
  "Tecnología e Informática": { primary: [{ word: "privacidad", clue: "Control sobre quién conoce información personal." }], secondary: [{ word: "algoritmo", clue: "Secuencia ordenada de pasos para resolver una tarea." }], media: [{ word: "cifrado", clue: "Método que transforma información para proteger su lectura." }] },
  Física: { primary: [{ word: "energía", clue: "Magnitud asociada con cambios y capacidad de producir transformaciones." }], secondary: [{ word: "fuerza", clue: "Interacción que puede cambiar el movimiento o deformar un cuerpo." }], media: [{ word: "frecuencia", clue: "Número de oscilaciones que ocurren en cierto intervalo de tiempo." }] },
  Química: { primary: [{ word: "mezcla", clue: "Combinación de sustancias que conservan sus propiedades." }], secondary: [{ word: "elemento", clue: "Sustancia formada por átomos con igual número de protones." }], media: [{ word: "molécula", clue: "Conjunto de átomos enlazados químicamente." }] },
  Geometría: { primary: [{ word: "figura", clue: "Forma delimitada que puede describirse por lados o curvas." }], secondary: [{ word: "ángulo", clue: "Abertura formada por dos semirrectas con un origen común." }], media: [{ word: "seno", clue: "Razón trigonométrica entre un cateto opuesto y la hipotenusa." }] },
  Estadística: { primary: [{ word: "dato", clue: "Valor u observación que se recoge para estudiar algo." }], secondary: [{ word: "mediana", clue: "Valor central al ordenar un conjunto de datos." }], media: [{ word: "probabilidad", clue: "Medida de qué tan posible es que ocurra un evento." }] },
  Filosofía: { primary: [{ word: "pregunta", clue: "Interrogante que puede iniciar una reflexión." }], secondary: [{ word: "razón", clue: "Idea que apoya una postura o conclusión." }], media: [{ word: "premisa", clue: "Afirmación que sirve de base para un argumento." }] },
  "Ciencias Económicas y Políticas": { primary: [{ word: "acuerdo", clue: "Decisión compartida que ayuda a organizar una comunidad." }], secondary: [{ word: "recurso", clue: "Medio disponible para satisfacer una necesidad." }], media: [{ word: "presupuesto", clue: "Plan que organiza ingresos y gastos previstos." }] },
};

const gradeOptions = document.querySelector("#grade-options");
const subjectGrid = document.querySelector("#subject-grid");
const lessonList = document.querySelector("#lesson-list");
const lessonTitle = document.querySelector("#lesson-title");
const videoGrid = document.querySelector("#video-grid");
const contentUnitList = document.querySelector("#content-unit-list");
let currentContentChecks = [];
const pageKind = document.body.dataset.page ?? "home";
const pageParams = new URLSearchParams(window.location.search);
const requestedGrade = Number(pageParams.get("grado"));
let currentGrade = Number.isInteger(requestedGrade) && requestedGrade >= 1 && requestedGrade <= 11
  ? requestedGrade
  : null;
const requestedSubject = pageParams.get("materia");
let currentSubject = currentGrade && subjectsForGrade(currentGrade).includes(requestedSubject)
  ? requestedSubject
  : null;

function coursePageUrl(page, hash = "") {
  if (!currentGrade || !currentSubject) return `${page}${hash}`;
  const params = new URLSearchParams({ grado: String(currentGrade), materia: currentSubject });
  return `${page}?${params.toString()}${hash}`;
}

function updatePageLinks() {
  const isReady = Boolean(currentGrade && currentSubject);
  const links = {
    "#brand-home-link": coursePageUrl("index.html", "#inicio"),
    "#explore-nav-link": coursePageUrl("index.html", "#explorar"),
    "#content-nav-link": isReady ? coursePageUrl("contenido.html") : "index.html#elige-grado",
    "#games-nav-link": isReady ? coursePageUrl("juegos.html") : "index.html#elige-grado",
    "#videos-nav-link": coursePageUrl("index.html", "#videos"),
    "#header-cta-link": coursePageUrl("index.html", "#elige-grado"),
    "#game-hero-link": isReady ? coursePageUrl("juegos.html") : "index.html#elige-grado",
    "#content-cta-link": isReady ? coursePageUrl("contenido.html") : "index.html#elige-grado",
    "#page-selection-link": coursePageUrl("index.html", "#explorar"),
    "#required-selection-link": "index.html#elige-grado",
    "#footer-home-link": coursePageUrl("index.html", "#inicio"),
    "#footer-top-link": coursePageUrl("index.html", "#inicio"),
  };
  Object.entries(links).forEach(([selector, href]) => {
    const link = document.querySelector(selector);
    if (link) link.href = href;
  });
  const gameCtaLabel = document.querySelector("#game-cta-label");
  if (gameCtaLabel) gameCtaLabel.textContent = isReady ? "Ir a tus juegos" : "Elige grado y materia";
  const contentCta = document.querySelector("#content-cta-link");
  if (contentCta) contentCta.hidden = pageKind !== "home" || !isReady;
}

function stageForGrade(grade) {
  if (grade <= 5) return "primary";
  if (grade <= 9) return "secondary";
  return "media";
}

function subjectsForGrade(grade) {
  const shared = [
    "Matemáticas",
    "Lengua Castellana",
    "Inglés",
    "Ciencias Sociales",
    "Ética y Valores",
    "Religión",
    "Artística",
    "Educación Física",
    "Tecnología e Informática",
  ];
  const sciences = grade <= 9 ? ["Ciencias Naturales"] : ["Biología"];
  const complementary = grade >= 6 ? ["Física", "Química", "Geometría", "Estadística"] : [];
  const upperSecondary = grade >= 10 ? ["Filosofía", "Ciencias Económicas y Políticas"] : [];
  return [...shared.slice(0, 3), ...sciences, ...shared.slice(3), ...complementary, ...upperSecondary];
}

function lessonsForSubject(subject, grade = currentGrade) {
  const gradeContent = gradeCurriculum[grade];
  if (subject === "Matemáticas") return [gradeContent.math];
  if (subject === "Lengua Castellana") return [gradeContent.language];
  if (subject === "Ciencias Naturales") return [gradeContent.science];
  if (subject === "Biología") {
    const topic = grade === 10
      ? ["Biodiversidad y relaciones entre los seres vivos", "Estudia las relaciones entre los seres vivos y los ecosistemas que habitan."]
      : ["Biología molecular y genética", "Explora cómo se almacena y transmite la información hereditaria y sus aplicaciones."];
    return [topic];
  }
  if (subject === "Física") {
    const topic = grade === 10
      ? ["Mecánica: movimiento y fuerzas", "Describe el movimiento y relaciona las fuerzas con los cambios en los cuerpos."]
      : grade === 11
        ? ["Ondas y electricidad", "Analiza propiedades de las ondas y conceptos fundamentales de los fenómenos eléctricos."]
        : subjectGuides[subject][stageForGrade(grade)];
    return [topic];
  }
  if (subject === "Química") {
    const topic = grade === 10
      ? ["Química inorgánica", "Reconoce compuestos inorgánicos y estudia cómo participan en distintas reacciones."]
      : grade === 11
        ? ["Química orgánica", "Explora compuestos basados en carbono y algunas de sus transformaciones."]
        : subjectGuides[subject][stageForGrade(grade)];
    return [topic];
  }
  return [subjectGuides[subject][stageForGrade(grade)]];
}

function renderGradeOptions() {
  gradeOptions.innerHTML = Array.from({ length: 11 }, (_, index) => {
    const grade = index + 1;
    const isSelected = grade === currentGrade;
    return `<button class="level-button${isSelected ? " is-selected" : ""}" type="button" data-grade="${grade}" aria-label="Grado ${grade}" aria-pressed="${isSelected}">${grade}.º</button>`;
  }).join("");

  gradeOptions.querySelectorAll(".level-button").forEach((button) => {
    button.addEventListener("click", () => {
      currentGrade = Number(button.dataset.grade);
      currentSubject = null;
      renderGradeOptions();
      renderSubjects();
      renderLessons();
      renderContent();
      renderVideos();
      renderGames();
    });
  });
}

function renderSubjects() {
  const selectionPrompt = document.querySelector("#subject-selection-prompt");
  const subjectNoteElement = document.querySelector("#subject-note");
  subjectGrid.hidden = !currentGrade;
  subjectNoteElement.hidden = !currentGrade;

  if (!currentGrade) {
    subjectGrid.innerHTML = "";
    subjectNoteElement.textContent = "";
    selectionPrompt.textContent = "Elige un grado para ver las materias.";
    return;
  }

  subjectGrid.innerHTML = subjectsForGrade(currentGrade).map((name) => {
    const subject = subjectInfo[name];
    const isSelected = name === currentSubject;
    return `
      <button class="subject-card${isSelected ? " is-active" : ""}" type="button" data-subject="${name}" aria-pressed="${isSelected}">
        <span class="subject-icon" aria-hidden="true">${subject.icon}</span>
        <span class="subject-arrow" aria-hidden="true">↗</span>
        <strong>${name}</strong>
        <small>${subject.detail}</small>
      </button>
    `;
  }).join("");

  const subjectNote = currentGrade <= 5
    ? "Materias obligatorias de primaria y contenidos de esta guía general."
    : currentGrade <= 9
      ? "Algunos colegios separan Biología, Física y Química, o ofrecen Geometría y Estadística por aparte."
      : "En la media se suman Filosofía y Ciencias Económicas y Políticas; Física y Química suelen verse por separado.";
  subjectNoteElement.textContent = subjectNote;
  selectionPrompt.textContent = currentSubject
    ? `${currentSubject} · Grado ${currentGrade}.º. Puedes cambiar de materia cuando quieras.`
    : `Grado ${currentGrade}.º seleccionado. Ahora elige una materia.`;

  subjectGrid.querySelectorAll(".subject-card").forEach((card) => {
    card.addEventListener("click", () => {
      currentSubject = card.dataset.subject;
      renderSubjects();
      renderLessons();
      renderContent();
      renderGames();
    });
  });
}

function renderLessons() {
  const lessonPanel = document.querySelector("#lesson-panel");
  lessonPanel.hidden = !currentGrade || !currentSubject;
  if (!currentGrade || !currentSubject) {
    lessonList.innerHTML = "";
    return;
  }

  const lessons = lessonsForSubject(currentSubject);
  lessonTitle.textContent = `${currentSubject} · Grado ${currentGrade}.º`;
  const lessonGoals = {
    "Matemáticas": "Resolverás un ejercicio y podrás explicar los pasos que usaste.",
    "Lengua Castellana": "Reconocerás ideas, recursos y formas de comunicar según el tema.",
    "Ciencias Naturales": "Explicarás un fenómeno natural con tus propias palabras.",
    Biología: "Relacionarás los seres vivos con sus procesos y el entorno.",
    Física: "Usarás conceptos físicos para explicar un fenómeno observable.",
    Química: "Relacionarás la materia con sus propiedades y transformaciones.",
    Inglés: "Usarás vocabulario y contexto para comprender y comunicar ideas.",
    "Ciencias Sociales": "Relacionarás personas, lugares, procesos y sus consecuencias.",
    "Ética y Valores": "Analizarás decisiones considerando el respeto y sus consecuencias.",
    Religión: "Reconocerás ideas y tradiciones con respeto por la diversidad.",
    Artística: "Explorarás cómo los lenguajes artísticos comunican ideas.",
    "Educación Física": "Identificarás cómo el movimiento contribuye al bienestar.",
    "Tecnología e Informática": "Aplicarás la tecnología de forma creativa y segura.",
    Geometría: "Describirás figuras y resolverás situaciones usando sus propiedades.",
    Estadística: "Interpretarás datos para comparar y comunicar información.",
    Filosofía: "Construirás preguntas y razones para examinar una idea.",
    "Ciencias Económicas y Políticas": "Analizarás decisiones, recursos y formas de organización.",
  };
  const primarySubjectKey = currentSubject === "Matemáticas"
    ? "math"
    : currentSubject === "Lengua Castellana"
      ? "language"
      : null;
  const primaryDetails = currentGrade <= 5 && primarySubjectKey
    ? primaryLessonDetails[currentGrade][primarySubjectKey]
    : null;
  lessonList.innerHTML = lessons.map(([title, summary], index) => `
    <article class="lesson-row">
      <span class="lesson-number">0${index + 1}</span>
      <div class="lesson-content">
        <h4>${title}</h4>
        <p>${summary}</p>
        <div class="lesson-goal"><strong>AL TERMINAR PODRÁS</strong><span>${primaryDetails?.goal ?? lessonGoals[currentSubject]}</span></div>
        ${primaryDetails ? `
          <div class="lesson-details-grid">
            <div><strong>IDEA CLAVE</strong><p>${primaryDetails.keyIdea}</p></div>
            <div><strong>EJEMPLO</strong><p>${primaryDetails.example}</p></div>
            <div><strong>PRUEBA TÚ</strong><p>${primaryDetails.practice}</p></div>
          </div>
        ` : ""}
      </div>
      <a class="lesson-video" href="https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} grado ${currentGrade} Colombia explicación educativa`)}" target="_blank" rel="noopener noreferrer" aria-label="Buscar videos sobre ${title} para el grado ${currentGrade}">▶ Buscar videos</a>
    </article>
  `).join("");
}

function renderVideos() {
  const defaultSubjects = currentGrade >= 10
    ? ["Matemáticas", "Lengua Castellana", "Física", "Química"]
    : ["Matemáticas", "Lengua Castellana", "Ciencias Naturales", "Inglés"];
  const subjects = currentSubject
    ? [currentSubject, ...defaultSubjects.filter((subject) => subject !== currentSubject)].slice(0, 4)
    : defaultSubjects;
  const generalTitles = {
    "Matemáticas": "Retos de matemáticas para descubrir",
    "Lengua Castellana": "Lecturas e historias para aprender",
    "Ciencias Naturales": "La ciencia que nos rodea",
    "Inglés": "Primeros pasos para aprender inglés",
    "Física": "Fenómenos de física explicados",
    "Química": "Explora la química paso a paso",
  };
  const videos = subjects.map((subject) => ({
    subject,
    lesson: currentGrade ? lessonsForSubject(subject)[0][0] : generalTitles[subject],
  }));
  videoGrid.innerHTML = videos.map(({ subject, lesson }) => `
    <article class="video-card">
      <span class="video-play" aria-hidden="true">▶</span>
      <small>${subject.toLocaleUpperCase("es-CO")}${currentGrade ? ` · GRADO ${currentGrade}.º` : " · TODOS LOS GRADOS"}</small>
      <strong>${lesson}</strong>
      <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(`${lesson}${currentGrade ? ` grado ${currentGrade}` : ""} Colombia`)}" target="_blank" rel="noopener noreferrer" aria-label="Buscar videos sobre ${lesson}${currentGrade ? ` para el grado ${currentGrade}` : ""}"></a>
    </article>
  `).join("");
  document.querySelector("#all-videos-link").href = `https://www.youtube.com/results?search_query=${encodeURIComponent(`videos educativos${currentGrade ? ` grado ${currentGrade}` : ""} Colombia`)}`;
}

const progressStorageKey = "aprende-progress-v1";
const progressStorageNote = document.querySelector("#progress-storage-note");
const gameSoundStorageKey = "aprende-game-sound-v1";
const gameSoundToggle = document.querySelector("#sound-toggle");
const gameSoundToggleLabel = document.querySelector("#sound-toggle-label");
const gameSoundPatterns = {
  correct: { notes: [523.25, 659.25], type: "sine" },
  incorrect: { notes: [246.94, 196], type: "triangle" },
  steal: { notes: [392, 493.88, 587.33], type: "sine" },
  recovered: { notes: [523.25, 659.25, 783.99, 1046.5], type: "sine" },
  victory: { notes: [523.25, 659.25, 783.99, 1046.5], type: "sine" },
};
let gameSoundsEnabled = true;
let gameAudioContext;
let progressByTopic = {};
let activeProgress = { points: 0, correct: 0, played: 0 };
let progressStorageAvailable = true;
let currentQuiz;
let quizQuestionNumber = 0;
let currentWord;
let currentMission;
let currentMathTopic;
let currentMathTopicId;
let mathMultiplierPlayers = [];
let mathMultiplierTables = [];
let mathMultiplierPasswordOptions = [];
let mathMultiplierPlayerIndex = 0;
let mathMultiplierTurnCounts = [];
let mathMultiplierStealUsed = [];
let mathMultiplierQuestion;
let mathMultiplierStartedAt = 0;
let mathMultiplierTimerId;
let mathChallengeTimerId;
let mathChallengeStartedAt = 0;
let mathPendingStealChallenge;
let usedWordTerms = [];
let lastMissionIndex = -1;

const quizContent = document.querySelector("#quiz-content");
const quizFeedback = document.querySelector("#quiz-feedback");
const quizNext = document.querySelector("#quiz-next");
const wordForm = document.querySelector("#word-form");
const wordInput = document.querySelector("#word-input");
const wordFeedback = document.querySelector("#word-feedback");
const wordNext = document.querySelector("#word-next");
const missionOptions = document.querySelector("#mission-options");
const missionFeedback = document.querySelector("#mission-feedback");
const missionNext = document.querySelector("#mission-next");
const mathTopicOptions = document.querySelector("#math-topic-options");
const mathTopicForm = document.querySelector("#math-topic-form");
const mathTopicInput = document.querySelector("#math-topic-answer");
const mathTopicFeedback = document.querySelector("#math-topic-feedback");
const mathTopicNext = document.querySelector("#math-topic-next");
const mathPlayerCount = document.querySelector("#math-player-count");
const mathPlayerNameFields = document.querySelector("#math-player-name-fields");
const mathSetupFeedback = document.querySelector("#math-setup-feedback");
const mathSecretPlayer = document.querySelector("#math-secret-player");
const mathSecretOptions = document.querySelector("#math-secret-options");
const mathPlayerScoreboard = document.querySelector("#math-player-scoreboard");
const mathMultiplierAnswerForm = document.querySelector("#math-multiplier-answer-form");
const mathMultiplierAnswer = document.querySelector("#math-multiplier-answer");
const mathMultiplierFeedback = document.querySelector("#math-multiplier-feedback");
const mathMultiplierActions = document.querySelector("#math-multiplier-actions");
const mathStealPanel = document.querySelector("#math-steal-panel");
const mathStealTarget = document.querySelector("#math-steal-target");
const mathPasswordGuesses = document.querySelector("#math-password-guesses");
const mathMultiplierNext = document.querySelector("#math-multiplier-next");
const mathSequenceChallenge = document.querySelector("#math-sequence-challenge");
const mathSequenceForm = document.querySelector("#math-sequence-form");
const mathSequenceAnswer = document.querySelector("#math-sequence-answer");
const mathSequenceFeedback = document.querySelector("#math-sequence-feedback");
const mathSequenceContinue = document.querySelector("#math-sequence-continue");

function ensureGameAudio() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return null;
  if (!gameAudioContext) {
    try {
      gameAudioContext = new AudioContextConstructor();
    } catch (error) {
      console.error("Aprende: no se pudo iniciar el audio del juego.", error);
      if (gameSoundToggle) gameSoundToggle.disabled = true;
      return null;
    }
  }
  if (gameAudioContext.state === "suspended") {
    gameAudioContext.resume().catch((error) => {
      console.error("Aprende: el navegador no permitió reanudar el audio.", error);
    });
  }
  return gameAudioContext;
}

function playGameSound(soundName) {
  if (!gameSoundsEnabled) return;
  const pattern = gameSoundPatterns[soundName];
  const audio = ensureGameAudio();
  if (!pattern || !audio) return;
  const startAt = audio.currentTime;
  pattern.notes.forEach((frequency, index) => {
    const noteStart = startAt + index * 0.1;
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.type = pattern.type;
    oscillator.frequency.setValueAtTime(frequency, noteStart);
    volume.gain.setValueAtTime(0.0001, noteStart);
    volume.gain.exponentialRampToValueAtTime(0.075, noteStart + 0.02);
    volume.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.16);
    oscillator.connect(volume);
    volume.connect(audio.destination);
    oscillator.start(noteStart);
    oscillator.stop(noteStart + 0.17);
  });
}

window.playGameSound = playGameSound;

function setupGameSounds() {
  if (!gameSoundToggle || !gameSoundToggleLabel) return;
  try {
    gameSoundsEnabled = window.localStorage.getItem(gameSoundStorageKey) !== "off";
  } catch (error) {
    console.error("Aprende: no se pudo leer la preferencia de sonido.", error);
  }

  const updateToggle = () => {
    gameSoundToggle.setAttribute("aria-pressed", String(gameSoundsEnabled));
    gameSoundToggle.setAttribute("aria-label", gameSoundsEnabled ? "Desactivar sonidos" : "Activar sonidos");
    gameSoundToggle.classList.toggle("is-muted", !gameSoundsEnabled);
    gameSoundToggleLabel.textContent = gameSoundsEnabled ? "Sonido activado" : "Sonido desactivado";
  };
  if (!(window.AudioContext || window.webkitAudioContext)) {
    gameSoundToggle.disabled = true;
    gameSoundToggleLabel.textContent = "Audio no disponible";
    gameSoundToggle.setAttribute("aria-label", "El audio no está disponible en este navegador");
    return;
  }

  updateToggle();
  const unlockAudio = () => {
    if (gameSoundsEnabled) ensureGameAudio();
  };
  document.addEventListener("pointerdown", unlockAudio, { once: true });
  document.addEventListener("keydown", unlockAudio, { once: true });
  gameSoundToggle.addEventListener("click", () => {
    gameSoundsEnabled = !gameSoundsEnabled;
    updateToggle();
    try {
      window.localStorage.setItem(gameSoundStorageKey, gameSoundsEnabled ? "on" : "off");
    } catch (error) {
      console.error("Aprende: no se pudo guardar la preferencia de sonido.", error);
    }
    if (gameSoundsEnabled) playGameSound("correct");
  });

  const activeGame = document.querySelector("#active-game");
  if (!activeGame) return;
  const feedbackObserver = new MutationObserver((changes) => {
    changes.forEach(({ target, oldValue }) => {
      if (!target.matches(".game-feedback")) return;
      const previousClasses = oldValue?.split(/\s+/) ?? [];
      if (target.classList.contains("is-correct") && !previousClasses.includes("is-correct")) {
        playGameSound("correct");
      } else if (target.classList.contains("is-incorrect") && !previousClasses.includes("is-incorrect")) {
        playGameSound("incorrect");
      }
    });
  });
  feedbackObserver.observe(activeGame, {
    subtree: true,
    attributes: true,
    attributeFilter: ["class"],
    attributeOldValue: true,
  });
}

function showProgressStorageError(action, error) {
  progressStorageAvailable = false;
  progressStorageNote.textContent = `No se pudo ${action} el progreso. Los puntos seguirán disponibles mientras esta página permanezca abierta.`;
  console.error(`Aprende: no se pudo ${action} el progreso local.`, error);
}

function loadProgress() {
  try {
    const saved = window.localStorage.getItem(progressStorageKey);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new TypeError("El formato guardado no es válido.");
    }

    for (const [key, entry] of Object.entries(parsed)) {
      if (!/^\d{1,2}\|.+$/.test(key)
        || !entry
        || !Number.isSafeInteger(entry.points) || entry.points < 0
        || !Number.isSafeInteger(entry.correct) || entry.correct < 0
        || !Number.isSafeInteger(entry.played) || entry.played < entry.correct) {
        throw new TypeError("El progreso guardado contiene datos no válidos.");
      }
    }
    return parsed;
  } catch (error) {
    showProgressStorageError("leer", error);
    return {};
  }
}

progressByTopic = loadProgress();

function progressKey() {
  return `${currentGrade}|${currentSubject}`;
}

function selectActiveProgress() {
  activeProgress = { points: 0, correct: 0, played: 0, ...progressByTopic[progressKey()] };
  updateScore();
}

function saveProgress() {
  if (!progressStorageAvailable) return;
  try {
    window.localStorage.setItem(progressStorageKey, JSON.stringify(progressByTopic));
  } catch (error) {
    showProgressStorageError("guardar", error);
  }
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function choose(items) {
  return items[randomInt(0, items.length - 1)];
}

function formatDecimal(value) {
  return value.toFixed(1).replace(".", ",");
}

function generateMathProblem(grade) {
  if (grade === 1) {
    if (Math.random() < 0.5) {
      const first = randomInt(1, 10);
      const second = randomInt(1, 20 - first);
      return { prompt: `${first} + ${second}`, answer: first + second };
    }
    const first = randomInt(2, 20);
    const second = randomInt(1, first);
    return { prompt: `${first} − ${second}`, answer: first - second };
  }

  if (grade === 2) {
    const mode = randomInt(0, 2);
    if (mode === 0) {
      const tensA = randomInt(2, 5);
      const unitsA = randomInt(6, 9);
      const tensB = randomInt(1, 3);
      const unitsB = randomInt(10 - unitsA, 9);
      const first = tensA * 10 + unitsA;
      const second = tensB * 10 + unitsB;
      return { prompt: `${first} + ${second}`, answer: first + second };
    }
    if (mode === 1) {
      const tensA = randomInt(4, 9);
      const unitsA = randomInt(0, 4);
      const tensB = randomInt(1, tensA - 1);
      const unitsB = randomInt(unitsA + 1, 9);
      const first = tensA * 10 + unitsA;
      const second = tensB * 10 + unitsB;
      return { prompt: `${first} − ${second}`, answer: first - second };
    }
    const first = randomInt(2, 10);
    const second = randomInt(2, 5);
    return { prompt: `${first} × ${second}`, answer: first * second };
  }

  if (grade === 3) {
    const first = randomInt(2, 12);
    const second = randomInt(2, 12);
    const product = first * second;
    return Math.random() < 0.5
      ? { prompt: `${first} × ${second}`, answer: product }
      : { prompt: `${product} ÷ ${first}`, answer: second };
  }

  if (grade === 4) {
    if (Math.random() < 0.65) {
      const denominator = randomInt(5, 12);
      const numeratorA = randomInt(1, Math.floor(denominator / 2));
      const numeratorB = randomInt(1, denominator - numeratorA);
      const numerator = numeratorA + numeratorB;
      return {
        prompt: `${numeratorA}/${denominator} + ${numeratorB}/${denominator}`,
        answer: numerator / denominator,
        answerDisplay: `${numerator}/${denominator}`,
      };
    }
    const length = randomInt(3, 12);
    const width = randomInt(2, 9);
    return { prompt: `Perímetro de un rectángulo de ${length} cm × ${width} cm`, answer: 2 * (length + width) };
  }

  if (grade === 5) {
    const mode = randomInt(0, 2);
    if (mode === 0) {
      const first = randomInt(10, 59);
      const second = randomInt(10, 39);
      const answer = (first + second) / 10;
      return { prompt: `${formatDecimal(first / 10)} + ${formatDecimal(second / 10)}`, answer, answerDisplay: formatDecimal(answer) };
    }
    if (mode === 1) {
      const percent = choose([10, 25, 50]);
      const amount = randomInt(2, 20) * 20;
      return { prompt: `¿Cuánto es el ${percent}% de ${amount}?`, answer: amount * percent / 100 };
    }
    const length = randomInt(3, 15);
    const width = randomInt(2, 10);
    return { prompt: `Área de un rectángulo de ${length} cm × ${width} cm`, answer: length * width };
  }

  if (grade === 6) {
    const first = randomInt(-12, 12);
    const second = randomInt(-12, 12);
    const operator = Math.random() < 0.5 ? "+" : "−";
    return {
      prompt: `${first < 0 ? `(${first})` : first} ${operator} ${second < 0 ? `(${second})` : second}`,
      answer: operator === "+" ? first + second : first - second,
    };
  }

  if (grade === 7) {
    const unitPrice = randomInt(2, 9);
    const knownQuantity = randomInt(2, 5);
    const targetQuantity = randomInt(6, 12);
    return {
      prompt: `${knownQuantity} cuadernos cuestan ${knownQuantity * unitPrice} pesos. ¿Cuántos pesos cuestan ${targetQuantity}?`,
      answer: targetQuantity * unitPrice,
    };
  }

  if (grade === 8) {
    const coefficient = randomInt(2, 7);
    const solution = randomInt(2, 9);
    const constant = randomInt(1, 12);
    return {
      prompt: `${coefficient}x + ${constant} = ${coefficient * solution + constant}. ¿Cuánto vale x?`,
      answer: solution,
    };
  }

  if (grade === 9) {
    const x = randomInt(4, 10);
    const y = randomInt(1, 8);
    return {
      prompt: `Sistema: x + y = ${x + y}; x − y = ${x - y}. ¿Cuánto vale x?`,
      answer: x,
    };
  }

  if (grade === 10) {
    const [opposite, hypotenuse] = choose([[3, 5], [5, 13], [8, 17]]);
    const scale = randomInt(2, 8);
    return {
      prompt: `Si sen(θ) = ${opposite}/${hypotenuse} y el cateto opuesto mide ${opposite * scale} cm, ¿cuánto mide la hipotenusa?`,
      answer: hypotenuse * scale,
    };
  }

  const a = randomInt(1, 4);
  const b = randomInt(1, 6);
  const x = randomInt(1, 8);
  return {
    prompt: `Si f(x) = ${a}x² + ${b}x, ¿cuánto vale f'(${x})?`,
    answer: 2 * a * x + b,
  };
}

function parseAnswer(value) {
  const normalized = value.trim().replace(/\s/g, "").replace(",", ".");
  const fraction = normalized.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (fraction) {
    const denominator = Number(fraction[2]);
    return denominator === 0 ? Number.NaN : Number(fraction[1]) / denominator;
  }
  return Number(normalized);
}

function normalizeWord(value) {
  return value.trim().toLocaleLowerCase("es-CO").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const otherIndex = randomInt(0, index);
    [shuffled[index], shuffled[otherIndex]] = [shuffled[otherIndex], shuffled[index]];
  }
  return shuffled;
}

function updateScore() {
  document.querySelector("#score-display").textContent = `${activeProgress.points} ${activeProgress.points === 1 ? "punto" : "puntos"}`;
  document.querySelector("#progress-detail").textContent = `${activeProgress.correct} respuestas correctas · ${activeProgress.played} retos`;
}

function awardGamePoints(isCorrect) {
  activeProgress.played += 1;
  if (isCorrect) {
    activeProgress.correct += 1;
    activeProgress.points += 10;
  }
  progressByTopic[progressKey()] = { ...activeProgress };
  updateScore();
  saveProgress();
}

function mathExplanation(grade, problem) {
  const answer = problem.answerDisplay ?? String(problem.answer).replace(".", ",");
  if (grade === 4 && problem.prompt.includes("/")) {
    return `Los denominadores son iguales: suma los numeradores. ${problem.prompt} = ${answer}.`;
  }
  if (grade === 4 && problem.prompt.startsWith("Perímetro")) {
    return `El perímetro suma todos los lados: 2 × (largo + ancho) = ${answer} cm.`;
  }
  if (grade === 5 && problem.prompt.startsWith("Área")) {
    return `El área del rectángulo es largo × ancho = ${answer} cm².`;
  }
  if (grade === 5 && problem.prompt.includes("%")) {
    return `Convierte el porcentaje en una fracción de 100 y multiplícalo por la cantidad: el resultado es ${answer}.`;
  }
  if (grade === 7) {
    const values = problem.prompt.match(/(\d+) cuadernos cuestan (\d+) pesos.*?cuestan (\d+)/);
    if (values) {
      const unitPrice = Number(values[2]) / Number(values[1]);
      return `Primero calcula el precio por cuaderno (${unitPrice} pesos) y multiplícalo por ${values[3]}: ${answer} pesos.`;
    }
  }
  if (grade === 8) {
    const values = problem.prompt.match(/(\d+)x \+ (\d+) = (\d+)/);
    if (values) {
      return `Resta ${values[2]} a ambos lados y divide entre ${values[1]}; así obtienes x = ${answer}.`;
    }
  }
  if (grade === 9) {
    return `Al sumar las ecuaciones, 2x = ${2 * problem.answer}; al dividir entre 2, x = ${answer}.`;
  }
  if (grade === 10) {
    const values = problem.prompt.match(/sen\(θ\) = (\d+)\/(\d+).*?mide (\d+) cm/);
    if (values) {
      return `La hipotenusa es el cateto opuesto dividido entre sen(θ): ${values[3]} × ${values[2]}/${values[1]} = ${answer} cm.`;
    }
  }
  if (grade === 11) {
    const values = problem.prompt.match(/f\(x\) = (\d+)x² \+ (\d+)x.*?f'\((\d+)\)/);
    if (values) {
      return `Si f(x) = ax² + bx, entonces f'(x) = 2ax + b. Al sustituir x = ${values[3]}, se obtiene ${answer}.`;
    }
  }
  return `Resuelve la operación paso a paso: ${problem.prompt} = ${answer}.`;
}

function renderQuizGame() {
  const [title] = lessonsForSubject(currentSubject)[0];
  document.querySelector("#games-subject").textContent = currentSubject;
  document.querySelector("#games-grade").textContent = `${currentGrade}.º`;
  document.querySelector("#quiz-game-title").textContent = currentSubject === "Matemáticas"
    ? "Reto de matemáticas"
    : "Quiz de la lección";
  quizNext.hidden = true;
  quizFeedback.className = "game-feedback";
  quizFeedback.textContent = "¡Tú puedes!";

  if (currentSubject === "Matemáticas") {
    currentQuiz = { type: "math", ...generateMathProblem(currentGrade), answered: false };
    document.querySelector("#quiz-question").textContent = `Grado ${currentGrade}.º · ${title}`;
    quizContent.innerHTML = `
      <p class="game-question">${currentQuiz.prompt}</p>
      <form class="game-answer-form" id="quiz-answer-form">
        <label class="visually-hidden" for="quiz-answer-input">Escribe tu respuesta</label>
        <input id="quiz-answer-input" type="text" inputmode="decimal" placeholder="Tu respuesta" autocomplete="off">
        <button type="submit">Comprobar</button>
      </form>
    `;
    return;
  }

  const configuredQuestion = topicQuizBank[currentGrade]?.[currentSubject] ?? subjectQuizBank[currentSubject];
  if (!configuredQuestion) throw new Error(`No hay preguntas configuradas para ${currentSubject}, grado ${currentGrade}.`);
  const questionPool = [configuredQuestion, ...(configuredQuestion.followUps ?? [])];
  const questionIndex = quizQuestionNumber % questionPool.length;
  const promptVersion = Math.floor(quizQuestionNumber / questionPool.length) % 2;
  const question = questionPool[questionIndex];
  const answer = question.answer;
  const options = shuffle([
    { text: answer, correct: true },
    ...shuffle(question.distractors).slice(0, 2).map((text) => ({ text, correct: false })),
  ]);
  currentQuiz = { type: "choice", answer, explanation: question.explanation, options, answered: false };
  const prompt = promptVersion
    ? `¿Cuál afirmación es correcta sobre «${title.toLocaleLowerCase("es-CO")}»?`
    : choose(question.prompts ?? [question.prompt]);
  document.querySelector("#quiz-question").textContent = `Tema: ${title} · ${prompt}`;
  quizQuestionNumber += 1;
  quizContent.innerHTML = `
    <div class="game-options">
      ${options.map((option, index) => `<button class="game-option" type="button" data-option="${index}">${option.text}</button>`).join("")}
    </div>
  `;
}

function finishQuiz(isCorrect) {
  if (!currentQuiz || currentQuiz.answered) return;
  currentQuiz.answered = true;
  awardGamePoints(isCorrect);
  if (currentQuiz.type === "choice") {
    quizContent.querySelectorAll(".game-option").forEach((button) => {
      const option = currentQuiz.options[Number(button.dataset.option)];
      button.disabled = true;
      if (option.correct) button.classList.add("is-answer");
    });
    quizFeedback.textContent = isCorrect
      ? `¡Muy bien! +10 puntos. ${currentQuiz.explanation}`
      : `La respuesta correcta es «${currentQuiz.answer}». ${currentQuiz.explanation}`;
  } else {
    const form = quizContent.querySelector("#quiz-answer-form");
    form.querySelectorAll("input, button").forEach((control) => { control.disabled = true; });
    const answer = currentQuiz.answerDisplay ?? String(currentQuiz.answer).replace(".", ",");
    quizFeedback.textContent = isCorrect
      ? `¡Correcto! +10 puntos. ${mathExplanation(currentGrade, currentQuiz)}`
      : `La respuesta correcta era ${answer}. ${mathExplanation(currentGrade, currentQuiz)}`;
  }
  quizFeedback.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  quizNext.hidden = false;
}

function renderWordGame() {
  const entries = vocabularyBank[currentSubject]?.[stageForGrade(currentGrade)];
  if (!entries?.length) throw new Error(`No hay palabras configuradas para ${currentSubject}.`);
  if (entries.every(({ word }) => usedWordTerms.includes(normalizeWord(word)))) usedWordTerms = [];
  const availableEntries = entries.filter(({ word }) => !usedWordTerms.includes(normalizeWord(word)));
  const entry = choose(availableEntries);
  const { word: answer, clue } = entry;
  usedWordTerms.push(normalizeWord(answer));
  currentWord = { answer, clue, attempts: 0, solved: false };

  document.querySelector("#word-clue").textContent = `Pista de ${currentSubject}: ${clue}`;
  document.querySelector("#word-mask").textContent = Array.from(answer).map(() => "_").join(" ");
  document.querySelector("#word-mask").setAttribute("aria-label", `Palabra de ${answer.length} letras`);
  wordInput.value = "";
  wordInput.maxLength = answer.length + 2;
  wordInput.disabled = false;
  wordForm.querySelector("button").disabled = false;
  wordFeedback.className = "game-feedback";
  wordFeedback.textContent = "Tienes 3 intentos.";
  wordNext.hidden = true;
}

const missionsByStage = {
  primary: [
    {
      question: "Un juego ficticio ofrece puntos si compartes tu contraseña. ¿Qué haces?",
      correct: "No la comparto y se lo cuento a un adulto de confianza.",
      wrong: ["La escribo en el chat para ganar.", "Comparto los datos de otra persona."],
      explanation: "Las contraseñas y los datos personales son privados; pide ayuda a una persona adulta de confianza.",
    },
    {
      question: "Un desconocido en línea pregunta dónde vives. ¿Cuál es la opción segura?",
      correct: "No comparto esa información y pido ayuda a un adulto.",
      wrong: ["Le digo mi dirección.", "Le envío una foto para que me reconozca."],
      explanation: "No compartas tu dirección ni otros datos personales con desconocidos.",
    },
  ],
  secondary: [
    {
      question: "Llega un mensaje inesperado con un enlace para verificar tu cuenta escolar. ¿Qué haces?",
      correct: "No abro el enlace; verifico con el colegio por un canal conocido y reporto el mensaje.",
      wrong: ["Abro el enlace e ingreso mis datos.", "Reenvío el mensaje a todo el curso."],
      explanation: "Verifica los mensajes por un canal oficial conocido y no ingreses tus credenciales en enlaces inesperados.",
    },
    {
      question: "Un compañero pide tu contraseña para entrar a una cuenta de prueba. ¿Qué opción es segura?",
      correct: "No comparto contraseñas; usamos cuentas de prueba autorizadas por el docente.",
      wrong: ["Le envío mi contraseña por mensaje.", "Uso la contraseña de otra persona."],
      explanation: "Usa únicamente cuentas autorizadas para practicar y mantén tus contraseñas privadas.",
    },
  ],
  media: [
    {
      question: "Un correo enlaza a un portal escolar que pide tus credenciales. ¿Qué haces?",
      correct: "No uso el enlace; ingreso desde el portal oficial conocido y reporto el correo sospechoso.",
      wrong: ["Ingreso mis datos porque el logo parece real.", "Reenvío el enlace para que alguien lo pruebe."],
      explanation: "Un logo no demuestra que un enlace sea confiable; accede desde el portal oficial y reporta el mensaje.",
    },
    {
      question: "Descubres una falla en una plataforma durante una actividad autorizada. ¿Qué haces?",
      correct: "Detengo la prueba y la reporto por el canal autorizado, sin acceder ni cambiar datos.",
      wrong: ["Exploro cuentas ajenas para ver hasta dónde llega.", "Publico los datos encontrados."],
      explanation: "La ciberseguridad ética requiere autorización y un reporte responsable, sin acceder a datos ajenos.",
    },
  ],
};

function renderMissionGame() {
  const missions = missionsByStage[stageForGrade(currentGrade)];
  let missionIndex = randomInt(0, missions.length - 1);
  if (missions.length > 1 && missionIndex === lastMissionIndex) missionIndex = (missionIndex + 1) % missions.length;
  lastMissionIndex = missionIndex;
  const mission = missions[missionIndex];
  const options = shuffle([
    { text: mission.correct, correct: true },
    ...mission.wrong.map((text) => ({ text, correct: false })),
  ]);
  currentMission = { options, explanation: mission.explanation, answered: false };
  document.querySelector("#mission-question").textContent = mission.question;
  missionOptions.innerHTML = options.map((option, index) => `
    <button class="game-option" type="button" data-mission-option="${index}">${option.text}</button>
  `).join("");
  missionFeedback.className = "game-feedback";
  missionFeedback.textContent = "Elige la opción más segura.";
  missionNext.hidden = true;
}

const mathTopicCatalog = {
  1: [
    { id: "addition", title: "Reto de sumas", icon: "＋", description: "Reúne cantidades y practica sumas con números pequeños." },
    { id: "subtraction", title: "Reto de restas", icon: "−", description: "Quita cantidades y descubre cuánto queda." },
  ],
  2: [
    { id: "addition", title: "Sumas llevando", icon: "＋", description: "Suma decenas y unidades cuando las unidades forman una nueva decena." },
    { id: "subtraction", title: "Restas prestando", icon: "−", description: "Practica restas de dos cifras con reagrupación." },
    { id: "multiplication", title: "Primeras multiplicaciones", icon: "×", description: "Resuelve grupos iguales con las tablas de multiplicar." },
  ],
  3: [
    { id: "multiplication", title: "Reto de multiplicación", icon: "×", description: "Practica tablas y productos con factores hasta 12." },
    { id: "division", title: "Reto de división", icon: "÷", description: "Reparte en grupos iguales y comprueba con la multiplicación." },
  ],
  4: [
    { id: "fractions", title: "Suma de fracciones", icon: "½", description: "Suma fracciones sencillas con el mismo denominador." },
    { id: "perimeter", title: "Misión perímetro", icon: "▱", description: "Encuentra la longitud total alrededor de una figura." },
  ],
  5: [
    { id: "decimals", title: "Reto de decimales", icon: "0,1", description: "Suma números decimales alineando las comas." },
    { id: "percentages", title: "Cazaporcentajes", icon: "%", description: "Calcula porcentajes sencillos de cantidades." },
    { id: "area", title: "Desafío de áreas", icon: "▦", description: "Calcula el área de rectángulos con sus medidas." },
  ],
  6: [
    { id: "integers", title: "Enteros con signo", icon: "±", description: "Suma y resta números positivos y negativos." },
    { id: "fractions", title: "Operaciones con fracciones", icon: "½", description: "Practica sumas de fracciones y revisa el resultado." },
  ],
  7: [
    { id: "rational", title: "Racionales en acción", icon: "⅗", description: "Opera con fracciones que tienen el mismo denominador." },
    { id: "proportion", title: "Reto de proporciones", icon: "∝", description: "Encuentra un valor desconocido en una proporción." },
    { id: "rule-of-three", title: "Regla de tres", icon: "↗", description: "Resuelve situaciones de proporcionalidad directa." },
  ],
  8: [
    { id: "algebra", title: "Despeja la incógnita", icon: "x", description: "Resuelve ecuaciones lineales paso a paso." },
    { id: "factorization", title: "Parejas de factores", icon: "▣", description: "Encuentra binomios que multiplicados forman un trinomio." },
  ],
  9: [
    { id: "equations", title: "Ecuaciones", icon: "=", description: "Aísla la incógnita y verifica la igualdad." },
    { id: "systems", title: "Sistemas de ecuaciones", icon: "⟷", description: "Combina dos ecuaciones para encontrar sus soluciones." },
    { id: "functions", title: "Máquina de funciones", icon: "ƒ", description: "Evalúa una función reemplazando la variable." },
  ],
  10: [
    { id: "trigonometry", title: "Reto trigonométrico", icon: "△", description: "Usa razones trigonométricas en triángulos rectángulos." },
  ],
  11: [
    { id: "limits", title: "Aproxima el límite", icon: "→", description: "Evalúa a qué valor se acerca una función." },
    { id: "derivatives", title: "Deriva y calcula", icon: "f′", description: "Aplica la regla de la potencia para hallar una derivada." },
  ],
};

function generateMathTopicProblem(grade, topic) {
  if (topic === "addition") {
    if (grade === 1) {
      const first = randomInt(1, 10);
      const second = randomInt(1, 10);
      return { prompt: `${first} + ${second} = ?`, answer: first + second, explanation: `Junta las dos cantidades: ${first} + ${second} = ${first + second}.` };
    }
    const unitsA = randomInt(5, 9);
    const unitsB = randomInt(10 - unitsA, 9);
    const first = randomInt(2, 4) * 10 + unitsA;
    const second = randomInt(1, 3) * 10 + unitsB;
    return { prompt: `${first} + ${second} = ?`, answer: first + second, explanation: "Suma primero las unidades; si forman diez, cambia diez unidades por una decena y continúa con las decenas." };
  }

  if (topic === "subtraction") {
    if (grade === 1) {
      const first = randomInt(5, 20);
      const second = randomInt(1, first);
      return { prompt: `${first} − ${second} = ?`, answer: first - second, explanation: `Quita ${second} de ${first}; quedan ${first - second}.` };
    }
    const tensA = randomInt(4, 9);
    const unitsA = randomInt(0, 4);
    const tensB = randomInt(1, tensA - 1);
    const unitsB = randomInt(unitsA + 1, 9);
    const first = tensA * 10 + unitsA;
    const second = tensB * 10 + unitsB;
    return { prompt: `${first} − ${second} = ?`, answer: first - second, explanation: "Como las unidades de arriba son menores, reagrupa una decena como diez unidades y luego resta." };
  }

  if (topic === "multiplication") {
    const first = randomInt(2, grade === 2 ? 10 : 12);
    const second = randomInt(2, grade === 2 ? 5 : 12);
    return { prompt: `${first} × ${second} = ?`, answer: first * second, explanation: `Multiplicar equivale a sumar grupos iguales: ${first} grupos de ${second} forman ${first * second}.` };
  }

  if (topic === "division") {
    const divisor = randomInt(2, 12);
    const quotient = randomInt(2, 12);
    const dividend = divisor * quotient;
    return { prompt: `${dividend} ÷ ${divisor} = ?`, answer: quotient, explanation: `Busca el número que multiplicado por ${divisor} da ${dividend}: ${divisor} × ${quotient} = ${dividend}.` };
  }

  if (topic === "fractions") {
    const denominator = randomInt(4, 12);
    const numeratorA = randomInt(1, Math.floor(denominator / 2));
    const numeratorB = randomInt(1, denominator - numeratorA);
    const numerator = numeratorA + numeratorB;
    return {
      prompt: `${numeratorA}/${denominator} + ${numeratorB}/${denominator} = ?`,
      answer: numerator / denominator,
      answerDisplay: `${numerator}/${denominator}`,
      explanation: `Con denominadores iguales, suma los numeradores y conserva el denominador: ${numerator}/${denominator}.`,
    };
  }

  if (topic === "perimeter") {
    const length = randomInt(3, 12);
    const width = randomInt(2, 9);
    return { prompt: `¿Cuál es el perímetro de un rectángulo de ${length} cm × ${width} cm?`, answer: 2 * (length + width), explanation: `Suma sus cuatro lados: 2 × (${length} + ${width}) = ${2 * (length + width)} cm.` };
  }

  if (topic === "decimals") {
    const first = randomInt(10, 59) / 10;
    const second = randomInt(10, 39) / 10;
    const answer = Number((first + second).toFixed(1));
    return { prompt: `${formatDecimal(first)} + ${formatDecimal(second)} = ?`, answer, answerDisplay: formatDecimal(answer), explanation: `Alinea las comas decimales y suma: ${formatDecimal(first)} + ${formatDecimal(second)} = ${formatDecimal(answer)}.` };
  }

  if (topic === "percentages") {
    const percent = choose([10, 25, 50]);
    const amount = randomInt(2, 20) * 20;
    const answer = amount * percent / 100;
    return { prompt: `¿Cuánto es el ${percent}% de ${amount}?`, answer, explanation: `Calcula ${percent}/100 × ${amount} = ${answer}.` };
  }

  if (topic === "area") {
    const length = randomInt(3, 15);
    const width = randomInt(2, 10);
    return { prompt: `¿Cuál es el área de un rectángulo de ${length} cm × ${width} cm?`, answer: length * width, explanation: `Multiplica largo por ancho: ${length} × ${width} = ${length * width} cm².` };
  }

  if (topic === "integers") {
    const first = randomInt(-12, 12);
    const second = randomInt(-12, 12);
    const operator = Math.random() < 0.5 ? "+" : "−";
    const answer = operator === "+" ? first + second : first - second;
    return { prompt: `${first < 0 ? `(${first})` : first} ${operator} ${second < 0 ? `(${second})` : second} = ?`, answer, explanation: `Ubica ambos números en la recta numérica y realiza la operación. El resultado es ${answer}.` };
  }

  if (topic === "rational") {
    const denominator = choose([3, 4, 5, 8]);
    const numeratorA = randomInt(1, denominator - 1);
    const numeratorB = randomInt(1, denominator - 1);
    const numerator = numeratorA + numeratorB;
    return {
      prompt: `${numeratorA}/${denominator} + ${numeratorB}/${denominator} = ?`,
      answer: numerator / denominator,
      answerDisplay: `${numerator}/${denominator}`,
      explanation: `Los denominadores son iguales: suma ${numeratorA} + ${numeratorB} y conserva ${denominator}.`,
    };
  }

  if (topic === "proportion") {
    const numerator = randomInt(2, 5);
    const denominator = randomInt(3, 8);
    const scale = randomInt(2, 5);
    return { prompt: `${numerator}/${denominator} = x/${denominator * scale}. ¿Cuánto vale x?`, answer: numerator * scale, explanation: `El denominador se multiplicó por ${scale}; multiplica también el numerador: ${numerator} × ${scale} = ${numerator * scale}.` };
  }

  if (topic === "rule-of-three") {
    const unitPrice = randomInt(2, 9);
    const knownQuantity = randomInt(2, 5);
    const targetQuantity = randomInt(6, 12);
    return { prompt: `${knownQuantity} cuadernos cuestan ${knownQuantity * unitPrice} pesos. ¿Cuánto cuestan ${targetQuantity}?`, answer: targetQuantity * unitPrice, explanation: `Cada cuaderno cuesta ${unitPrice} pesos; multiplica ese valor por ${targetQuantity} para obtener ${targetQuantity * unitPrice} pesos.` };
  }

  if (topic === "algebra" || topic === "equations") {
    const coefficient = randomInt(2, 7);
    const solution = randomInt(2, 9);
    const constant = randomInt(1, 12);
    const total = coefficient * solution + constant;
    return { prompt: `${coefficient}x + ${constant} = ${total}. ¿Cuánto vale x?`, answer: solution, explanation: `Resta ${constant} en ambos lados y divide entre ${coefficient}; x = ${solution}.` };
  }

  if (topic === "factorization") {
    const [first, second] = choose([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]]);
    const sum = first + second;
    const product = first * second;
    const answer = `(x + ${first})(x + ${second})`;
    return {
      prompt: `¿Qué producto equivale a x² + ${sum}x + ${product}?`,
      answer,
      distractors: [`(x − ${first})(x − ${second})`, `(x + ${sum})(x + ${product})`],
      explanation: `Busca dos números que sumen ${sum} y cuyo producto sea ${product}: ${first} y ${second}.`,
    };
  }

  if (topic === "systems") {
    const x = randomInt(4, 10);
    const y = randomInt(1, 8);
    return { prompt: `Sistema: x + y = ${x + y}; x − y = ${x - y}. ¿Cuánto vale x?`, answer: x, explanation: `Al sumar las ecuaciones, 2x = ${2 * x}; divide entre 2 para encontrar x = ${x}.` };
  }

  if (topic === "functions") {
    const coefficient = randomInt(2, 7);
    const constant = randomInt(-5, 8);
    const input = randomInt(1, 8);
    const answer = coefficient * input + constant;
    return { prompt: `Si f(x) = ${coefficient}x ${constant < 0 ? "−" : "+"} ${Math.abs(constant)}, ¿cuánto vale f(${input})?`, answer, explanation: `Sustituye x por ${input}: ${coefficient} × ${input} ${constant < 0 ? "−" : "+"} ${Math.abs(constant)} = ${answer}.` };
  }

  if (topic === "trigonometry") {
    const [opposite, hypotenuse] = choose([[3, 5], [5, 13], [8, 17]]);
    const scale = randomInt(2, 8);
    return { prompt: `Si sen(θ) = ${opposite}/${hypotenuse} y el cateto opuesto mide ${opposite * scale} cm, ¿cuánto mide la hipotenusa?`, answer: hypotenuse * scale, explanation: `Usa sen(θ) = cateto opuesto/hipotenusa y despeja la hipotenusa: ${opposite * scale} × ${hypotenuse}/${opposite} = ${hypotenuse * scale} cm.` };
  }

  if (topic === "limits") {
    const coefficient = randomInt(2, 6);
    const constant = randomInt(1, 9);
    const value = randomInt(1, 8);
    const answer = coefficient * value + constant;
    return { prompt: `¿Cuál es lim cuando x → ${value} de (${coefficient}x + ${constant})?`, answer, explanation: `Como es una función lineal continua, sustituye x = ${value}: ${coefficient} × ${value} + ${constant} = ${answer}.` };
  }

  const a = randomInt(1, 4);
  const b = randomInt(1, 6);
  const x = randomInt(1, 8);
  const answer = 2 * a * x + b;
  return { prompt: `Si f(x) = ${a}x² + ${b}x, ¿cuánto vale f'(${x})?`, answer, explanation: `Aplica la regla de la potencia: f'(x) = 2ax + b. Al sustituir x = ${x}, obtienes ${answer}.` };
}

function mathExampleForTopic(grade, topic) {
  const examples = {
    addition: grade === 1
      ? "3 + 2 = 5: al reunir 3 objetos y 2 objetos hay 5 en total."
      : "27 + 15 = 42: 7 + 5 forman 12 unidades; reagrupa 10 como una decena.",
    subtraction: grade === 1
      ? "9 − 4 = 5: si quitas 4 objetos de un grupo de 9, quedan 5."
      : "52 − 28 = 24: reagrupa una decena como 10 unidades antes de restar.",
    multiplication: "4 × 3 = 12: cuatro grupos con tres objetos cada uno reúnen 12 objetos.",
    division: "12 ÷ 3 = 4: al repartir 12 objetos en 3 grupos iguales, van 4 en cada grupo.",
    fractions: "1/4 + 2/4 = 3/4: conserva el denominador y suma los numeradores.",
    perimeter: "Un rectángulo de 5 cm por 3 cm tiene perímetro 2 × (5 + 3) = 16 cm.",
    decimals: "2,5 + 1,3 = 3,8: alinea las comas decimales antes de sumar.",
    percentages: "El 25 % de 80 es 20: 25/100 × 80 = 20.",
    area: "Un rectángulo de 6 cm por 4 cm tiene área 6 × 4 = 24 cm².",
    integers: "−3 + 5 = 2: desde −3, avanza 5 unidades hacia la derecha en la recta numérica.",
    rational: "2/5 + 1/5 = 3/5: con denominadores iguales, suma los numeradores.",
    proportion: "2/3 = x/12: el denominador se multiplicó por 4, así que x = 2 × 4 = 8.",
    "rule-of-three": "Si 2 cuadernos cuestan 4 pesos, 1 cuesta 2 y 5 cuestan 10 pesos.",
    algebra: "3x + 6 = 21: resta 6 y divide entre 3; x = 5.",
    equations: "4x − 8 = 12: suma 8 a ambos lados y divide entre 4; x = 5.",
    factorization: "x² + 7x + 12 = (x + 3)(x + 4): 3 + 4 = 7 y 3 × 4 = 12.",
    systems: "Si x + y = 8 y x − y = 2, suma las ecuaciones: 2x = 10; x = 5 y = 3.",
    functions: "Si f(x) = 2x + 3, entonces f(4) = 2 × 4 + 3 = 11.",
    trigonometry: "Si sen(θ) = 3/5 y el cateto opuesto mide 6 cm, la hipotenusa mide 10 cm.",
    limits: "lim cuando x → 2 de (3x + 1) = 3 × 2 + 1 = 7.",
    derivatives: "Si f(x) = x² + 2x, entonces f'(x) = 2x + 2; por eso f'(3) = 8.",
  };
  return examples[topic];
}

const mathTopicLearningGuides = {
  addition: {
    outcome: "Sumar cantidades y explicar cuándo se reagrupan unidades en decenas.",
    explanation: "La suma reúne cantidades. El valor de una cifra depende de su posición: unidades, decenas, centenas y más.",
    steps: ["Alinea las cifras por valor posicional.", "Suma primero las unidades.", "Si completas diez, escribe las unidades y lleva una decena.", "Suma las decenas y comprueba el resultado con una estimación."],
    tips: ["Usa una tabla de valor posicional si las cifras se desordenan.", "Estima antes de calcular para saber aproximadamente cuánto debe dar."],
    commonMistake: "Olvidar sumar la decena que se reagrupó.",
  },
  subtraction: {
    outcome: "Encontrar cuánto queda o comparar dos cantidades, reagrupando cuando sea necesario.",
    explanation: "Restar puede significar quitar una cantidad o hallar la diferencia entre dos valores.",
    steps: ["Alinea unidades y decenas.", "Resta las unidades; si no alcanza, reagrupa una decena como diez unidades.", "Resta las decenas y verifica sumando la diferencia al sustraendo."],
    tips: ["Comprueba con la operación inversa: diferencia + cantidad quitada = cantidad inicial.", "En los primeros grados, representa la reagrupación con dibujos o fichas."],
    commonMistake: "Restar siempre el dígito menor del mayor sin respetar cuál número se está quitando.",
  },
  multiplication: {
    outcome: "Resolver productos como grupos iguales y relacionarlos con sumas repetidas.",
    explanation: "Multiplicar reúne grupos del mismo tamaño. En 4 × 3 hay 4 grupos de 3, que también se pueden sumar como 3 + 3 + 3 + 3.",
    steps: ["Identifica cuántos grupos hay y cuántos elementos tiene cada grupo.", "Recuerda la tabla o descompón un factor en partes fáciles.", "Multiplica y revisa el producto con una suma repetida o una estimación."],
    tips: ["Practica las tablas en orden mezclado, no solo de memoria en secuencia.", "Usa propiedades: 6 × 8 también puede pensarse como 6 × (4 + 4)."],
    commonMistake: "Confundir el número de grupos con los elementos de cada grupo en un problema escrito.",
  },
  division: {
    outcome: "Repartir una cantidad en grupos iguales y comprobar el cociente.",
    explanation: "Dividir responde cuántos elementos van en cada grupo o cuántos grupos iguales se pueden formar.",
    steps: ["Identifica la cantidad total y el número o tamaño de los grupos.", "Busca el número que, multiplicado por el divisor, produce el dividendo.", "Comprueba multiplicando cociente por divisor; si hay residuo, verifica que sea menor que el divisor."],
    tips: ["Usa la multiplicación como operación inversa.", "Dibuja los grupos cuando el problema describe un reparto."],
    commonMistake: "Cambiar el orden de dividendo y divisor, o no revisar si el resultado tiene sentido en el contexto.",
  },
  fractions: {
    outcome: "Representar partes iguales de un todo y sumar fracciones sencillas.",
    explanation: "El denominador indica en cuántas partes iguales se divide el todo; el numerador, cuántas partes se toman. Solo se suman directamente los numeradores cuando los denominadores son iguales.",
    steps: ["Comprueba que las partes del todo sean iguales.", "Si los denominadores coinciden, suma los numeradores y conserva el denominador.", "Simplifica la fracción cuando numerador y denominador tengan un factor común."],
    tips: ["Dibuja barras o círculos divididos en partes iguales.", "Si los denominadores son distintos, busca fracciones equivalentes con un denominador común antes de sumar."],
    commonMistake: "Sumar también los denominadores; por ejemplo, 1/4 + 2/4 no es 3/8.",
  },
  perimeter: {
    outcome: "Calcular la longitud total que rodea una figura.",
    explanation: "El perímetro es la suma de las longitudes de todos los lados. En un rectángulo, los lados opuestos miden lo mismo, por eso P = 2 × (largo + ancho).",
    steps: ["Identifica la figura y las medidas de sus lados.", "Suma cada lado una vez o usa una fórmula válida para esa figura.", "Escribe la unidad de longitud y revisa que no hayas calculado el área."],
    tips: ["Marca los lados que ya sumaste para no repetirlos ni olvidarlos.", "Perímetro usa unidades como cm o m; área usa unidades cuadradas."],
    commonMistake: "Multiplicar largo por ancho: eso calcula el área del rectángulo, no su perímetro.",
  },
  decimals: {
    outcome: "Sumar decimales comprendiendo el valor de décimas y centésimas.",
    explanation: "Los números decimales representan unidades y partes de una unidad. La coma separa la parte entera de la parte decimal.",
    steps: ["Alinea las comas decimales en columnas.", "Completa con ceros a la derecha si ayuda a alinear las cifras.", "Suma como con números enteros y coloca la coma en la misma columna."],
    tips: ["Estima el resultado antes de operar.", "Lee cada cifra según su posición: décimas, centésimas y milésimas."],
    commonMistake: "Alinear los números por el último dígito en vez de alinear las comas.",
  },
  percentages: {
    outcome: "Interpretar un porcentaje como una parte de cada cien y calcularlo en una cantidad.",
    explanation: "Por ciento significa “de cada cien”. Para calcular p % de una cantidad, puedes multiplicar la cantidad por p/100.",
    steps: ["Identifica la cantidad total y el porcentaje solicitado.", "Convierte el porcentaje en fracción sobre 100 o en decimal.", "Multiplica por la cantidad y verifica si el resultado es razonable."],
    tips: ["10 % es la décima parte; 50 % es la mitad; 25 % es la cuarta parte.", "Calcula primero el 10 % moviendo la coma una posición a la izquierda."],
    commonMistake: "Tratar el porcentaje como un número entero; 25 % equivale a 0,25, no a 25 veces la cantidad.",
  },
  area: {
    outcome: "Medir la superficie de un rectángulo usando sus dimensiones.",
    explanation: "El área cuenta cuántas unidades cuadradas cubren una superficie. En un rectángulo, A = largo × ancho.",
    steps: ["Identifica largo y ancho en la misma unidad.", "Multiplica las dos medidas.", "Expresa el resultado en unidades cuadradas, como cm² o m²."],
    tips: ["Dibuja una cuadrícula para entender por qué se multiplican filas por columnas.", "Convierte las medidas a la misma unidad antes de operar."],
    commonMistake: "Escribir cm en vez de cm² o sumar los lados como si buscaras el perímetro.",
  },
  integers: {
    outcome: "Operar con números positivos y negativos usando la recta numérica y las reglas de signos.",
    explanation: "Los enteros incluyen números positivos, negativos y cero. En la recta numérica, los negativos están a la izquierda del cero.",
    steps: ["Ubica los números y la operación en la recta numérica.", "Al sumar un positivo, avanza a la derecha; al sumar un negativo, avanza a la izquierda.", "Para restar, suma el opuesto del número y comprueba la posición final."],
    tips: ["Dibuja la recta numérica hasta que las reglas de signos sean familiares.", "Recuerda que restar un negativo equivale a sumar."],
    commonMistake: "Aplicar la regla de signos de la multiplicación a una suma sin analizar los valores.",
  },
  rational: {
    outcome: "Representar y operar con números racionales escritos como fracciones.",
    explanation: "Un número racional puede expresarse como una fracción de enteros con denominador distinto de cero. Fracciones equivalentes representan el mismo valor.",
    steps: ["Identifica numeradores y denominadores.", "Para sumar, usa denominador común; con denominadores iguales, suma numeradores.", "Simplifica el resultado y comprueba si queda entre los valores esperados."],
    tips: ["Multiplicar o dividir numerador y denominador por el mismo número crea una fracción equivalente.", "Usa una recta numérica para comparar fracciones."],
    commonMistake: "Operar numeradores y denominadores por separado sin buscar equivalencias.",
  },
  proportion: {
    outcome: "Encontrar un valor desconocido cuando dos razones son equivalentes.",
    explanation: "Una proporción afirma que dos razones tienen el mismo valor. Si una razón se amplía o reduce, la otra debe hacerlo por el mismo factor.",
    steps: ["Escribe las razones en el mismo orden y con unidades comparables.", "Identifica el factor que transforma un término en el correspondiente.", "Aplica el mismo factor al término desconocido y verifica la igualdad."],
    tips: ["Comprueba con productos cruzados cuando trabajes con a/b = c/d.", "Antes de calcular, pregunta si la relación es directa o inversa."],
    commonMistake: "Comparar cantidades que no están en el mismo orden o mezclar unidades diferentes.",
  },
  "rule-of-three": {
    outcome: "Resolver situaciones de proporcionalidad directa con una cantidad desconocida.",
    explanation: "En una relación directa, si una cantidad se multiplica por un factor, la otra también. Primero conviene identificar cuánto corresponde a una unidad.",
    steps: ["Organiza los datos en pares de cantidades relacionadas.", "Calcula el valor por una unidad o plantea una proporción.", "Multiplica por la cantidad buscada y conserva la unidad de respuesta."],
    tips: ["Verifica si al aumentar una cantidad también aumenta la otra.", "Comprueba el resultado con una estimación o calculando el valor unitario."],
    commonMistake: "Usar regla de tres directa cuando la relación es inversa, o ignorar qué magnitudes se están comparando.",
  },
  algebra: {
    outcome: "Representar una cantidad desconocida con una variable y despejarla.",
    explanation: "Una variable representa un valor que no conocemos o que puede cambiar. Una ecuación conserva la igualdad si hacemos la misma operación en ambos lados.",
    steps: ["Identifica la incógnita y escribe la relación como una ecuación.", "Deshaz las operaciones en orden inverso, haciendo lo mismo en ambos lados.", "Sustituye el resultado para comprobar que la igualdad se cumple."],
    tips: ["Escribe cada operación intermedia para no perder signos.", "Piensa en la ecuación como una balanza: conserva el equilibrio."],
    commonMistake: "Cambiar un término de lado sin entender que se aplica la operación inversa a ambos lados.",
  },
  factorization: {
    outcome: "Escribir un polinomio como producto de factores más sencillos.",
    explanation: "Factorizar descompone una expresión en productos. En x² + bx + c, busca dos números cuya suma sea b y cuyo producto sea c.",
    steps: ["Ordena el trinomio por potencias de x.", "Busca dos números que sumen el coeficiente de x y multipliquen el término independiente.", "Escribe los binomios y multiplícalos de nuevo para verificar."],
    tips: ["Haz una lista de parejas de factores de c.", "Comprueba los signos usando la suma y el producto requeridos."],
    commonMistake: "Elegir números que suman el coeficiente central pero no producen el término independiente.",
  },
  equations: {
    outcome: "Resolver una ecuación lineal y verificar el valor de la incógnita.",
    explanation: "Resolver una ecuación es encontrar el valor que hace verdadera la igualdad. Las operaciones inversas ayudan a dejar sola la variable.",
    steps: ["Simplifica cada lado si hay términos semejantes.", "Aísla los términos con variable en un lado y las constantes en el otro.", "Divide por el coeficiente y sustituye la solución para comprobar."],
    tips: ["Mantén la igualdad haciendo la misma operación a ambos lados.", "Revisa con cuidado los signos al sumar o restar."],
    commonMistake: "Dividir solo un término de la ecuación o hacer una operación en un lado y no en el otro.",
  },
  systems: {
    outcome: "Encontrar valores que satisfacen dos ecuaciones al mismo tiempo.",
    explanation: "La solución de un sistema es el par de valores que hace verdaderas todas sus ecuaciones. Sustitución y eliminación son métodos comunes.",
    steps: ["Organiza las ecuaciones y observa si una variable puede eliminarse fácilmente.", "Suma o resta ecuaciones, o despeja una variable y sustitúyela en la otra.", "Encuentra la segunda variable y verifica el par en las dos ecuaciones originales."],
    tips: ["Ordena los términos x, y y las constantes en columnas.", "La gráfica permite interpretar la solución como el punto de intersección."],
    commonMistake: "Dar solo un valor y no comprobar que ambos valores satisfacen las dos ecuaciones.",
  },
  functions: {
    outcome: "Evaluar una función sustituyendo su variable por un valor dado.",
    explanation: "Una función asigna una salida a cada entrada permitida. La notación f(x) nombra el resultado para una entrada x.",
    steps: ["Identifica la expresión de la función y el valor de entrada.", "Sustituye cada x por el valor, usando paréntesis si es negativo.", "Respeta el orden de las operaciones y calcula la salida."],
    tips: ["Puedes organizar entradas y salidas en una tabla.", "Comprueba el cálculo reemplazando la entrada una segunda vez."],
    commonMistake: "Confundir f(x) con f multiplicado por x o no usar paréntesis al sustituir.",
  },
  trigonometry: {
    outcome: "Relacionar lados y ángulos de un triángulo rectángulo con razones trigonométricas.",
    explanation: "Seno, coseno y tangente comparan pares de lados respecto a un ángulo. SOH-CAH-TOA ayuda a recordar esas razones.",
    steps: ["Marca el ángulo de referencia y el lado opuesto, el adyacente y la hipotenusa.", "Elige seno, coseno o tangente según los lados conocidos y buscados.", "Escribe la proporción, despeja y revisa que las unidades y el resultado tengan sentido."],
    tips: ["La hipotenusa siempre está frente al ángulo recto.", "Asegúrate de que la calculadora esté en grados o radianes según el ejercicio."],
    commonMistake: "Elegir el lado opuesto o adyacente con respecto a un ángulo distinto del indicado.",
  },
  limits: {
    outcome: "Interpretar el valor al que se aproxima una función cuando la entrada se acerca a un número.",
    explanation: "Un límite describe el comportamiento cercano a un punto, aunque la función no tenga que estar definida allí. Para funciones lineales, la sustitución directa permite evaluarlo.",
    steps: ["Identifica hacia qué valor se acerca x.", "Analiza la expresión cerca de ese valor; prueba la sustitución directa si la función es continua.", "Si aparece una indeterminación, simplifica o usa otro método antes de concluir."],
    tips: ["Una tabla de valores próximos ayuda a visualizar la tendencia.", "No confundas el límite con el valor de la función en el punto."],
    commonMistake: "Aplicar sustitución directa a cualquier expresión sin revisar si produce una indeterminación.",
  },
  derivatives: {
    outcome: "Calcular una derivada básica e interpretar la tasa de cambio instantánea.",
    explanation: "La derivada indica cómo cambia una función en un punto. Para potencias, la regla básica es d/dx(xⁿ) = n·xⁿ⁻¹.",
    steps: ["Identifica cada término y su exponente.", "Multiplica cada coeficiente por el exponente y reduce el exponente en uno.", "Deriva las constantes como cero y evalúa en el valor solicitado."],
    tips: ["Aplica la regla término por término en sumas de potencias.", "Comprueba que al derivar x² obtienes 2x y al derivar x obtienes 1."],
    commonMistake: "Bajar el exponente sin restarle uno o dejar una constante en la derivada.",
  },
};

const subjectLearningGuides = {
  "Lengua Castellana": {
    outcome: "Comprender el tema del texto y comunicar ideas de forma clara.",
    explanation: "Lee para encontrar la idea principal y las pistas que la apoyan; luego explica con tus propias palabras cómo se relaciona con el tema del grado.",
    steps: ["Lee el texto completo una vez para entender de qué trata.", "Vuelve a leer y marca palabras, personajes, ideas o datos importantes.", "Organiza lo encontrado y responde usando evidencia del texto."],
    examples: {
      3: "En «El perro veloz corre», «perro» nombra, «veloz» describe y «corre» expresa la acción.",
      4: "«Bogotá es la capital de Colombia» informa; «Ayer viajé a Bogotá» cuenta un hecho.",
      8: "Tesis: «Leer en grupo fortalece la comprensión»; una razón debe explicar por qué la apoya.",
      11: "Una interpretación crítica presenta una idea sobre el texto y la respalda con una cita o detalle concreto.",
    },
    example: "Después de leer un párrafo, resume su idea central en una oración y señala qué frase te ayudó a reconocerla.",
    tips: ["Detente ante una palabra desconocida e intenta inferirla por el contexto.", "Distingue lo que el texto dice de lo que tú concluyes.", "Revisa mayúsculas, puntuación y claridad antes de entregar."],
    commonMistake: "Responder con una opinión sin explicar qué parte del texto la respalda.",
  },
  "Ciencias Naturales": {
    outcome: "Describir un fenómeno y justificarlo con observaciones y conceptos científicos.",
    explanation: "La ciencia observa patrones, propone explicaciones y las contrasta con evidencias. El tema del grado conecta los seres vivos, la materia y los cambios que observamos.",
    steps: ["Formula una pregunta concreta sobre lo que observas.", "Registra datos o características sin confundir observación con explicación.", "Relaciona la evidencia con el concepto y comunica una conclusión."],
    examples: {
      1: "Una planta es un ser vivo: crece y necesita agua, luz y nutrientes para desarrollarse.",
      2: "La raíz absorbe agua del suelo; el tallo ayuda a sostener la planta y transportar sustancias.",
      3: "En un ecosistema, las plantas, los animales y el ambiente se relacionan; si cambia un elemento, otros pueden verse afectados.",
      4: "Al correr, el cuerpo transforma energía química de los alimentos en movimiento y calor.",
      5: "Una mezcla de arena y agua contiene dos materiales que pueden separarse por filtración.",
      6: "La membrana celular rodea la célula y regula el intercambio de sustancias con el entorno.",
      7: "Durante la circulación, la sangre transporta oxígeno y nutrientes y recoge algunos desechos.",
      8: "Los elementos de la tabla periódica se organizan por número atómico creciente.",
      9: "El ADN almacena información hereditaria; una variación puede transmitirse entre generaciones.",
    },
    example: "Compara dos materiales: registra una propiedad observable de cada uno y explica qué evidencia usaste.",
    tips: ["Registra unidades junto a las medidas.", "Diferencia una observación de una hipótesis.", "No cambies varias condiciones a la vez al comparar resultados."],
    commonMistake: "Presentar una conclusión sin mostrar qué observaciones o datos la sustentan.",
  },
  Inglés: {
    outcome: "Comprender y comunicar una idea sencilla usando vocabulario y contexto.",
    explanation: "El vocabulario se entiende mejor dentro de frases y situaciones. Observa quién hace la acción, qué ocurre y qué palabras dan pistas.",
    steps: ["Lee o escucha la frase completa.", "Busca palabras conocidas y reconoce quién o qué realiza la acción.", "Usa el contexto para inferir lo nuevo y prueba la frase en una respuesta propia."],
    examples: { 3: "En «The sky is blue», «sky» es cielo y «blue» describe su color." },
    example: "Si lees «The cat drinks water», el verbo «drinks» indica la acción y «water» ayuda a entender la frase.",
    tips: ["Aprende palabras con una frase y una imagen, no como listas aisladas.", "Practica pronunciación en voz alta sin preocuparte por equivocarte.", "Compara cognados con cuidado: algunas palabras se parecen, pero no significan lo mismo."],
    commonMistake: "Traducir palabra por palabra e ignorar el sentido de la oración completa.",
  },
  "Ciencias Sociales": {
    outcome: "Relacionar lugares, actores, causas y consecuencias para explicar procesos sociales.",
    explanation: "Los hechos sociales ocurren en un tiempo y un lugar, y afectan de forma distinta a grupos y comunidades.",
    steps: ["Ubica el proceso en el tiempo y el espacio.", "Identifica quiénes participaron y qué necesidades o decisiones influyeron.", "Relaciona causas con consecuencias y apoya la explicación con fuentes."],
    example: "Para estudiar un cambio en el barrio, compara cómo era antes, qué lo transformó y a quiénes afecta hoy.",
    tips: ["Lee mapas, imágenes y líneas de tiempo junto con el texto.", "Compara más de una fuente y fíjate en su fecha y autoría.", "Evita explicar un proceso complejo con una sola causa."],
    commonMistake: "Memorizar una fecha o un nombre sin entender las relaciones del proceso.",
  },
  "Ética y Valores": {
    outcome: "Analizar decisiones considerando el respeto, las necesidades y sus consecuencias.",
    explanation: "La reflexión ética ayuda a examinar qué opciones existen, quiénes pueden verse afectados y qué principios orientan una decisión.",
    steps: ["Describe la situación sin juzgar de inmediato.", "Escucha los puntos de vista y reconoce a quiénes afecta.", "Compara opciones, consecuencias y valores antes de proponer una decisión respetuosa."],
    example: "Si un compañero queda por fuera de un equipo, escucha lo ocurrido y propón una forma justa de incluirlo.",
    tips: ["Explica tus razones con respeto.", "Considera cómo puede sentirse cada persona involucrada.", "Distingue un desacuerdo de una falta de respeto."],
    commonMistake: "Creer que dialogar significa que todas las personas deben pensar igual.",
  },
  Religión: {
    outcome: "Conocer ideas y tradiciones religiosas o espirituales con respeto por la diversidad.",
    explanation: "El estudio de la religión puede abordar relatos, símbolos, celebraciones y preguntas sobre el sentido. Se aprende describiendo las tradiciones sin imponer creencias.",
    steps: ["Identifica la tradición, comunidad o relato del tema.", "Reconoce su contexto y el significado que tiene para quienes lo practican.", "Compara perspectivas con lenguaje respetuoso y fuentes confiables."],
    example: "Al estudiar una celebración, registra qué recuerda la comunidad y qué símbolos utiliza, sin asumir que todas las personas la viven igual.",
    tips: ["Usa expresiones como «para esta comunidad» al describir una creencia.", "Pregunta con respeto cuando una tradición sea nueva para ti.", "Distingue información histórica de una opinión personal."],
    commonMistake: "Generalizar una tradición o presentar una creencia como si fuera compartida por todos.",
  },
  Artística: {
    outcome: "Explorar decisiones artísticas y explicar cómo comunican una intención.",
    explanation: "Una obra usa recursos como línea, forma, color, ritmo, sonido o movimiento para expresar ideas y provocar respuestas.",
    steps: ["Define qué quieres comunicar o qué sensación explorar.", "Elige materiales y recursos que ayuden a expresar esa intención.", "Crea, observa el resultado y ajusta una decisión explicando por qué."],
    example: "Usa líneas curvas y colores cálidos para representar una escena tranquila; luego compara el efecto con líneas rectas y colores fríos.",
    tips: ["Prueba más de una solución antes de escoger.", "Describe tus decisiones, no solo si la obra te gusta.", "Cuida los materiales y respeta las creaciones de otras personas."],
    commonMistake: "Pensar que existe una única respuesta correcta para toda creación artística.",
  },
  "Educación Física": {
    outcome: "Comprender la actividad física y practicar movimientos con atención y cuidado.",
    explanation: "La actividad física implica movimiento corporal. Una práctica segura considera el espacio, la progresión del esfuerzo, las reglas y las señales del cuerpo.",
    steps: ["Revisa el espacio y escucha las instrucciones.", "Empieza con movimientos suaves y aumenta la intensidad gradualmente.", "Realiza la actividad con técnica y termina bajando el ritmo e hidratándote."],
    example: "Antes de un juego de carrera, camina, mueve articulaciones suavemente y practica aceleraciones cortas antes de correr.",
    tips: ["Usa ropa y calzado apropiados para la actividad.", "Descansa si sientes malestar y avisa a un adulto o docente.", "Prioriza el control del movimiento antes de aumentar velocidad o dificultad."],
    commonMistake: "Empezar con esfuerzo máximo sin preparar el cuerpo ni atender las instrucciones.",
  },
  "Tecnología e Informática": {
    outcome: "Usar herramientas digitales para resolver tareas de manera segura y organizada.",
    explanation: "La tecnología combina herramientas, instrucciones y decisiones humanas. Un proceso digital puede planearse, probarse y mejorarse sin exponer datos personales.",
    steps: ["Define la tarea y qué resultado necesitas.", "Elige una herramienta adecuada y organiza los pasos antes de ejecutarlos.", "Prueba el resultado, corrige errores y verifica la privacidad antes de compartir."],
    example: "Para crear una presentación, organiza primero las ideas, agrega solo imágenes necesarias y revisa que no aparezcan datos privados.",
    tips: ["No compartas contraseñas ni datos personales.", "Guarda copias de los trabajos importantes.", "Consulta a un adulto o docente ante enlaces o archivos inesperados."],
    commonMistake: "Compartir un archivo o enlace sin revisar quién podrá verlo y qué información contiene.",
  },
  Biología: {
    outcome: "Relacionar estructuras y procesos de los seres vivos con su ambiente.",
    explanation: "La biología estudia los seres vivos y sus interacciones, desde moléculas y células hasta organismos y ecosistemas.",
    steps: ["Identifica el nivel de organización del tema: molécula, célula, organismo o ecosistema.", "Describe las estructuras o factores involucrados.", "Explica cómo se relacionan y usa evidencia para sustentar la conclusión."],
    examples: {
      10: "La biodiversidad incluye variedad de especies, genes y ecosistemas; se puede describir en distintas escalas.",
      11: "Un gen es un segmento de ADN relacionado con información hereditaria; no determina por sí solo todos los rasgos de una persona.",
    },
    example: "En una cadena alimentaria, sigue cómo pasa la materia y la energía entre productores y consumidores.",
    tips: ["Usa diagramas para representar procesos.", "Distingue correlación de causa.", "Al hablar de herencia, recuerda que ambiente y múltiples genes también influyen en muchos rasgos."],
    commonMistake: "Explicar un proceso biológico como si dependiera de una sola estructura o causa.",
  },
  Física: {
    outcome: "Usar modelos, medidas y relaciones para explicar fenómenos físicos.",
    explanation: "La física estudia movimiento, fuerzas, energía, ondas y otros fenómenos. Un modelo simplifica una situación para describirla con conceptos y medidas.",
    steps: ["Dibuja la situación e identifica los objetos y magnitudes.", "Anota datos y unidades; selecciona una relación física que aplique.", "Calcula o describe el resultado y verifica unidades y sentido físico."],
    examples: {
      10: "Si un objeto recorre 100 m en 20 s, su rapidez media es 100 ÷ 20 = 5 m/s.",
      11: "Una onda puede transportar energía; en una cuerda, los puntos del medio oscilan mientras la perturbación avanza.",
    },
    example: "Para describir un movimiento, registra posición y tiempo en varios instantes y compara cuánto cambia la posición.",
    tips: ["Dibuja flechas para fuerzas y dirección del movimiento.", "Convierte todas las medidas a unidades compatibles antes de calcular.", "Comprueba si el resultado es razonable para la situación."],
    commonMistake: "Usar una fórmula por reconocer sus símbolos sin revisar qué magnitudes relaciona ni sus unidades.",
  },
  Química: {
    outcome: "Describir la materia y representar cambios usando modelos de partículas y símbolos químicos.",
    explanation: "La química estudia composición, propiedades y transformaciones de la materia. Los modelos ayudan a explicar lo que no siempre es visible a simple vista.",
    steps: ["Identifica las sustancias y sus propiedades observables.", "Decide si se trata de un cambio físico o de una transformación química.", "Representa los componentes y verifica que la descripción conserve la materia."],
    examples: {
      10: "El cloruro de sodio está formado por sodio y cloro; su fórmula es NaCl.",
      11: "El carbono puede formar distintos compuestos; en una fórmula, cada símbolo y subíndice indica qué átomos están presentes.",
    },
    example: "Al disolver sal en agua se forma una mezcla; al evaporar el agua, la sal puede recuperarse.",
    tips: ["Diferencia elemento, compuesto y mezcla.", "Lee los subíndices de una fórmula como cantidades de átomos.", "En ecuaciones químicas, cuenta los átomos a ambos lados."],
    commonMistake: "Confundir una mezcla con un compuesto o cambiar subíndices al balancear una ecuación.",
  },
  Geometría: {
    outcome: "Describir figuras y resolver problemas a partir de sus propiedades y medidas.",
    explanation: "La geometría estudia formas, posiciones, ángulos y relaciones espaciales. Un dibujo ayuda a organizar datos, pero las propiedades justifican la respuesta.",
    steps: ["Dibuja la figura y marca los datos conocidos.", "Identifica la propiedad o relación que conecta los datos con lo que buscas.", "Calcula con unidades y verifica que el resultado concuerde con la figura."],
    example: "Un triángulo tiene ángulos de 50° y 60°; el tercero mide 180° − 50° − 60° = 70°.",
    tips: ["No supongas que una figura está a escala.", "Escribe la unidad junto a cada medida.", "Usa marcas para señalar lados o ángulos iguales."],
    commonMistake: "Confiar solo en la apariencia del dibujo y no justificar con propiedades geométricas.",
  },
  Estadística: {
    outcome: "Organizar datos y comunicar qué muestran sin exagerar sus conclusiones.",
    explanation: "La estadística recoge, organiza y analiza datos para responder preguntas. Las gráficas y medidas resumen información, pero dependen de cómo se obtuvieron los datos.",
    steps: ["Formula una pregunta y reúne datos pertinentes.", "Organiza los valores en tablas o gráficas con títulos y escalas claras.", "Describe patrones y límites de la información antes de concluir."],
    example: "Para comparar frutas favoritas, cuenta cada respuesta y usa una gráfica de barras con una barra por fruta.",
    tips: ["Incluye unidades, título y etiquetas en las gráficas.", "La media puede cambiar mucho con valores extremos; compara también mediana y rango.", "Una muestra pequeña no siempre representa a toda la población."],
    commonMistake: "Afirmar que una gráfica demuestra una causa cuando solo muestra una comparación o asociación.",
  },
  Filosofía: {
    outcome: "Construir preguntas y argumentos con razones claras y conceptos definidos.",
    explanation: "La filosofía examina preguntas sobre conocimiento, realidad, justicia y vida en común. Argumentar consiste en ofrecer razones que apoyen una conclusión y considerar objeciones.",
    steps: ["Define la pregunta y aclara las palabras importantes.", "Formula una postura y ofrece razones que la apoyen.", "Revisa un contraargumento y explica por qué mantienes o ajustas tu postura."],
    example: "Conclusión: «Una regla es justa si protege a todos»; razón: «debe aplicarse con criterios conocidos y no arbitrarios».",
    tips: ["Separa una afirmación de la razón que la sustenta.", "Considera ejemplos y contraejemplos.", "Puedes cambiar de opinión si aparecen mejores razones."],
    commonMistake: "Confundir repetir una opinión con justificarla mediante un argumento.",
  },
  "Ciencias Económicas y Políticas": {
    outcome: "Analizar decisiones sobre recursos, instituciones y participación ciudadana.",
    explanation: "La economía estudia cómo se toman decisiones cuando los recursos son limitados; la política analiza cómo se organizan decisiones colectivas e instituciones.",
    steps: ["Identifica quién decide y qué recursos o necesidades están en juego.", "Compara opciones, beneficios, costos y personas afectadas.", "Explica la decisión con razones y considera sus consecuencias."],
    example: "Con un presupuesto limitado para una actividad escolar, lista necesidades, compara costos y acuerda prioridades con el grupo.",
    tips: ["Distingue hechos, opiniones e intereses.", "Consulta datos antes de comparar opciones.", "Analiza quién recibe beneficios y quién asume costos."],
    commonMistake: "Evaluar una decisión solo por su costo inmediato e ignorar sus efectos en otras personas.",
  },
};

function mathLearningDetails(grade, topic) {
  const guide = mathTopicLearningGuides[topic];
  if (!guide) throw new Error(`No existe una guía de aprendizaje para el tema matemático «${topic}».`);
  return { ...guide, example: mathExampleForTopic(grade, topic) };
}

function subjectLearningDetails(grade, subject, summary) {
  const guide = subjectLearningGuides[subject];
  if (!guide) throw new Error(`No existe una guía de aprendizaje para la asignatura «${subject}».`);
  const primarySubjectKey = subject === "Lengua Castellana" ? "language" : null;
  const primaryDetails = grade <= 5 && primarySubjectKey
    ? primaryLessonDetails[grade][primarySubjectKey]
    : null;
  return {
    outcome: primaryDetails?.goal ?? guide.outcome,
    explanation: guide.explanation,
    steps: guide.steps,
    example: primaryDetails?.example ?? guide.examples?.[grade] ?? guide.example,
    tips: guide.tips,
    commonMistake: guide.commonMistake,
  };
}

function renderLearningDetails(learning) {
  return `
    <div class="content-outcome">
      <span class="content-block-label">AL FINALIZAR PODRÁS</span>
      <p>${learning.outcome}</p>
    </div>
    <section class="content-detail-block">
      <h4>Explicación del tema</h4>
      <p>${learning.explanation}</p>
    </section>
    <section class="content-detail-block content-howto">
      <h4>Cómo resolverlo</h4>
      <ol>${learning.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
    </section>
    <div class="content-example">
      <span class="content-block-label">EJEMPLO EXPLICADO</span>
      <p>${learning.example}</p>
    </div>
    <section class="content-detail-block content-tips">
      <h4>Consejos útiles</h4>
      <ul>${learning.tips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
    </section>
    <div class="content-mistake">
      <span class="content-block-label">ERROR FRECUENTE</span>
      <p>${learning.commonMistake}</p>
    </div>
  `;
}

function renderMathTopicChoices(gamePicker) {
  gamePicker.querySelectorAll(".math-topic-choice").forEach((choice) => choice.remove());
  const quizChoice = gamePicker.querySelector("[data-game-mode='quiz']");
  const quizTitle = quizChoice.querySelector("strong");
  const quizDescription = quizChoice.querySelector("small");
  const isMath = currentSubject === "Matemáticas";
  quizTitle.textContent = isMath ? "Reto aleatorio" : "Quiz relámpago";
  quizDescription.textContent = isMath
    ? "Resuelve ejercicios variados de los temas de tu grado."
    : "Responde preguntas del tema de tu grado.";
  document.querySelector("#multiplication-game-choice").hidden = !isMath;
  document.querySelector("#online-multiplication-choice").hidden = !isMath;

  if (!isMath) return;
  const choices = mathTopicCatalog[currentGrade].map((topic) => `
    <button class="game-choice math-topic-choice" type="button" data-game-mode="math-topic" data-math-topic="${topic.id}">
      <span class="game-choice-icon" aria-hidden="true">${topic.icon}</span>
      <span class="game-choice-copy"><strong>${topic.title}</strong><small>${topic.description}</small></span>
      <span class="game-choice-arrow" aria-hidden="true">Jugar →</span>
    </button>
  `).join("");
  gamePicker.insertAdjacentHTML("afterbegin", choices);
}

function contentUnitsForSelection() {
  if (currentSubject === "Matemáticas") {
    return mathTopicCatalog[currentGrade].map((topic) => {
      const problem = generateMathTopicProblem(currentGrade, topic.id);
      return {
        title: topic.title.replace(/^Reto de /, "").replace(/^./, (letter) => letter.toLocaleUpperCase("es-CO")),
        summary: topic.description,
        learning: mathLearningDetails(currentGrade, topic.id),
        check: { ...problem, type: "number", answered: false },
      };
    });
  }

  const [title, summary] = lessonsForSubject(currentSubject)[0];
  const questionSet = topicQuizBank[currentGrade]?.[currentSubject] ?? subjectQuizBank[currentSubject];
  if (!questionSet) throw new Error(`No hay contenido interactivo configurado para ${currentSubject}, grado ${currentGrade}.`);

  return [questionSet, ...(questionSet.followUps ?? [])].map((question, index) => {
    const prompt = question.prompt ?? choose(question.prompts);
    const options = shuffle([
      { text: question.answer, correct: true },
      ...question.distractors.map((text) => ({ text, correct: false })),
    ]);
    return {
      title: index === 0 ? title : `${title} · práctica ${index + 1}`,
      summary: index === 0 ? summary : "Ejercicio adicional para aplicar lo aprendido en este tema.",
      learning: index === 0 ? subjectLearningDetails(currentGrade, currentSubject, summary) : null,
      check: {
        type: "choice",
        prompt,
        answer: question.answer,
        explanation: question.explanation,
        options,
        answered: false,
      },
    };
  });
}

function renderContent() {
  const contentSection = document.querySelector("#contenido");
  const isReady = Boolean(currentGrade && currentSubject);
  updatePageLinks();
  if (pageKind !== "content" || !contentSection) return;
  contentSection.hidden = !isReady;
  const selectionRequired = document.querySelector("#page-selection-required");
  if (selectionRequired) selectionRequired.hidden = isReady;
  if (!isReady) {
    currentContentChecks = [];
    if (contentUnitList) contentUnitList.innerHTML = "";
    return;
  }

  document.querySelector("#content-subject").textContent = currentSubject;
  document.querySelector("#content-grade").textContent = `Grado ${currentGrade}.º · Ruta de aprendizaje`;
  document.querySelector("#content-intro").textContent = "Estudia la explicación, sigue los pasos, revisa el ejemplo y los consejos; luego prueba lo aprendido. La ruta es orientativa y puede variar según cada colegio.";

  const units = contentUnitsForSelection();
  currentContentChecks = units.map(({ check }) => check);
  contentUnitList.innerHTML = units.map((unit, index) => {
    const check = unit.check;
    const practice = check.type === "number"
      ? `<form class="game-answer-form content-answer-form" data-content-form="${index}">
          <label class="visually-hidden" for="content-answer-${index}">Tu respuesta para ${unit.title}</label>
          <input id="content-answer-${index}" type="text" inputmode="decimal" autocomplete="off" placeholder="Escribe tu respuesta" required>
          <button type="submit">Comprobar</button>
        </form>`
      : `<div class="content-options" role="group" aria-label="Opciones para ${unit.title}">
          ${check.options.map((option, optionIndex) => `<button class="game-option" type="button" data-content-unit="${index}" data-option="${optionIndex}">${option.text}</button>`).join("")}
        </div>`;
    return `
      <article class="content-unit">
        <span class="content-unit-label">TEMA ${String(index + 1).padStart(2, "0")}</span>
        <h3>${unit.title}</h3>
        <p class="content-unit-overview">${unit.summary}</p>
        ${unit.learning ? renderLearningDetails(unit.learning) : ""}
        <div class="content-practice">
          <span class="content-block-label">PONLO EN PRÁCTICA</span>
          <p class="content-question">${check.prompt}</p>
          ${practice}
          <p class="content-feedback" id="content-feedback-${index}" aria-live="polite">Resuelve el ejercicio para ver la explicación.</p>
        </div>
      </article>
    `;
  }).join("");
}

function finishContentCheck(index, isCorrect) {
  const check = currentContentChecks[index];
  if (!check || check.answered) return;
  check.answered = true;
  const feedback = document.querySelector(`#content-feedback-${index}`);
  const answer = check.type === "number"
    ? check.answerDisplay ?? String(check.answer).replace(".", ",")
    : check.answer;

  if (check.type === "number") {
    const form = contentUnitList.querySelector(`[data-content-form="${index}"]`);
    form.querySelector("input").disabled = true;
    form.querySelector("button").disabled = true;
  } else {
    contentUnitList.querySelectorAll(`[data-content-unit="${index}"]`).forEach((button) => {
      const option = check.options[Number(button.dataset.option)];
      button.disabled = true;
      if (option.correct) button.classList.add("is-answer");
      else if (button.dataset.selected === "true") button.classList.add("is-selected-wrong");
    });
  }

  feedback.textContent = isCorrect
    ? `¡Correcto! ${check.explanation}`
    : `La respuesta correcta es «${answer}». ${check.explanation}`;
  feedback.classList.add(isCorrect ? "is-correct" : "is-incorrect");
}

function bindContentEvents() {
  contentUnitList.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-content-form]");
    if (!form) return;
    event.preventDefault();
    const index = Number(form.dataset.contentForm);
    const input = form.querySelector("input");
    if (!input.value.trim()) {
      input.focus();
      return;
    }
    const submittedAnswer = parseAnswer(input.value);
    const check = currentContentChecks[index];
    const isCorrect = Number.isFinite(submittedAnswer) && Math.abs(submittedAnswer - check.answer) < 0.000001;
    finishContentCheck(index, isCorrect);
  });

  contentUnitList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-content-unit]");
    if (!button) return;
    const index = Number(button.dataset.contentUnit);
    const check = currentContentChecks[index];
    if (!check || check.answered) return;
    const option = check.options[Number(button.dataset.option)];
    button.dataset.selected = "true";
    finishContentCheck(index, option.correct);
  });
}

function renderMathTopicGame(topicId) {
  const topic = mathTopicCatalog[currentGrade].find(({ id }) => id === topicId);
  if (!topic) throw new Error(`No existe el reto «${topicId}» para el grado ${currentGrade}.`);
  currentMathTopicId = topicId;
  const problem = generateMathTopicProblem(currentGrade, topicId);
  currentMathTopic = {
    ...problem,
    options: problem.distractors
      ? shuffle([
        { text: problem.answer, correct: true },
        ...problem.distractors.map((text) => ({ text, correct: false })),
      ])
      : null,
    answered: false,
  };
  document.querySelector("#math-topic-type").textContent = `RETO · GRADO ${currentGrade}.º`;
  document.querySelector("#math-topic-icon").textContent = topic.icon;
  document.querySelector("#math-topic-title").textContent = topic.title;
  document.querySelector("#math-topic-description").textContent = topic.description;
  document.querySelector("#math-topic-question").textContent = currentMathTopic.prompt;
  mathTopicOptions.hidden = !currentMathTopic.options;
  mathTopicForm.hidden = Boolean(currentMathTopic.options);
  mathTopicFeedback.className = "game-feedback";
  mathTopicFeedback.textContent = "¡Tú puedes!";
  mathTopicNext.hidden = true;

  if (currentMathTopic.options) {
    mathTopicOptions.innerHTML = currentMathTopic.options.map((option, index) => `
      <button class="game-option" type="button" data-math-topic-option="${index}">${option.text}</button>
    `).join("");
  } else {
    mathTopicInput.value = "";
    mathTopicInput.disabled = false;
    mathTopicForm.querySelector("button").disabled = false;
  }
}

function finishMathTopic(isCorrect) {
  if (!currentMathTopic || currentMathTopic.answered) return;
  currentMathTopic.answered = true;
  awardGamePoints(isCorrect);
  if (currentMathTopic.options) {
    mathTopicOptions.querySelectorAll(".game-option").forEach((button) => {
      const option = currentMathTopic.options[Number(button.dataset.mathTopicOption)];
      button.disabled = true;
      if (option.correct) button.classList.add("is-answer");
    });
    mathTopicFeedback.textContent = isCorrect
      ? `¡Correcto! +10 puntos. ${currentMathTopic.explanation}`
      : `La respuesta correcta es «${currentMathTopic.answer}». ${currentMathTopic.explanation}`;
  } else {
    mathTopicInput.disabled = true;
    mathTopicForm.querySelector("button").disabled = true;
    const answer = currentMathTopic.answerDisplay ?? String(currentMathTopic.answer).replace(".", ",");
    mathTopicFeedback.textContent = isCorrect
      ? `¡Correcto! +10 puntos. ${currentMathTopic.explanation}`
      : `La respuesta era ${answer}. ${currentMathTopic.explanation}`;
  }
  mathTopicFeedback.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  mathTopicNext.hidden = false;
}

function renderMathPlayerNameFields() {
  mathPlayerNameFields.innerHTML = "";
  const playerCount = Number(mathPlayerCount.value);
  for (let index = 0; index < playerCount; index += 1) {
    const label = document.createElement("label");
    label.className = "math-player-name-field";
    label.textContent = `Nombre del jugador ${index + 1}`;

    const input = document.createElement("input");
    input.type = "text";
    input.name = "math-player-name";
    input.maxLength = 20;
    input.required = true;
    input.autocomplete = "off";
    input.placeholder = `Jugador ${index + 1}`;
    label.append(input);
    mathPlayerNameFields.append(label);
  }
}

function generateMathPasswordOptions() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?";
  const limit = Math.floor(256 / alphabet.length) * alphabet.length;
  const randomByte = new Uint8Array(1);
  const passwords = new Set();

  while (passwords.size < 5) {
    let password = "";
    while (password.length < 14) {
      window.crypto.getRandomValues(randomByte);
      if (randomByte[0] < limit) password += alphabet[randomByte[0] % alphabet.length];
    }
    passwords.add(password);
  }
  return [...passwords];
}

function stopMathMultiplierTimer() {
  if (mathMultiplierTimerId) {
    window.clearInterval(mathMultiplierTimerId);
    mathMultiplierTimerId = undefined;
  }
}

function stopMathSequenceTimer() {
  if (mathChallengeTimerId) {
    window.clearInterval(mathChallengeTimerId);
    mathChallengeTimerId = undefined;
  }
}

function renderMathMultiplierScoreboard() {
  mathPlayerScoreboard.replaceChildren();
  mathMultiplierPlayers.forEach((player, index) => {
    const score = document.createElement("li");
    score.textContent = `${player.name}: ${player.score} ${player.score === 1 ? "punto" : "puntos"}`;
    score.classList.toggle("is-current", index === mathMultiplierPlayerIndex);
    mathPlayerScoreboard.append(score);
  });
}

function renderMathPasswordButtons(container, buttonAttribute) {
  container.replaceChildren();
  mathMultiplierPasswordOptions.forEach((password, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = password;
    button.dataset[buttonAttribute] = String(index);
    container.append(button);
  });
}

function renderMathSecretSetup() {
  const player = mathMultiplierPlayers[mathMultiplierPlayerIndex];
  if (!player) {
    mathSecretOptions.replaceChildren();
    mathSecretPlayer.textContent = "";
    document.querySelector("#math-secret-setup").hidden = true;
    document.querySelector("#math-multiplier-setup").hidden = true;
    document.querySelector("#math-multiplier-play").hidden = false;
    mathMultiplierPlayerIndex = 0;
    renderMathMultiplierScoreboard();
    renderMathMultiplierQuestion();
    return;
  }

  mathSecretPlayer.textContent = player.name;
  renderMathPasswordButtons(mathSecretOptions, "secretChoice");
}

function renderMathMultiplierQuestion() {
  stopMathMultiplierTimer();
  stopMathSequenceTimer();
  const table = choose(mathMultiplierTables);
  const multiplier = randomInt(1, 12);
  mathMultiplierQuestion = { answer: table * multiplier, answered: false, basePoints: 0 };
  mathMultiplierStartedAt = Date.now();
  document.querySelector("#math-current-player").textContent = `Turno de ${mathMultiplierPlayers[mathMultiplierPlayerIndex].name} · pregunta ${mathMultiplierTurnCounts[mathMultiplierPlayerIndex] + 1} de 10`;
  document.querySelector("#math-multiplier-question").textContent = `${table} × ${multiplier} = ¿?`;
  document.querySelector("#math-timer").textContent = "Tiempo: 0,0 s";
  mathMultiplierAnswer.value = "";
  mathMultiplierAnswer.disabled = false;
  mathMultiplierAnswerForm.querySelector("button").disabled = false;
  mathMultiplierFeedback.className = "game-feedback";
  mathMultiplierFeedback.textContent = "¡Tú puedes!";
  mathMultiplierActions.hidden = true;
  mathStealPanel.hidden = true;
  mathSequenceChallenge.hidden = true;
  document.querySelector("#math-turn-ui").hidden = false;
  mathMultiplierNext.hidden = true;
  mathMultiplierNext.textContent = "Siguiente turno →";
  renderMathMultiplierScoreboard();
  mathMultiplierAnswer.focus();
  mathMultiplierTimerId = window.setInterval(() => {
    const elapsedSeconds = (Date.now() - mathMultiplierStartedAt) / 1000;
    document.querySelector("#math-timer").textContent = `Tiempo: ${elapsedSeconds.toFixed(1).replace(".", ",")} s`;
  }, 100);
}

function finishMathMultiplierTurn(message, isCorrect) {
  mathMultiplierActions.hidden = true;
  mathStealPanel.hidden = true;
  mathMultiplierFeedback.textContent = message;
  mathMultiplierFeedback.className = `game-feedback ${isCorrect ? "is-correct" : "is-incorrect"}`;
  renderMathMultiplierScoreboard();
  if (mathMultiplierTurnCounts.every((turnCount) => turnCount >= 10)) {
    const highestScore = Math.max(...mathMultiplierPlayers.map(({ score }) => score));
    const winners = mathMultiplierPlayers.filter(({ score }) => score === highestScore).map(({ name }) => name);
    const result = winners.length === 1
      ? `Ganó ${winners[0]} con ${highestScore} puntos.`
      : `Empate entre ${winners.join(", ")} con ${highestScore} puntos.`;
    document.querySelector("#math-current-player").textContent = "Partida finalizada · 10 preguntas por jugador";
    mathMultiplierFeedback.textContent = `¡Partida terminada! ${result}`;
    mathMultiplierFeedback.className = "game-feedback is-correct";
    mathMultiplierNext.hidden = true;
  } else {
    mathMultiplierNext.hidden = false;
  }
}

function completeMathMultiplierAction(action) {
  const player = mathMultiplierPlayers[mathMultiplierPlayerIndex];
  if (action === "keep") {
    player.score += mathMultiplierQuestion.basePoints;
    finishMathMultiplierTurn(`¡Correcto! ${mathMultiplierQuestion.basePoints} puntos para ${player.name}.`, true);
    return;
  }
  if (action === "double") {
    const points = mathMultiplierQuestion.basePoints * 2;
    player.score += points;
    finishMathMultiplierTurn(`¡Correcto! Duplicaste los puntos: ${points} para ${player.name}.`, true);
    return;
  }

  const target = mathMultiplierPlayers[Number(mathStealTarget.value)];
  if (!target || target === player || target.score < 2) return;
  const guess = mathMultiplierPasswordGuesses.querySelector("[data-password-guess].is-selected");
  if (!guess) {
    mathMultiplierFeedback.textContent = "Elige una clave para hacer el intento.";
    mathMultiplierFeedback.className = "game-feedback is-incorrect";
    return;
  }
  if (guess.dataset.passwordGuess === String(mathMultiplierPasswordOptions.indexOf(target.password))) {
    const stolenPoints = Math.floor(target.score / 2);
    target.score -= stolenPoints;
    player.score += stolenPoints;
    mathPendingStealChallenge = {
      victimIndex: mathMultiplierPlayers.indexOf(target),
      thiefIndex: mathMultiplierPlayerIndex,
      stolenPoints,
      completed: false,
      succeeded: false,
    };
    startMathSequenceChallenge();
  } else {
    finishMathMultiplierTurn(`La clave no era esa. ${player.name} gastó su único intento de robo y no obtiene puntos.`, false);
  }
}

const mathSequenceOrders = [
  { instruction: "Ordena de menor a mayor.", sequence: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { instruction: "Ordena de mayor a menor.", sequence: [9, 8, 7, 6, 5, 4, 3, 2, 1] },
  { instruction: "Primero los impares de menor a mayor y luego los pares de menor a mayor.", sequence: [1, 3, 5, 7, 9, 2, 4, 6, 8] },
  { instruction: "Primero los pares de menor a mayor y luego los impares de menor a mayor.", sequence: [2, 4, 6, 8, 1, 3, 5, 7, 9] },
  { instruction: "Alterna el menor y el mayor disponible, empezando por el menor.", sequence: [1, 9, 2, 8, 3, 7, 4, 6, 5] },
];

function startMathSequenceChallenge() {
  const challenge = mathPendingStealChallenge;
  const victim = mathMultiplierPlayers[challenge.victimIndex];
  const thief = mathMultiplierPlayers[challenge.thiefIndex];
  const order = choose(mathSequenceOrders);
  const shuffledNumbers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  document.querySelector("#math-turn-ui").hidden = true;
  mathSequenceChallenge.hidden = false;
  document.querySelector("#math-steal-message").textContent = `¡${victim.name}, ${thief.name} te robó ${challenge.stolenPoints} puntos! Ordena los números en 10 segundos para recuperarlos.`;
  document.querySelector("#math-sequence-rule").textContent = order.instruction;
  document.querySelector("#math-shuffled-numbers").textContent = shuffledNumbers.join(" · ");
  document.querySelector("#math-sequence-timer").textContent = "Te quedan 10,0 s";
  mathSequenceAnswer.value = "";
  mathSequenceAnswer.disabled = false;
  mathSequenceForm.querySelector("button").disabled = false;
  mathSequenceFeedback.className = "game-feedback";
  mathSequenceFeedback.textContent = "Escribe la secuencia sin separadores o con espacios.";
  mathSequenceContinue.hidden = true;
  challenge.expectedSequence = order.sequence.join("");
  mathChallengeStartedAt = Date.now();
  mathSequenceAnswer.focus();
  mathChallengeTimerId = window.setInterval(() => {
    const remaining = Math.max(0, 10000 - (Date.now() - mathChallengeStartedAt));
    document.querySelector("#math-sequence-timer").textContent = `Te quedan ${(remaining / 1000).toFixed(1).replace(".", ",")} s`;
    if (remaining === 0) finishMathSequenceChallenge(false);
  }, 100);
}

function finishMathSequenceChallenge(succeeded) {
  if (!mathPendingStealChallenge || mathPendingStealChallenge.completed) return;
  stopMathSequenceTimer();
  mathPendingStealChallenge.completed = true;
  mathPendingStealChallenge.succeeded = succeeded;
  mathSequenceAnswer.disabled = true;
  mathSequenceForm.querySelector("button").disabled = true;
  const victim = mathMultiplierPlayers[mathPendingStealChallenge.victimIndex];
  const thief = mathMultiplierPlayers[mathPendingStealChallenge.thiefIndex];
  if (succeeded) {
    thief.score -= mathPendingStealChallenge.stolenPoints;
    victim.score += mathPendingStealChallenge.stolenPoints;
    mathSequenceFeedback.textContent = `¡Lo lograste! ${victim.name} recuperó los ${mathPendingStealChallenge.stolenPoints} puntos.`;
    mathSequenceFeedback.className = "game-feedback is-correct";
  } else {
    mathSequenceFeedback.textContent = `Se acabó el tiempo. ${victim.name} no recupera los puntos en este reto.`;
    mathSequenceFeedback.className = "game-feedback is-incorrect";
  }
  mathSequenceContinue.hidden = false;
  mathSequenceContinue.focus();
}

function continueAfterMathSequenceChallenge() {
  if (!mathPendingStealChallenge?.completed) return;
  const { victimIndex, thiefIndex, stolenPoints, succeeded } = mathPendingStealChallenge;
  const victim = mathMultiplierPlayers[victimIndex];
  const thief = mathMultiplierPlayers[thiefIndex];
  mathPendingStealChallenge = null;
  mathSequenceChallenge.hidden = true;
  document.querySelector("#math-turn-ui").hidden = false;
  finishMathMultiplierTurn(
    succeeded
      ? `${victim.name} superó el reto y recuperó ${stolenPoints} puntos de ${thief.name}.`
      : `${victim.name} no superó el reto; ${thief.name} conserva los ${stolenPoints} puntos robados.`,
    succeeded,
  );
}

function renderGames() {
  const gamesSection = document.querySelector("#reto");
  updatePageLinks();
  if (pageKind !== "games" || !gamesSection) return;
  const gamePicker = document.querySelector("#game-picker");
  const activeGame = document.querySelector("#active-game");
  const isReady = Boolean(currentGrade && currentSubject);
  gamesSection.hidden = !isReady;
  const selectionRequired = document.querySelector("#page-selection-required");
  if (selectionRequired) selectionRequired.hidden = isReady;

  if (!isReady) {
    gamePicker.hidden = true;
    activeGame.hidden = true;
    return;
  }

  selectActiveProgress();
  document.querySelector("#games-subject").textContent = currentSubject;
  document.querySelector("#games-grade").textContent = `${currentGrade}.º`;
  renderMathTopicChoices(gamePicker);
  renderMathPlayerNameFields();
  gamePicker.hidden = false;
  activeGame.hidden = true;
  document.querySelectorAll(".game-card").forEach((card) => { card.hidden = true; });
}

function bindGameEvents() {
document.querySelector("#game-picker").addEventListener("click", (event) => {
  const choice = event.target.closest("[data-game-mode]");
  if (!choice || !currentGrade || !currentSubject) return;

  const gameMode = choice.dataset.gameMode;
  document.querySelector("#game-picker").hidden = true;
  document.querySelector("#active-game").hidden = false;
  document.querySelectorAll(".game-card").forEach((card) => {
    card.hidden = card.id !== `${gameMode}-card`;
  });
  if (gameMode === "quiz") {
    quizQuestionNumber = 0;
    renderQuizGame();
  }
  if (gameMode === "math-topic") {
    renderMathTopicGame(choice.dataset.mathTopic);
    if (!mathTopicForm.hidden) mathTopicInput.focus();
  }
  if (gameMode === "multiplication") {
    stopMathMultiplierTimer();
    stopMathSequenceTimer();
    document.querySelector("#multiplication-card").hidden = false;
    document.querySelector("#math-multiplier-setup").hidden = false;
    document.querySelector("#math-secret-setup").hidden = true;
    document.querySelector("#math-multiplier-play").hidden = true;
    document.querySelector("#math-turn-ui").hidden = false;
    mathSequenceChallenge.hidden = true;
    mathSetupFeedback.textContent = "";
    mathPlayerCount.focus();
  }
  if (gameMode === "word") {
    usedWordTerms = [];
    renderWordGame();
    wordInput.focus();
  }
  if (gameMode === "mission") renderMissionGame();
});

document.querySelector("#back-to-games").addEventListener("click", () => {
  stopMathMultiplierTimer();
  stopMathSequenceTimer();
  document.querySelector("#active-game").hidden = true;
  document.querySelector("#game-picker").hidden = false;
  document.querySelectorAll(".game-card").forEach((card) => { card.hidden = true; });
});

document.querySelector("#exit-game").addEventListener("click", () => {
  stopMathMultiplierTimer();
  stopMathSequenceTimer();
  window.location.href = coursePageUrl("index.html", "#explorar");
});

mathPlayerCount.addEventListener("change", () => {
  renderMathPlayerNameFields();
  mathSetupFeedback.textContent = "";
});

document.querySelector("#math-multiplier-setup-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const tables = Array.from(document.querySelectorAll("input[name='math-table']:checked"), (input) => Number(input.value));
  const names = Array.from(mathPlayerNameFields.querySelectorAll("input"), (input) => input.value.trim());

  if (!tables.length) {
    mathSetupFeedback.textContent = "Selecciona al menos una tabla del 1 al 9.";
    mathSetupFeedback.className = "game-feedback is-incorrect";
    return;
  }
  if (names.some((name) => !name)) {
    mathSetupFeedback.textContent = "Escribe el nombre de cada jugador.";
    mathSetupFeedback.className = "game-feedback is-incorrect";
    return;
  }
  if (new Set(names.map((name) => name.toLocaleLowerCase("es-CO"))).size !== names.length) {
    mathSetupFeedback.textContent = "Cada jugador debe tener un nombre distinto.";
    mathSetupFeedback.className = "game-feedback is-incorrect";
    return;
  }

  try {
    mathMultiplierPasswordOptions = generateMathPasswordOptions();
  } catch (error) {
    mathSetupFeedback.textContent = "No se pudieron generar las claves ficticias. Prueba en un navegador compatible y vuelve a intentarlo.";
    mathSetupFeedback.className = "game-feedback is-incorrect";
    console.error("Aprende: no se pudieron generar las claves ficticias para la partida.", error);
    return;
  }

  mathMultiplierTables = tables;
  mathMultiplierPlayers = names.map((name) => ({ name, password: "", score: 0 }));
  mathMultiplierTurnCounts = names.map(() => 0);
  mathMultiplierStealUsed = names.map(() => false);
  mathPendingStealChallenge = null;
  mathMultiplierPlayerIndex = 0;
  mathSetupFeedback.className = "game-feedback";
  document.querySelector("#math-multiplier-setup").hidden = true;
  document.querySelector("#math-secret-setup").hidden = false;
  renderMathSecretSetup();
});

document.querySelector("#math-secret-options").addEventListener("click", (event) => {
  const button = event.target.closest("[data-secret-choice]");
  if (!button || !mathMultiplierPlayers[mathMultiplierPlayerIndex]) return;
  const password = mathMultiplierPasswordOptions[Number(button.dataset.secretChoice)];
  if (!password) return;
  mathMultiplierPlayers[mathMultiplierPlayerIndex].password = password;
  mathMultiplierPlayerIndex += 1;
  renderMathSecretSetup();
});

document.querySelector("#math-multiplier-actions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-multiplier-action]");
  if (!button || !mathMultiplierQuestion?.answered) return;
  const action = button.dataset.multiplierAction;
  if (action !== "steal") {
    completeMathMultiplierAction(action);
    return;
  }
  if (mathMultiplierStealUsed[mathMultiplierPlayerIndex]) return;

  const opponents = mathMultiplierPlayers
    .map((player, index) => ({ player, index }))
    .filter(({ player, index }) => index !== mathMultiplierPlayerIndex && player.score > 1);
  if (!opponents.length) return;
  mathMultiplierStealUsed[mathMultiplierPlayerIndex] = true;
  mathStealTarget.replaceChildren();
  opponents.forEach(({ player, index }) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `${player.name} (${player.score} puntos)`;
    mathStealTarget.append(option);
  });
  renderMathPasswordButtons(mathPasswordGuesses, "passwordGuess");
  mathMultiplierActions.hidden = true;
  mathStealPanel.hidden = false;
});

mathPasswordGuesses.addEventListener("click", (event) => {
  const button = event.target.closest("[data-password-guess]");
  if (!button || mathStealPanel.hidden) return;
  mathPasswordGuesses.querySelectorAll("[data-password-guess]").forEach((guess) => guess.classList.remove("is-selected"));
  button.classList.add("is-selected");
  completeMathMultiplierAction("steal");
});

mathMultiplierAnswerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!mathMultiplierQuestion || mathMultiplierQuestion.answered) return;
  if (!mathMultiplierAnswer.value.trim()) {
    mathMultiplierFeedback.textContent = "Escribe una respuesta para comprobarla.";
    mathMultiplierFeedback.className = "game-feedback is-incorrect";
    mathMultiplierAnswer.focus();
    return;
  }

  const elapsedMilliseconds = Date.now() - mathMultiplierStartedAt;
  const elapsedSeconds = (elapsedMilliseconds / 1000).toFixed(1).replace(".", ",");
  const submittedAnswer = parseAnswer(mathMultiplierAnswer.value);
  const isCorrect = Number.isFinite(submittedAnswer) && submittedAnswer === mathMultiplierQuestion.answer;
  mathMultiplierQuestion.answered = true;
  mathMultiplierTurnCounts[mathMultiplierPlayerIndex] += 1;
  mathMultiplierAnswer.disabled = true;
  mathMultiplierAnswerForm.querySelector("button").disabled = true;
  stopMathMultiplierTimer();
  document.querySelector("#math-timer").textContent = `Tiempo: ${elapsedSeconds} s`;

  if (!isCorrect) {
    finishMathMultiplierTurn(`La respuesta correcta era ${mathMultiplierQuestion.answer}. No se suman puntos en este turno.`, false);
    return;
  }

  mathMultiplierQuestion.basePoints = elapsedMilliseconds <= 5000
    ? 15
    : elapsedMilliseconds <= 10000
      ? 10
      : 5;
  const stealAction = mathMultiplierActions.querySelector("[data-multiplier-action='steal']");
  const stealAvailable = !mathMultiplierStealUsed[mathMultiplierPlayerIndex]
    && mathMultiplierPlayers.some((player, index) => (
      index !== mathMultiplierPlayerIndex && player.score > 1
    ));
  stealAction.hidden = !stealAvailable;
  const actionHint = stealAvailable
    ? "Puedes conservarlos, duplicarlos o intentar robar (si robas, renuncias a estos puntos)."
    : mathMultiplierStealUsed[mathMultiplierPlayerIndex]
      ? "Puedes conservarlos o duplicarlos; ya usaste tu intento de robo."
      : "Puedes conservarlos o duplicarlos; aún no hay otro jugador con puntos suficientes para retar.";
  mathMultiplierFeedback.textContent = `¡Correcto en ${elapsedSeconds} s! Tienes ${mathMultiplierQuestion.basePoints} puntos disponibles. ${actionHint}`;
  mathMultiplierFeedback.className = "game-feedback is-correct";
  mathMultiplierActions.hidden = false;
});

mathSequenceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!mathPendingStealChallenge || mathPendingStealChallenge.completed) return;
  if (!mathSequenceAnswer.value.trim()) {
    mathSequenceFeedback.textContent = "Escribe la secuencia para comprobarla.";
    mathSequenceFeedback.className = "game-feedback is-incorrect";
    mathSequenceAnswer.focus();
    return;
  }
  if (Date.now() - mathChallengeStartedAt >= 10000) {
    finishMathSequenceChallenge(false);
    return;
  }
  if (mathSequenceAnswer.value.replace(/\D/g, "") === mathPendingStealChallenge.expectedSequence) {
    finishMathSequenceChallenge(true);
  } else {
    mathSequenceFeedback.textContent = "Esa secuencia no coincide con la regla. ¡Inténtalo de nuevo antes de que acabe el tiempo!";
    mathSequenceFeedback.className = "game-feedback is-incorrect";
    mathSequenceAnswer.focus();
  }
});

mathSequenceContinue.addEventListener("click", continueAfterMathSequenceChallenge);

mathMultiplierNext.addEventListener("click", () => {
  mathMultiplierPlayerIndex = (mathMultiplierPlayerIndex + 1) % mathMultiplierPlayers.length;
  renderMathMultiplierQuestion();
});

quizContent.addEventListener("submit", (event) => {
  if (event.target.id !== "quiz-answer-form") return;
  event.preventDefault();
  if (!currentQuiz || currentQuiz.answered) return;
  const answerInput = event.target.querySelector("#quiz-answer-input");
  if (!answerInput.value.trim()) {
    quizFeedback.textContent = "Escribe una respuesta para comprobarla.";
    quizFeedback.className = "game-feedback is-incorrect";
    answerInput.focus();
    return;
  }
  const submittedAnswer = parseAnswer(answerInput.value);
  const isCorrect = Number.isFinite(submittedAnswer) && Math.abs(submittedAnswer - currentQuiz.answer) < 0.000001;
  finishQuiz(isCorrect);
});

quizContent.addEventListener("click", (event) => {
  const button = event.target.closest(".game-option");
  if (!button || !currentQuiz || currentQuiz.answered || currentQuiz.type !== "choice") return;
  const selectedOption = currentQuiz.options[Number(button.dataset.option)];
  finishQuiz(selectedOption.correct);
  if (!selectedOption.correct) button.classList.add("is-selected-wrong");
});

quizNext.addEventListener("click", () => {
  renderQuizGame();
  const nextControl = quizContent.querySelector("input, button");
  if (nextControl) nextControl.focus();
});

wordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (currentWord.solved) return;
  if (!wordInput.value.trim()) {
    wordFeedback.textContent = "Escribe una palabra para probar.";
    wordFeedback.className = "game-feedback is-incorrect";
    wordInput.focus();
    return;
  }

  if (normalizeWord(wordInput.value) === normalizeWord(currentWord.answer)) {
    currentWord.solved = true;
    awardGamePoints(true);
    wordFeedback.textContent = `¡Lo adivinaste! +10 puntos. ${currentWord.clue}`;
    wordFeedback.className = "game-feedback is-correct";
    wordInput.disabled = true;
    wordForm.querySelector("button").disabled = true;
    wordNext.hidden = false;
    return;
  }

  currentWord.attempts += 1;
  if (currentWord.attempts >= 3) {
    currentWord.solved = true;
    awardGamePoints(false);
    wordFeedback.textContent = `La palabra era «${currentWord.answer}». ${currentWord.clue}`;
    wordInput.disabled = true;
    wordForm.querySelector("button").disabled = true;
    wordNext.hidden = false;
  } else if (currentWord.attempts === 2) {
    wordFeedback.textContent = `No es esa. Pista extra: empieza por «${currentWord.answer[0]}». Te queda 1 intento.`;
    wordFeedback.className = "game-feedback is-incorrect";
  } else {
    wordFeedback.textContent = "Todavía no. Revisa la pista; te quedan 2 intentos.";
    wordFeedback.className = "game-feedback is-incorrect";
  }
});

wordNext.addEventListener("click", () => {
  renderWordGame();
  wordInput.focus();
});

missionOptions.addEventListener("click", (event) => {
  const button = event.target.closest(".game-option");
  if (!button || !currentMission || currentMission.answered) return;
  currentMission.answered = true;
  const selectedOption = currentMission.options[Number(button.dataset.missionOption)];
  awardGamePoints(selectedOption.correct);
  missionOptions.querySelectorAll(".game-option").forEach((optionButton) => {
    const option = currentMission.options[Number(optionButton.dataset.missionOption)];
    optionButton.disabled = true;
    if (option.correct) optionButton.classList.add("is-answer");
  });
  if (!selectedOption.correct) button.classList.add("is-selected-wrong");
  missionFeedback.textContent = selectedOption.correct
    ? `¡Misión cumplida! +10 puntos. ${currentMission.explanation}`
    : `La opción segura quedó marcada. ${currentMission.explanation}`;
  missionFeedback.classList.add(selectedOption.correct ? "is-correct" : "is-incorrect");
  missionNext.hidden = false;
});

missionNext.addEventListener("click", renderMissionGame);

mathTopicForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!currentMathTopic || currentMathTopic.answered) return;
  if (!mathTopicInput.value.trim()) {
    mathTopicFeedback.textContent = "Escribe una respuesta para comprobarla.";
    mathTopicFeedback.className = "game-feedback is-incorrect";
    mathTopicInput.focus();
    return;
  }
  const submittedAnswer = parseAnswer(mathTopicInput.value);
  const isCorrect = Number.isFinite(submittedAnswer) && Math.abs(submittedAnswer - currentMathTopic.answer) < 0.000001;
  finishMathTopic(isCorrect);
});

mathTopicOptions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-math-topic-option]");
  if (!button || !currentMathTopic || currentMathTopic.answered) return;
  const option = currentMathTopic.options[Number(button.dataset.mathTopicOption)];
  finishMathTopic(option.correct);
  if (!option.correct) button.classList.add("is-selected-wrong");
});

mathTopicNext.addEventListener("click", () => {
  renderMathTopicGame(currentMathTopicId);
  if (!mathTopicForm.hidden) mathTopicInput.focus();
});
}

if (pageKind === "home") {
  renderGradeOptions();
  renderSubjects();
  renderLessons();
  renderVideos();
}
if (pageKind === "content") {
  renderContent();
  if (contentUnitList) bindContentEvents();
}
if (pageKind === "games") {
  setupGameSounds();
  renderGames();
  bindGameEvents();
}
updatePageLinks();
