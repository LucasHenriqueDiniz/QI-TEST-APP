export const es = {
  translation: {
    common: {
      cancel: "Cancelar",
      close: "Cerrar",
      home: "Inicio",
      tapToClose: "Toca para cerrar",
    },
    categories: {
      similarities: "Semejanzas",
      vocabulary: "Vocabulario",
      matrix: "Lógica numérica",
      comprehension: "Comprensión",
      patterns: "Razonamiento visual",
    },
    classifications: {
      veryHigh: "Muy superior",
      high: "Superior",
      aboveAverage: "Por encima de la media",
      average: "Media",
      belowAverage: "Media baja",
      borderline: "Por debajo de la media",
      veryLow: "Muy por debajo de la media",
    },
    home: {
      title: "Astuto",
      subtitle: "{{count}} preguntas de lógica, patrones visuales y vocabulario.",
      start: "Empezar test",
      resume: {
        button: "Continuar test",
      },
      tagline: "Descubre tu CI",
      newTest: "Hacer un test nuevo",
      newQuestions: "Preguntas nuevas en cada ronda.",
      hello: "¡Hola, soy Astuto! ¿Aceptas el reto?",
      challenge: "Preguntas nuevas en cada ronda. ¿Superamos tus {{best}}?",
      howItWorks: "Cómo funciona",
      trust: {
        complete: "Resultado completo, sin bloqueos",
        noSignup: "Sin registro",
        untimed: "Sin cronómetro",
      },
      record: {
        overline: "Tu récord",
        summary: "Último: {{last}} · Tests hechos: {{count}}",
      },
      progress: {
        label: "Test en curso: sigue donde lo dejaste",
        cheer: "¡Qué bueno que volviste! ¿Terminamos?",
        a11y: "{{done}} de {{total}} preguntas respondidas",
        restart: "Empezar de nuevo",
        confirm: {
          title: "¿Empezar el test de nuevo?",
          message: "Se descartarán las respuestas del test en curso.",
          confirm: "Empezar de nuevo",
          cancel: "Seguir con el test",
        },
      },
      modes: {
        rapido: {
          label: "Rápido",
          description: "{{count}} preguntas. Una primera idea de tu CI.",
          a11y: "Rápido, {{count}} preguntas",
        },
        normal: {
          label: "Normal",
          description: "{{count}} preguntas. Más preciso, con test de velocidad opcional.",
          a11y: "Normal, {{count}} preguntas",
        },
        detalhado: {
          label: "Detallado",
          description: "{{count}} preguntas. El más preciso, con notas de Razonamiento y Verbal.",
          a11y: "Detallado, {{count}} preguntas",
        },
      },
    },
    test: {
      counter: "{{current}}/{{total}}",
      counterA11y: "Pregunta {{current}} de {{total}}",
      progressA11y: "Progreso del test",
      remaining: "faltan {{count}}",
      remainingOne: "falta 1",
      lastQuestion: "última",
      confirm: "Confirmar",
      finish: "Ver mi resultado",
      error: "No pudimos cargar esta pregunta.",
      pause: {
        open: "Pausar el test",
        title: "¿Pausar el test?",
        message: "Tu progreso queda guardado.",
        resume: "Seguir con el test",
        leave: "Salir y continuar después",
      },
      milestones: {
        start: "¡Buen comienzo!",
        blockOne: "1 de {{total}} bloques completado",
        block: "{{done}} de {{total}} bloques completados",
        blockLast: "{{done}} de {{total}} — falta poco",
      },
    },
    speed: {
      overline: "Opcional · 90 segundos",
      offer: {
        title: "Test de velocidad",
        body: "Indica, lo más rápido que puedas, si las dos secuencias de símbolos son iguales o diferentes. Cuenta aparte y no cambia tu CI.",
        start: "Hacer el test de velocidad",
      },
      ready: {
        title: "Ahora en serio",
        body: "Son 90 segundos. Responde rápido, pero sin adivinar: cada error descuenta un acierto.",
        start: "Empezar",
      },
      skip: "Omitir",
      restarted: "La app salió de la pantalla durante la cuenta, así que el bloque empezó de nuevo.",
      practice: "Práctica {{current}} de {{total}}",
      timeLeft: "{{seconds}} s",
      question: "¿Las secuencias son iguales?",
      same: "Iguales",
      different: "Diferentes",
      right: "¡Bien!",
      wrong: "No era esa",
    },
    share: {
      overline: "Mi CI estimado",
      betterThan: "Mejor que el {{percentile}}% de las personas",
      strength: "Punto fuerte: {{area}}",
      cta: "Busca Astuto en Google Play",
    },
    finishing: {
      title: "¡Test completado!",
      adNotice: "Un anuncio rápido y enseguida te mostramos tu resultado.",
    },
    results: {
      title: "Tu resultado",
      overline: "Tu CI estimado",
      betterThan: "Lo hiciste mejor que el {{percentile}}% de las personas",
      strongest: "Tu punto fuerte: {{area}} ({{correct}}\u00a0de\u00a0{{total}})",
      strip: {
        correct: "{{correct}}/{{total}} aciertos",
        minutes: "{{count}} min",
        seconds: "{{count}} s",
        areas: "{{count}} áreas",
      },
      whereYouAre: "Dónde estás",
      you: "Tú · {{score}}",
      populationMean: "Media de la población: 100",
      share: "Compartir resultado",
      retake: "Repetir con preguntas nuevas",
      profile: "Tu perfil",
      strength: "Punto fuerte",
      skipReveal: "Saltar la animación",
      shareScore: "Saqué {{score}} en Astuto, el test de CI.",
      shareScoreBand: "Saqué {{score}} (rango {{lower}}–{{upper}}) en Astuto, el test de CI.",
      sharePercentile: "Mejor que el {{percentile}}% de las personas.",
      shareDare: "¿Me superas?",
      band: "Rango probable: {{lower}}–{{upper}}",
      indices: {
        title: "Índices",
        reasoning: "Razonamiento",
        verbal: "Verbal",
        value: "rango {{lower}}–{{upper}}",
      },
      speed: {
        title: "Velocidad (experimental)",
        counts: "{{correct}} aciertos y {{wrong}} errores en {{seconds}} s",
        note: "Queda fuera de tu CI: todavía no hay una referencia de población para ella.",
      },
      missing: "No encontramos este resultado.",
    },
    review: {
      title: "Tus respuestas",
      open: "Revisar respuestas",
      summary: "{{correct}} de {{total}} correctas. Toca una pregunta para ver la respuesta.",
      question: "Pregunta {{number}}",
      right: "Acertaste",
      see: "Ver respuesta",
      yours: "Tu respuesta",
      correct: "Respuesta correcta",
      yoursCorrect: "Tu respuesta, correcta",
      unknown: "La opción que marcaste no se guardó: respondiste esta pregunta antes de actualizar la app.",
      previous: "Anterior",
      next: "Siguiente",
      explain: "Ver explicación",
      explanation: "Por qué esta es la correcta",
      explainAd: "Un anuncio corto desbloquea la explicación de todas las preguntas de este test.",
      missing: "Las respuestas de este test no se guardaron.",
    },
    history: {
      title: "Historial",
      average: "Media",
      count: "Tests",
      allTests: "Todos los tests",
      itemDetail: "{{correct}}/{{total}} aciertos · mejor que el {{percentile}}%",
      empty: {
        title: "Todavía no hay tests",
        message: "Haz tu primer test para empezar a seguir tu evolución.",
      },
      mean: "media",
      oneTest: "Haz otro test para ver tu evolución.",
      averageTime: "Tiempo medio",
      rowA11y: "CI {{score}}, {{date}}, {{detail}}",
    },
    settings: {
      title: "Ajustes",
      section: {
        test: "Test",
        appearance: "Apariencia",
        language: "Idioma",
        about: "Acerca de",
      },
      age: {
        label: "Edad",
        value: "{{age}} años",
        unset: "Sin indicar",
        hint: "Se usa para un ajuste leve del cálculo. Queda solo en tu dispositivo.",
      },
      theme: {
        system: "Sistema",
        light: "Claro",
        dark: "Oscuro",
      },
      haptics: {
        label: "Vibración",
        hint: "Un toque leve al elegir y confirmar respuestas.",
      },
      rate: "Valorar en Play Store",
      privacyOptions: "Opciones de privacidad de anuncios",
      clear: {
        button: "Borrar historial",
        title: "¿Borrar el historial?",
        message: "Se eliminarán todos los resultados guardados. Esto no se puede deshacer.",
        confirm: "Borrar",
        done: "Historial borrado.",
      },
      version: "Versión {{version}}",
    },
    about: {
      title: "Sobre el test",
      intro: "Astuto es un test de razonamiento inspirado en pruebas clásicas de inteligencia, con preguntas de patrones visuales, lógica numérica, vocabulario y comprensión.",
      bullets: [
        "Las preguntas se sortean en cada test, así que ninguna ronda es igual.",
        "Tu puntuación se compara con una curva normal de media 100 y desviación 15.",
        "Tus respuestas y resultados quedan en tu dispositivo. Los anuncios son de Google AdMob, que recopila sus propios datos.",
      ],
      disclaimerTitle: "Esto es entretenimiento",
      disclaimerFull: "Esta app no es un instrumento psicométrico validado y no sustituye una evaluación profesional. Para un informe real, consulta a un psicólogo.",
      disclaimerShort: "Solo entretenimiento — no es una evaluación psicológica.",
      privacy: "Política de privacidad",
      terms: "Términos del servicio",
      measures: "Qué mide el test",
      areas: {
        patterns: "Encontrar la regla de una matriz de figuras.",
        matrix: "Descubrir el siguiente número de una secuencia.",
        similarities: "Decir qué tienen en común dos cosas.",
        vocabulary: "Saber qué significa una palabra.",
        comprehension: "Explicar por qué hacemos ciertas cosas.",
      },
    },
    questions: {
      patterns: {
        prompt: "Completa la secuencia",
        zoom: "Ampliar",
        option: "Opción {{number}}",
      },
      items: {
        similarities: {
          q1: {
            question: "¿En qué se parecen un perro y un león?",
            options: ["Ambos son animales", "Ambos rugen", "Ambos son domésticos", "Ambos viven en la sabana"],
            explanation: "Los dos son animales. Rugir y vivir en la sabana valen solo para el león, y ser doméstico, solo para el perro.",
          },
          q2: {
            question: "¿Qué tienen en común el agua y el hielo?",
            options: ["Son de la misma sustancia", "Mantienen una forma propia y fija", "Fluyen cuando se derraman", "Son compuestos de carbono"],
            explanation: "El hielo es agua congelada: los dos son la misma sustancia en estados distintos. Solo el hielo tiene forma fija, solo el agua fluye, y ninguno de los dos tiene carbono.",
          },
          q3: {
            question: "¿Qué tienen en común un libro y un periódico?",
            options: ["Ambos contienen información", "Ambos salen todos los días", "Ambos tienen tapa dura", "Ambos se escriben a mano"],
            explanation: "Los dos existen para dar información a quien los lee. Solo el periódico sale todos los días, y el periódico no tiene tapa dura.",
          },
          q4: {
            question: "¿Qué tienen en común una bicicleta y un coche?",
            options: ["Son medios de transporte", "Necesitan combustible", "Tienen cuatro ruedas", "Se impulsan con pedales"],
            explanation: "Los dos llevan personas de un lugar a otro: son medios de transporte. La bicicleta no usa combustible ni tiene cuatro ruedas, y el coche no se mueve con pedales.",
          },
          q5: {
            question: "¿Qué tienen en común el sol y una lámpara?",
            options: ["Ambos son fuentes de luz", "Ambos son estrellas del cielo", "Ambos se pueden apagar", "Ambos usan electricidad"],
            explanation: "Los dos iluminan: son fuentes de luz. Solo el sol es una estrella, y solo la lámpara usa electricidad y se puede apagar.",
          },
          q6: {
            question: "¿Qué tienen en común la memoria humana y un ordenador?",
            options: ["Ambos almacenan información", "Ambos están hechos de silicio", "Ambos se cansan tras mucho uso", "Ambos se venden en tiendas"],
            explanation: "Los dos guardan información para usarla después. Solo el ordenador está hecho de silicio y se vende en tiendas.",
          },
          q7: {
            question: "¿Qué tienen en común la ansiedad y el miedo?",
            options: ["Ambos son estados emocionales", "Ambos son enfermedades", "Ambos son elecciones conscientes", "Ambos son exclusivos de los humanos"],
            explanation: "Los dos son estados emocionales. El miedo no es una enfermedad ni una elección consciente, y los animales también sienten miedo, así que las otras opciones no valen para los dos.",
          },
          q8: {
            question: "¿Qué tienen en común la música y la pintura?",
            options: ["Son formas de expresión artística", "Necesitan lienzo y pincel para existir", "Se perciben por los oídos", "Dependen de instrumentos de viento"],
            explanation: "Las dos son formas de arte, maneras de expresar ideas y sentimientos. El lienzo y el pincel son cosas de la pintura, solo la música se percibe por el oído, y no toda la música usa instrumentos de viento.",
          },
          q9: {
            question: "¿Qué tienen en común la sabiduría y la experiencia?",
            options: ["Ambas se adquieren con el tiempo", "Ambas vienen desde el nacimiento", "Ambas se aprenden solo en los libros", "Ambas se agotan al usarse"],
            explanation: "Las dos llegan con el tiempo, a medida que vivimos y aprendemos. Nadie nace con ellas, no vienen solo de los libros y no se gastan con el uso.",
          },
          q10: {
            question: "¿Qué tienen en común la libertad y la responsabilidad?",
            options: ["Son interdependientes", "Una excluye a la otra", "Significan exactamente lo mismo", "Solo se aplican a adultos"],
            explanation: "Una depende de la otra: quien es libre de elegir responde por lo que elige. Por eso una no excluye a la otra, y no significan lo mismo.",
          },
          q11: {
            question: "¿Qué tienen en común la democracia y la justicia?",
            options: ["Ambas buscan el bien común", "Ambas tienen dueño", "Ambas surgieron en el siglo XX", "Ambas dependen de un solo gobernante"],
            explanation: "Las dos buscan el bien de todos, y no el de una sola persona. No tienen dueño, no dependen de un solo gobernante y son ideas mucho más antiguas que el siglo XX.",
          },
          q12: {
            question: "¿Qué tienen en común la intuición y el razonamiento?",
            options: ["Son formas de conocimiento", "Son órganos del cuerpo humano", "Siguen pasos lógicos explícitos", "Solo funcionan al dormir"],
            explanation: "Los dos son maneras de conocer y de llegar a conclusiones. Solo el razonamiento sigue pasos lógicos explícitos, y ninguno de los dos es un órgano del cuerpo.",
          },
          q13: {
            question: "¿Qué tienen en común el elogio y el castigo?",
            options: ["Son formas de influir en el comportamiento", "Causan dolor a quien los recibe", "Solo pueden darlos los padres o los profesores", "Hacen que la persona tenga más confianza"],
            explanation: "Los dos sirven para cambiar el comportamiento de alguien: el elogio lo estimula y el castigo lo desalienta. El elogio no causa dolor, y el castigo no le da más confianza a nadie.",
          },
          q14: {
            question: "¿Qué tienen en común un eco y un espejo?",
            options: ["Ambos devuelven lo que les llega", "Ambos están hechos de vidrio pulido", "Ambos solo existen cerca de las montañas", "Ambos producen luz y sonido por sí mismos"],
            explanation: "Los dos devuelven lo que les llega: el eco devuelve el sonido, y el espejo, la luz. El eco no es de vidrio, y ninguno de los dos produce luz o sonido por sí mismo.",
          },
          q15: {
            question: "¿Qué tienen en común un virus y un rumor?",
            options: ["Ambos pueden pasar de persona a persona", "Ambos pueden ser vistos a simple vista por cualquiera", "Ambos se curan con antibióticos", "Ambos circulan solo por internet"],
            explanation: "Los dos pueden pasar de persona a persona. Un virus no se ve a simple vista, los antibióticos no curan ni virus ni rumores, y los rumores también circulan fuera de internet.",
          },
          q16: {
            question: "¿Qué tienen en común un puente y un intérprete?",
            options: ["Ambos unen dos lados que estarían separados", "Ambos están construidos con hormigón, hierro y acero", "Ambos hablan más de un idioma", "Ambos cobran peaje a quien pasa por ellos"],
            explanation: "Los dos unen dos lados que estarían separados: el puente une dos orillas, y el intérprete, a personas que hablan idiomas distintos. Solo el intérprete habla idiomas, y solo el puente es de hormigón y acero.",
          },
          q17: {
            question: "¿Qué tienen en común un mapa y una brújula?",
            options: ["Ambos ayudan a encontrar el camino", "Ambos muestran los nombres de las calles", "Ambos tienen una aguja que apunta al norte", "Ambos necesitan pilas para funcionar"],
            explanation: "Los dos ayudan a orientarse y encontrar el camino. Solo el mapa muestra nombres de calles, y solo la brújula tiene una aguja que apunta al norte.",
          },
          q18: {
            question: "¿Qué tienen en común la luna y el sol?",
            options: ["Ambos son cuerpos celestes", "Ambos son planetas", "Ambos emiten luz propia", "Ambos giran alrededor de la Tierra"],
            explanation: "Los dos son cuerpos celestes, objetos del espacio. Ninguno es un planeta, solo el sol tiene luz propia, y solo la luna gira alrededor de la Tierra.",
          },
          q19: {
            question: "¿Qué tienen en común una guitarra y un piano?",
            options: ["Ambos son instrumentos musicales", "Ambos se tocan soplando", "Ambos tienen teclas blancas y negras", "Ambos se tocan con arco"],
            explanation: "Los dos son instrumentos musicales. Ninguno se toca soplando ni con arco, y solo el piano tiene teclas blancas y negras.",
          },
          q20: {
            question: "¿Qué tienen en común una escuela y una biblioteca?",
            options: ["Ambas son lugares de aprendizaje", "Ambas venden libros al público", "Ambas tienen profesores dando clase", "Ambas cobran entrada para ingresar"],
            explanation: "Las dos son lugares de aprendizaje. La biblioteca presta libros en vez de venderlos y no da clases, y la escuela no vende libros al público.",
          },
          q21: {
            question: "¿Qué tienen en común una manzana y una naranja?",
            options: ["Ambas tienen el mismo color", "Ambas son frutas", "Ambas crecen bajo tierra", "Ambas son amargas"],
            explanation: "Las dos son frutas. Suelen tener colores distintos, crecen en árboles y, por lo general, no son amargas.",
          },
          q22: {
            question: "¿Qué tienen en común un martillo y un serrucho?",
            options: ["Ambos cortan madera", "Ambos tienen una hoja de corte", "Ambos son herramientas", "Ambos están hechos de plástico"],
            explanation: "Los dos son herramientas. Solo el serrucho corta madera y tiene hoja de corte, y los dos suelen ser de metal y madera, no de plástico.",
          },
          q23: {
            question: "¿Qué tienen en común una camisa y un pantalón?",
            options: ["Son prendas de vestir", "Tienen bolsillos", "Cubren las piernas", "Son de cuero"],
            explanation: "Los dos son prendas de vestir. Solo el pantalón cubre las piernas, y no toda camisa o pantalón tiene bolsillos.",
          },
          q24: {
            question: "¿Qué tienen en común la leche y el jugo?",
            options: ["Ambos contienen cafeína", "Ambos vienen de frutas", "Ambos son dulces", "Ambos son bebidas"],
            explanation: "Los dos son bebidas. La leche no viene de frutas, ninguno de los dos tiene cafeína, y no todo jugo es dulce, como el de limón.",
          },
          q25: {
            question: "¿Qué tienen en común una cuchara y un tenedor?",
            options: ["Ambos sirven para cortar", "Ambos son cubiertos", "Ambos son afilados", "Ambos son de madera"],
            explanation: "Los dos son cubiertos, que se usan para comer. Ninguno de los dos es afilado ni sirve para cortar: esa es la función del cuchillo.",
          },
          q26: {
            question: "¿Qué tienen en común el lunes y el viernes?",
            options: ["Ambos son días del fin de semana", "Ambos vienen justo después del domingo", "Ambos son feriados", "Ambos son días hábiles"],
            explanation: "Los dos son días hábiles, de trabajo y de clases. Ninguno es fin de semana, y solo el lunes viene justo después del domingo.",
          },
          q27: {
            question: "¿Qué tienen en común el ojo y el oído?",
            options: ["Ambos captan los sonidos del entorno", "Ambos son huesos del cráneo", "Ambos son órganos de los sentidos", "Ambos producen lágrimas"],
            explanation: "Los dos son órganos de los sentidos: el ojo capta la luz, y el oído, los sonidos. Solo el oído capta sonidos, solo los ojos tienen lágrimas, y ninguno de los dos es un hueso.",
          },
          q28: {
            question: "¿Qué tienen en común un reloj y un calendario?",
            options: ["Ambos muestran los doce meses del año", "Ambos sirven para medir el paso del tiempo", "Ambos tienen manecillas que giran sobre la esfera", "Ambos muestran la temperatura del ambiente"],
            explanation: "Los dos sirven para medir el paso del tiempo: el reloj marca las horas, y el calendario, los días y los meses. Solo el calendario muestra los meses, y el calendario no tiene manecillas.",
          },
          q29: {
            question: "¿Qué tienen en común una semilla y un huevo?",
            options: ["Ambos tienen yema y clara por dentro", "Ambos necesitan enterrarse en la tierra para brotar", "Ambos vienen de plantas con flores", "Ambos dan origen a un nuevo ser vivo"],
            explanation: "De los dos nace un nuevo ser vivo: de la semilla, una planta, y del huevo, un animal. Solo el huevo tiene yema y clara, y solo la semilla brota de la tierra.",
          },
          q30: {
            question: "¿Qué tienen en común un termómetro y una regla?",
            options: ["Ambos son instrumentos de medición", "Ambos sirven para trazar líneas rectas", "Ambos miden el peso de un objeto", "Ambos miden la fiebre"],
            explanation: "Los dos son instrumentos de medición: el termómetro mide la temperatura, y la regla, la longitud. Ninguno de los dos mide el peso, y solo la regla sirve para trazar líneas rectas.",
          },
        },
        vocabulary: {
          q1: {
            question: '¿Qué significa "resiliente"?',
            options: ["Que se resiste a cualquier cambio", "Que se recupera de la adversidad", "Que habla poco y observa mucho", "Que evita el conflicto a toda costa"],
            explanation: "Resiliente es quien se recupera de las dificultades y vuelve a estar bien después de ellas. No es resistirse a todo cambio: la persona resiliente se adapta.",
          },
          q2: {
            question: '¿Qué significa "pragmático"?',
            options: ["Que sigue las reglas al pie de la letra", "Que piensa mucho antes de actuar", "Que actúa de modo práctico y objetivo", "Que cambia de humor con facilidad"],
            explanation: "Pragmático es quien actúa de modo práctico, pensando en el resultado. Seguir las reglas al pie de la letra o pensar mucho antes de actuar son otras cosas.",
          },
          q3: {
            question: '¿Qué significa "empático"?',
            options: ["Que está de acuerdo con todo lo que oye", "Que organiza bien su propio tiempo", "Que entiende lo que sienten los demás", "Que conversa con cualquiera con facilidad"],
            explanation: "Empático es quien entiende lo que sienten los demás, como si estuviera en su lugar. Estar de acuerdo con todo o conversar con facilidad no es lo mismo.",
          },
          q4: {
            question: '¿Qué significa "perspicaz"?',
            options: ["Que habla de forma clara y directa", "Que memoriza todo con facilidad", "Que se preocupa demasiado por el futuro", "Que nota las cosas rápidamente"],
            explanation: "Perspicaz es quien nota las cosas rápido, incluso lo que no es evidente. No tiene que ver con hablar claro ni con memorizar.",
          },
          q5: {
            question: '¿Qué significa "altruista"?',
            options: ["Que solo piensa en su propio interés", "Que le gusta estar siempre acompañado", "Que se preocupa por el bien de los demás", "Que planea todo con anticipación"],
            explanation: "Altruista es quien se preocupa por el bien de los demás. Pensar solo en el propio interés es lo contrario: ser egoísta.",
          },
          q6: {
            question: '¿Qué significa "paradójico"?',
            options: ["Que sirve de ejemplo a seguir", "Que parece contradecirse a sí mismo", "Que ocurre de manera repentina", "Que fue copiado de otra obra"],
            explanation: "Paradójico es lo que parece contradecirse a sí mismo, como decir que menos es más. No tiene que ver con servir de ejemplo, ocurrir de repente ni ser una copia.",
          },
          q7: {
            question: '¿Qué significa "efímero"?',
            options: ["Que nunca llega a su fin", "Que dura poco tiempo", "Que vuelve de vez en cuando", "Que cuesta mucho dinero"],
            explanation: "Efímero es lo que dura poco tiempo, como una burbuja de jabón. Lo que nunca termina es eterno, lo contrario.",
          },
          q8: {
            question: '¿Qué significa "dicotomía"?',
            options: ["Conversación entre dos personas", "División en dos partes", "Repetición de palabras", "Mezcla de conceptos"],
            explanation: "Dicotomía es la división en dos partes, en general opuestas, como cuerpo y mente. La palabra viene del griego: dico-, en dos, y -tomía, corte.",
          },
          q9: {
            question: '¿Qué significa "ubicuo"?',
            options: ["Que cambia de lugar con frecuencia", "Que no tiene forma definida", "Que está presente en todas partes", "Que existe desde hace mucho tiempo"],
            explanation: "Ubicuo es lo que está presente en todas partes. Cambiar de lugar con frecuencia no es lo mismo que estar en todos los lugares.",
          },
          q10: {
            question: '¿Qué significa "paradigma"?',
            options: ["Afirmación contradictoria", "Modelo que se debe seguir", "Discurso de apertura", "Enfermedad contagiosa"],
            explanation: "Paradigma es un modelo, un patrón que se debe seguir. La afirmación contradictoria es una paradoja, palabra parecida pero de otro sentido.",
          },
          q11: {
            question: '¿Qué significa "axioma"?',
            options: ["Afirmación que aún necesita prueba", "Verdad evidente por sí misma", "Punto más alto de una montaña", "Figura retórica exagerada"],
            explanation: "Axioma es una verdad tan evidente que se acepta sin prueba y sirve de punto de partida. La afirmación que aún necesita prueba es una hipótesis.",
          },
          q12: {
            question: '¿Qué significa "idiosincrasia"?',
            options: ["Palabra que solo existe en un idioma", "Conjunto de reglas de un juego", "Rasgo peculiar de un individuo", "Creencia compartida por un pueblo"],
            explanation: "Idiosincrasia es la manera de ser propia y peculiar de alguien, sus rasgos o su forma de reaccionar. Una creencia, aunque la comparta todo un pueblo, no es un rasgo de carácter, y las reglas de un juego no tienen nada que ver.",
          },
          q13: {
            question: "¿Qué significa 'tenaz'?",
            options: ["Que se irrita con facilidad", "Que insiste hasta conseguirlo", "Que hace amigos con facilidad", "Que cambia de opinión a cada rato"],
            explanation: "Tenaz es quien no se rinde e insiste hasta conseguirlo. Cambiar de opinión a cada rato es justamente lo contrario.",
          },
          q14: {
            question: "¿Qué significa 'meticuloso'?",
            options: ["Que hace todo de cualquier manera", "Que cuida hasta el último detalle", "Que termina todo con rapidez", "Que le gusta dar órdenes"],
            explanation: "Meticuloso es quien cuida cada detalle. Hacer todo de cualquier manera es lo contrario.",
          },
          q15: {
            question: "¿Qué significa 'vehemente'?",
            options: ["Que se enoja por cualquier motivo", "Que se expresa con fuerza e intensidad", "Que habla siempre de forma tranquila y pausada", "Que tiene prisa en todo lo que hace"],
            explanation: "Vehemente es quien se expresa con fuerza e intensidad, como en una protesta vehemente. No quiere decir enojado: se puede defender algo con vehemencia y sin rabia.",
          },
          q16: {
            question: "¿Qué significa 'prolífico'?",
            options: ["Que produce en gran cantidad", "Que habla durante mucho tiempo", "Que vive lejos de la ciudad", "Que gana dinero con facilidad"],
            explanation: "Prolífico es quien produce mucho, como un autor que escribe muchos libros. No tiene que ver con hablar mucho ni con ganar dinero.",
          },
          q17: {
            question: "¿Qué significa 'antagónico'?",
            options: ["Que está en oposición a algo", "Que es el personaje principal", "Que viene de tiempos antiguos", "Que fue hecho a mano"],
            explanation: "Antagónico es lo que está en oposición a algo, como intereses antagónicos. El personaje principal es el protagonista; el antagonista es quien se le opone.",
          },
          q18: {
            question: '¿Qué significa "resignado"?',
            options: ["Que acepta la situación sin luchar", "Que se mantiene calmado ante todo", "Que fue nombrado para un cargo", "Que escribe con la mano izquierda"],
            explanation: "Resignado es quien acepta una mala situación sin luchar contra ella. Mantener la calma ante todo es ser sereno, y ser nombrado para un cargo es ser designado.",
          },
          q19: {
            question: '¿Qué significa "indócil"?',
            options: ["Que no se deja domar ni controlar", "Que nació y creció en otro país", "Que se enferma con frecuencia", "Que no soporta quedarse solo en casa"],
            explanation: "Indócil es lo contrario de dócil: quien no se deja domar ni controlar. El prefijo in- niega la palabra dócil.",
          },
          q20: {
            question: '¿Qué significa "esotérico"?',
            options: ["Que solo unos pocos comprenden", "Que viene de un país extranjero", "Que provoca miedo en la gente", "Que fue escrito hace muchos siglos"],
            explanation: "Esotérico es lo que solo entiende un grupo pequeño de iniciados. Venir de otro país es ser extranjero, y dar miedo es ser aterrador.",
          },
          q21: {
            question: '¿Qué significa "generoso"?',
            options: ["Que gasta sin pensar en el mañana", "Que da y ayuda de buena gana", "Que conversa y sonríe con todo el mundo", "A quien le gusta recibir regalos"],
            explanation: "Generoso es quien da y ayuda de buena gana. Gastar sin pensar en el mañana es ser derrochador, y que te gusten los regalos no es dar.",
          },
          q22: {
            question: '¿Qué significa "veloz"?',
            options: ["Lento", "Pesado", "Rápido", "Fuerte"],
            explanation: "Veloz quiere decir rápido, como en la palabra velocidad. Lento es lo contrario.",
          },
          q23: {
            question: '¿Qué significa "sincero"?',
            options: ["Que confía en todo el mundo", "Que es educado", "Que habla más de lo que escucha", "Que dice la verdad"],
            explanation: "Sincero es quien dice la verdad, sin fingir. Confiar en todos o ser educado no es lo mismo.",
          },
          q24: {
            question: '¿Qué significa "enorme"?',
            options: ["Muy grande", "Muy pequeño", "Muy liviano", "Muy viejo"],
            explanation: "Enorme quiere decir muy grande. Muy pequeño es lo contrario.",
          },
          q25: {
            question: '¿Qué significa "valiente"?',
            options: ["Que le gustan las aventuras y los viajes", "Que enfrenta el peligro", "Que habla muy fuerte", "Que se confunde con facilidad"],
            explanation: "Valiente es quien enfrenta el peligro, aunque tenga miedo. Que te gusten las aventuras o hablar fuerte no es lo mismo que tener valor.",
          },
          q26: {
            question: '¿Qué significa "frágil"?',
            options: ["Que está hecho de vidrio", "Que pesa más de lo que parece", "Que se rompe fácilmente", "Que cuesta poco dinero"],
            explanation: "Frágil es lo que se rompe fácilmente. El vidrio es frágil, pero la palabra vale para cualquier material que se rompa con facilidad.",
          },
          q27: {
            question: '¿Qué significa "raro"?',
            options: ["Muy conocido", "De gran valor", "De otra época", "Poco común"],
            explanation: "Raro es lo poco común, lo que aparece pocas veces. Algo raro puede tener valor, pero eso no es lo que significa la palabra.",
          },
          q28: {
            question: '¿Qué significa "humilde"?',
            options: ["Que obedece sin cuestionar nada", "Que no se cree superior a los demás", "Que tiene vergüenza de hablar en público", "Que evita cualquier tipo de esfuerzo"],
            explanation: "Humilde es quien no se cree superior a los demás. Obedecer sin cuestionar y tener vergüenza de hablar en público son otras cosas.",
          },
          q29: {
            question: '¿Qué significa "cauteloso"?',
            options: ["Que le teme a casi todo", "Que planea cada detalle con anticipación", "Que actúa con cuidado y evita riesgos", "Que tarda y aplaza todo lo que puede"],
            explanation: "Cauteloso es quien actúa con cuidado para evitar riesgos. Tenerle miedo a todo ya es exagerar, y aplazar las cosas es otra cosa: es procrastinar.",
          },
          q30: {
            question: '¿Qué significa "ingenuo"?',
            options: ["Que es bondadoso con todo el mundo", "Que cree todo con facilidad", "Que resuelve cualquier problema con astucia", "Que trata mal a los demás"],
            explanation: "Ingenuo es quien se cree todo con facilidad, sin desconfiar. Ser bondadoso con todos no es lo mismo.",
          },
          q31: {
            question: '¿Qué significa "escéptico"?',
            options: ["Que duda y exige pruebas", "Que critica todo lo que ve", "Que espera lo mejor y confía en el futuro", "Que nunca cambia de idea"],
            explanation: "Escéptico es quien duda y solo cree ante pruebas. Criticar todo es ser crítico, y esperar lo mejor es ser optimista.",
          },
          q32: {
            question: '¿Qué significa "ambiguo"?',
            options: ["Que usa palabras difíciles de entender", "Que afirma algo que no es verdad", "Que se extiende más de lo necesario", "Que puede tener más de un sentido"],
            explanation: "Ambiguo es lo que puede tener más de un sentido, como una frase que se entiende de dos maneras. Usar palabras difíciles o extenderse demasiado son otros problemas.",
          },
          q33: {
            question: '¿Qué significa "obsoleto"?',
            options: ["Moderno", "Roto", "Anticuado", "Carísimo"],
            explanation: "Obsoleto es lo que quedó anticuado y ya no se usa, como la máquina de escribir. Moderno es lo contrario.",
          },
          q34: {
            question: '¿Qué significa "conciso"?',
            options: ["Simple y fácil de leer", "Confuso y difícil de seguir", "Formal y lleno de ceremonia", "Breve y directo al punto"],
            explanation: "Conciso es lo breve y directo al punto. Un texto puede ser fácil de leer y aun así largo, pero el conciso siempre es corto.",
          },
          q35: {
            question: '¿Qué significa "hostil"?',
            options: ["Amigable", "Agresivo", "Indiferente", "Tímido"],
            explanation: "Hostil es quien actúa de forma agresiva, como un enemigo. Amigable es lo contrario.",
          },
          q36: {
            question: '¿Qué significa "arduo"?',
            options: ["Fácil", "Demorado", "Difícil", "Peligroso"],
            explanation: "Arduo es lo difícil, lo que exige esfuerzo, como un trabajo arduo. Demorado no es lo mismo: una tarea puede ser larga y fácil.",
          },
          q37: {
            question: '¿Qué significa "sereno"?',
            options: ["Tranquilo", "Agitado", "Triste", "Bullicioso"],
            explanation: "Sereno es quien está tranquilo y en calma. Agitado es lo contrario.",
          },
          q38: {
            question: '¿Qué significa "nocivo"?',
            options: ["Perjudicial", "Ruidoso", "Amargo", "Inútil"],
            explanation: "Nocivo es lo que hace daño, lo perjudicial, como el tabaco para la salud. No tiene que ver con el ruido, el sabor ni la utilidad.",
          },
        },
        matrix: {
          q1: {
            question: "¿Qué número completa la secuencia: 1, 3, 6, 11, 18, 29, __?",
            options: ["40", "42", "39", "47"],
            explanation: "Las diferencias entre los números son los primos: +2, +3, +5, +7, +11. La siguiente es +13, y 29 + 13 = 42.",
          },
          q2: {
            question: "¿Qué número completa la secuencia: 3, 6, 12, 24, __?",
            options: ["30", "36", "42", "48"],
            explanation: "Cada número es el doble del anterior. 24 × 2 = 48.",
          },
          q3: {
            question: "¿Qué número completa la secuencia: 1, 3, 6, 10, __?",
            options: ["13", "15", "16", "18"],
            explanation: "En cada paso se suma uno más: +2, +3, +4. Ahora viene +5, y 10 + 5 = 15.",
          },
          q4: {
            question: "¿Qué número completa el patrón: 2, 6, 3, 9, 6, 18, __?",
            options: ["12", "9", "15", "21"],
            explanation: "Las operaciones se alternan: ×3, −3, ×3, −3, ×3. Ahora viene −3, y 18 − 3 = 15.",
          },
          q5: {
            question: "¿Qué número completa la secuencia: 2, 6, 12, 20, __?",
            options: ["26", "28", "30", "32"],
            explanation: "Las diferencias crecen de 2 en 2: +4, +6, +8. Ahora viene +10, y 20 + 10 = 30.",
          },
          q6: {
            question: "¿Qué número completa el patrón: 1, 4, 13, 40, __?",
            options: ["80", "120", "121", "160"],
            explanation: "Cada número es el anterior por 3, más 1: 1 × 3 + 1 = 4, 4 × 3 + 1 = 13. Entonces 40 × 3 + 1 = 121.",
          },
          q7: {
            question: "¿Qué número completa la secuencia: 5, 10, 20, 35, __?",
            options: ["45", "50", "55", "60"],
            explanation: "Las diferencias crecen de 5 en 5: +5, +10, +15. Ahora viene +20, y 35 + 20 = 55.",
          },
          q8: {
            question: "Completa la secuencia: 1, 1, 2, 4, 7, 13, __",
            options: ["20", "22", "24", "26"],
            explanation: "Desde el cuarto número, cada uno es la suma de los tres anteriores: 1 + 2 + 4 = 7, 2 + 4 + 7 = 13. Entonces 4 + 7 + 13 = 24.",
          },
          q9: {
            question: "Completa la secuencia: 1, 8, 27, 64, __",
            options: ["96", "100", "128", "125"],
            explanation: "Son los cubos: 1 × 1 × 1, 2 × 2 × 2, 3 × 3 × 3, 4 × 4 × 4. El siguiente es 5 × 5 × 5 = 125.",
          },
          q10: {
            question: "¿Qué número completa la secuencia: 13, 21, 34, 55, __?",
            options: ["76", "84", "89", "91"],
            explanation: "Cada número es la suma de los dos anteriores: 13 + 21 = 34, 21 + 34 = 55. Entonces 34 + 55 = 89.",
          },
          q11: {
            question: "¿Qué número completa la secuencia: 3, 4, 8, 17, 33, __?",
            options: ["49", "58", "66", "54"],
            explanation: "Las diferencias son los cuadrados: +1, +4, +9, +16. Ahora viene +25, y 33 + 25 = 58.",
          },
          q12: {
            question: "¿Qué número completa la secuencia: 8, 11, 15, 20, 26, __?",
            options: ["31", "32", "33", "35"],
            explanation: "Las diferencias crecen de 1 en 1: +3, +4, +5, +6. Ahora viene +7, y 26 + 7 = 33.",
          },
          q13: {
            question: "Completa la secuencia: 1, 4, 16, 64, __",
            options: ["256", "128", "192", "320"],
            explanation: "Cada número es el anterior por 4. 64 × 4 = 256.",
          },
          q14: {
            question: "¿Qué número completa el patrón: 2, 5, 10, 17, 26, __?",
            options: ["35", "36", "37", "39"],
            explanation: "Cada número es un cuadrado más 1: 1 + 1, 4 + 1, 9 + 1, 16 + 1, 25 + 1. El siguiente es 36 + 1 = 37.",
          },
          q15: {
            question: "Completa la secuencia: 3, 6, 9, 12, __",
            options: ["15", "18", "21", "24"],
            explanation: "En cada paso se suma 3. 12 + 3 = 15.",
          },
          q16: {
            question: "¿Qué número completa el patrón: 1, 1, 2, 3, 5, __?",
            options: ["8", "7", "9", "6"],
            explanation: "Cada número es la suma de los dos anteriores: 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5. Entonces 3 + 5 = 8.",
          },
          q17: {
            question: "Completa la secuencia: 2, 4, 8, 16, __",
            options: ["32", "20", "24", "40"],
            explanation: "Cada número es el doble del anterior. 16 × 2 = 32.",
          },
          q18: {
            question: "Completa la secuencia: 1, 2, 3, 4, __",
            options: ["5", "6", "7", "8"],
            explanation: "En cada paso se suma 1. 4 + 1 = 5.",
          },
          q19: {
            question: "Completa la secuencia: 4, 8, 12, 16, __",
            options: ["20", "24", "18", "32"],
            explanation: "En cada paso se suma 4. 16 + 4 = 20.",
          },
          q20: {
            question: "¿Qué número completa la secuencia: 2, 5, 8, 11, __?",
            options: ["14", "12", "13", "15"],
            explanation: "En cada paso se suma 3. 11 + 3 = 14.",
          },
          q21: {
            question: "¿Qué número completa la secuencia: 30, 25, 20, 15, __?",
            options: ["5", "10", "12", "14"],
            explanation: "En cada paso se resta 5. 15 − 5 = 10.",
          },
          q22: {
            question: "¿Qué número completa la secuencia: 80, 40, 20, 10, __?",
            options: ["0", "2", "5", "8"],
            explanation: "Cada número es la mitad del anterior. 10 ÷ 2 = 5.",
          },
          q23: {
            question: "¿Qué número completa la secuencia: 1, 10, 100, 1000, __?",
            options: ["1900", "2000", "11000", "10000"],
            explanation: "Cada número es el anterior por 10. 1000 × 10 = 10000.",
          },
          q24: {
            question: "¿Qué número completa la secuencia: 1, 3, 5, 7, 9, __?",
            options: ["11", "10", "12", "13"],
            explanation: "Son los números impares: en cada paso se suma 2. 9 + 2 = 11.",
          },
          q25: {
            question: "¿Qué número completa la secuencia: 2, 7, 2, 7, 2, __?",
            options: ["2", "5", "7", "9"],
            explanation: "Los números 2 y 7 se turnan. Después de un 2 viene un 7.",
          },
          q26: {
            question: "¿Qué número completa la secuencia: 1, 1, 2, 2, 3, 3, 4, __?",
            options: ["3", "4", "5", "6"],
            explanation: "Cada número aparece dos veces seguidas. El 4 apareció una sola vez, así que viene otro 4.",
          },
          q27: {
            question: "¿Qué número completa la secuencia: 7, 14, 21, 28, __?",
            options: ["35", "30", "32", "42"],
            explanation: "En cada paso se suma 7, como en la tabla del 7. 28 + 7 = 35.",
          },
          q28: {
            question: "¿Qué número completa la secuencia: 2, 6, 18, 54, __?",
            options: ["108", "144", "150", "162"],
            explanation: "Cada número es el anterior por 3. 54 × 3 = 162.",
          },
          q29: {
            question: "¿Qué número completa la secuencia: 3, 5, 10, 12, 24, __?",
            options: ["26", "28", "36", "48"],
            explanation: "Las operaciones se alternan: +2, ×2, +2, ×2. Ahora viene +2, y 24 + 2 = 26.",
          },
          q30: {
            question: "¿Qué número completa la secuencia: 2, 50, 4, 40, 6, 30, 8, __?",
            options: ["10", "20", "25", "28"],
            explanation: "Son dos secuencias intercaladas: 2, 4, 6, 8 sube de 2 en 2, y 50, 40, 30 baja de 10 en 10. Le toca a la segunda, así que 30 − 10 = 20.",
          },
          q31: {
            question: "¿Qué número completa la secuencia: 50, 49, 47, 44, 40, __?",
            options: ["30", "34", "35", "36"],
            explanation: "En cada paso se resta uno más: −1, −2, −3, −4. Ahora viene −5, y 40 − 5 = 35.",
          },
          q32: {
            question: "¿Qué número completa la secuencia: 1, 2, 6, 24, __?",
            options: ["48", "72", "96", "120"],
            explanation: "En cada paso, el multiplicador aumenta en 1: ×2, ×3, ×4. Ahora viene ×5, y 24 × 5 = 120.",
          },
          q33: {
            question: "¿Qué número completa la secuencia: 2, 3, 5, 7, 11, 13, __?",
            options: ["14", "15", "16", "17"],
            explanation: "Son los números primos, que solo son divisibles por 1 y por sí mismos. Después del 13, el siguiente primo es 17.",
          },
          q34: {
            question: "¿Qué número completa la secuencia: 1, 3, 7, 15, 31, __?",
            options: ["63", "62", "64", "47"],
            explanation: "Cada número es el doble del anterior, más 1: 1 × 2 + 1 = 3, 3 × 2 + 1 = 7. Entonces 31 × 2 + 1 = 63.",
          },
          q35: {
            question: "¿Qué número completa la secuencia: 5, 9, 8, 12, 11, 15, __?",
            options: ["12", "13", "14", "16"],
            explanation: "Las operaciones se alternan: +4, −1, +4, −1, +4. Ahora viene −1, y 15 − 1 = 14.",
          },
          q36: {
            question: "¿Qué número completa la secuencia: 4, 9, 25, 49, 121, __?",
            options: ["144", "169", "196", "225"],
            explanation: "Son los cuadrados de los números primos: 2², 3², 5², 7², 11². El siguiente primo es 13, y 13² = 169.",
          },
        },
        comprehension: {
          q1: {
            question: "¿Por qué es importante lavarse las manos antes de comer?",
            options: ["Para no pasar gérmenes de las manos a la boca", "Para mostrar respeto a quien preparó la comida", "Para quitar el olor a condimento de las manos", "Para mantener la piel de las manos suave y bonita"],
            explanation: "Las manos recogen gérmenes de todo lo que tocan, y esos gérmenes llegan a la boca junto con la comida. Lavarlas antes de comer ayuda a evitar enfermedades.",
          },
          q2: {
            question: "¿Por qué debemos ahorrar agua?",
            options: ["Porque el agua estancada en las tuberías se echa a perder", "Porque el agua apta para el consumo es limitada", "Para que el agua salga del grifo con más presión", "Porque el agua que usamos nunca vuelve a la naturaleza"],
            explanation: "El agua apta para beber es limitada y tiene que alcanzar para todos. El agua usada vuelve a la naturaleza por el ciclo del agua, pero no vuelve lista para el consumo.",
          },
          q3: {
            question: "¿Por qué es importante estudiar?",
            options: ["Para aprender y ampliar nuestras capacidades", "Para que las escuelas no se queden sin alumnos", "Para mantener la mente ocupada y lejos de problemas", "Para demostrar a los demás que somos capaces"],
            explanation: "Estudiar sirve para aprender y ganar capacidades nuevas, que valen para toda la vida. Mantener la mente ocupada o demostrar algo a los demás no es el objetivo.",
          },
          q4: {
            question: "¿Por qué debemos respetar las leyes?",
            options: ["Para que haya orden y seguridad en la vida en sociedad", "Porque las leyes siempre reflejan lo que es justo", "Porque quienes escribieron las leyes saben más que nosotros", "Para preservar la tradición jurídica de nuestro país"],
            explanation: "Las leyes organizan la convivencia: con reglas que valen para todos, hay orden y seguridad. Esto vale aunque no toda ley sea justa.",
          },
          q5: {
            question: "¿Por qué es importante hacer ejercicio?",
            options: ["Para mantener el cuerpo y la mente sanos", "Para poder comer de todo sin engordar", "Para cansar el cuerpo y dormir más temprano", "Para tener la apariencia que la moda valora"],
            explanation: "El ejercicio le hace bien al cuerpo y a la mente: fortalece el corazón y los músculos y mejora el ánimo. Comer de todo sin engordar o seguir la moda no es el objetivo.",
          },
          q6: {
            question: "¿Por qué debemos preservar el medio ambiente?",
            options: ["Para que las ciudades dejen de crecer y extenderse", "Porque dependemos de él para vivir, hoy y en el futuro", "Para que el país tenga buena imagen en el exterior", "Para que el clima del planeta vuelva a ser como era antes"],
            explanation: "Del medio ambiente sacamos el agua, el aire y la comida que necesitamos para vivir, hoy y en el futuro. Los otros motivos son secundarios o no son resultados que la preservación logre.",
          },
          q7: {
            question: "¿Por qué es importante dormir bien?",
            options: ["Para que el cuerpo y la mente se recuperen del cansancio", "Para gastar menos electricidad durante la noche", "Para soñar y entender lo que el inconsciente quiere decir", "Para no molestar a quienes viven con nosotros"],
            explanation: "Al dormir, el cuerpo y la mente se recuperan del cansancio del día. Sin sueño empeoran la atención, la memoria y la salud.",
          },
          q8: {
            question: "¿Por qué debemos respetar las diferencias entre las personas?",
            options: ["Porque nadie vale menos por ser distinto a nosotros", "Porque quien es distinto a nosotros suele tener razón", "Porque las diferencias desaparecen cuando se respetan", "Para que no nos acusen de tener prejuicios"],
            explanation: "Ser distinto no hace que nadie valga menos: todos merecen el mismo respeto. Ser distinto no le da la razón a nadie, y las diferencias no desaparecen por respetarlas.",
          },
          q9: {
            question: "¿Por qué es importante desarrollar el pensamiento crítico?",
            options: ["Para evaluar una información antes de aceptarla", "Para tener siempre una opinión distinta a la mayoría", "Para memorizar más contenido en menos tiempo", "Para defender nuestras opiniones sin tener que cambiarlas"],
            explanation: "Pensar críticamente es evaluar una información, de dónde viene y si tiene sentido, antes de aceptarla. Eso incluye cambiar de opinión ante buenas razones.",
          },
          q10: {
            question: "¿Por qué es importante la diversidad cultural?",
            options: ["Porque garantiza que las tradiciones nunca cambien", "Porque culturas distintas dan ideas y soluciones nuevas", "Porque facilita la venta de productos en otros países", "Porque pueblos de distintas culturas nunca chocan entre sí"],
            explanation: "Las distintas culturas ven los problemas de maneras distintas, y esa mezcla genera ideas y soluciones nuevas. La diversidad no congela las tradiciones ni impide los conflictos.",
          },
          q11: {
            question: "¿Por qué es importante desarrollar la empatía?",
            options: ["Para entender lo que siente el otro y tratarlo mejor", "Para convencer a la gente con más facilidad", "Para cargar con los problemas ajenos como si fueran nuestros", "Para que nos recuerden como alguien amable y agradable"],
            explanation: "Con empatía entendemos lo que siente el otro y podemos tratarlo mejor. La empatía no es cargar con los problemas ajenos ni una técnica para convencer.",
          },
          q12: {
            question: "¿Por qué es fundamental la educación para la sociedad?",
            options: ["Porque ocupa a los niños mientras los padres trabajan", "Porque forma personas que piensan y mejoran la sociedad", "Porque sin títulos las empresas no sabrían a quién contratar", "Porque así el país sube en los rankings internacionales"],
            explanation: "La educación forma personas capaces de pensar por sí mismas y de mejorar la sociedad en que viven. Los otros motivos son secundarios.",
          },
          q13: {
            question: "¿Por qué debemos reciclar residuos?",
            options: ["Para que menos basura acabe en vertederos y ríos", "Para que la basura de la casa deje de oler mal", "Para que el municipio cobre una tasa de basura menor", "Para dar ejemplo de conciencia ambiental a los vecinos"],
            explanation: "Al reciclar, el material vuelve a usarse, así que menos basura termina en vertederos y ríos, donde contamina el ambiente. Los otros efectos no son el motivo.",
          },
          q14: {
            question: "¿Por qué es importante el sueño?",
            options: ["Porque el cuerpo se repara y la memoria se fija al dormir", "Porque la noche es demasiado oscura para hacer cualquier cosa", "Para que los días no se nos hagan tan largos", "Porque pasamos cerca de un tercio de nuestra vida durmiendo"],
            explanation: "Mientras dormimos, el cuerpo se repara y el cerebro fija lo que aprendimos. Pasar un tercio de la vida durmiendo es un hecho, pero no explica por qué el sueño importa.",
          },
          q15: {
            question: "¿Por qué es importante ahorrar agua?",
            options: ["Para que no falte agua en las épocas de sequía", "Porque el agua del grifo cuesta más cada año", "Para que el nivel del mar no siga subiendo", "Para que las lluvias vuelvan a caer con regularidad"],
            explanation: "Ahorrar agua hoy ayuda a que haya agua en las épocas de sequía, cuando falta. Ahorrar no cambia el nivel del mar ni hace llover.",
          },
          q16: {
            question: "¿Por qué debemos hacer ejercicio físico?",
            options: ["Para fortalecer el corazón, los músculos y los huesos", "Para tener un motivo para salir de casa el fin de semana", "Para que el médico no nos regañe en la consulta", "Para ganar medallas y trofeos en competencias"],
            explanation: "El ejercicio fortalece el corazón, los músculos y los huesos, lo que protege la salud. Las medallas o los paseos pueden venir con él, pero no son el motivo.",
          },
          q17: {
            question: "¿Por qué son importantes los insectos para el medio ambiente?",
            options: ["Porque polinizan y son alimento de muchos animales", "Porque regulan la temperatura y el régimen de lluvias", "Porque alejan a los animales grandes de los cultivos", "Porque sirven de modelo para la ingeniería y la robótica"],
            explanation: "Los insectos polinizan muchas plantas, incluidas las que nos dan alimento, y son comida de muchos animales. Sin ellos, muchas plantas no darían fruto y muchos animales se quedarían sin comida.",
          },
          q18: {
            question: "¿Por qué necesitan las plantas la luz solar?",
            options: ["Porque usan la luz para fabricar su propio alimento", "Para calentarse y no congelarse en las noches frías", "Para absorber por las hojas el agua que necesitan", "Para que las flores tengan colores más vivos"],
            explanation: "Las plantas usan la luz del sol para fabricar su propio alimento, en la fotosíntesis. El agua la absorben sobre todo por las raíces.",
          },
          q19: {
            question: "¿Por qué debemos separar la basura reciclable?",
            options: ["Para que esos materiales puedan reaprovecharse", "Para que el camión de la basura pase con menos frecuencia", "Para que las bolsas de basura pesen menos", "Para que el municipio sepa cuánto consume cada casa"],
            explanation: "Separado, el material reciclable no se mezcla con la basura común y puede reaprovecharse. Mezclado, se ensucia y termina en el vertedero.",
          },
          q20: {
            question: "¿Por qué es importante respetar las diferencias entre las personas?",
            options: ["Para que personas distintas puedan convivir en paz", "Para que todos terminen pensando de la misma forma", "Para parecer una persona moderna y bien informada", "Porque discrepar de alguien es siempre de mala educación"],
            explanation: "Respetar las diferencias permite que personas que piensan y viven de maneras distintas convivan en paz. Respetar no es hacer que todos piensen igual.",
          },
          q21: {
            question: "¿Por qué debemos mirar a ambos lados antes de cruzar la calle?",
            options: ["Porque es una regla", "Para ver si viene algún vehículo", "Para dar el ejemplo a quienes están cerca", "Para elegir el mejor punto para cruzar"],
            explanation: "Miramos a ambos lados para ver si viene un auto, una moto o una bicicleta y no ser atropellados. Por eso existe la regla.",
          },
          q22: {
            question: "¿Por qué guardamos los alimentos perecederos en el refrigerador?",
            options: ["Para que tengan más sabor", "Para que ocupen menos espacio en la cocina", "Para que tarden más en echarse a perder", "Porque es la costumbre en la mayoría de las casas"],
            explanation: "El frío hace más lento el crecimiento de los microbios que echan a perder la comida, así que dura más. El refrigerador no mejora el sabor ni ahorra espacio.",
          },
          q23: {
            question: "¿Por qué es útil hacer una lista antes de ir al supermercado?",
            options: ["Para no olvidar lo que hay que comprar", "Para recibir un descuento en caja por llevar la lista", "Para que el supermercado reponga los productos que faltan", "Para que el supermercado entregue la compra en casa"],
            explanation: "Con la lista no olvidas lo que necesitas y no tienes que volver al supermercado. El supermercado no da descuentos ni repone productos por tu lista.",
          },
          q24: {
            question: "¿Por qué usamos cinturón de seguridad en el auto?",
            options: ["Para poder manejar a mayor velocidad", "Porque el auto no arranca si el cinturón no está abrochado", "Porque el asiento resulta más cómodo", "Para reducir lesiones en caso de accidente"],
            explanation: "En un choque, el cinturón sujeta el cuerpo al asiento y reduce las lesiones. No sirve para ir más rápido, y el auto arranca sin él.",
          },
          q25: {
            question: "¿Por qué es importante llegar a tiempo a un compromiso?",
            options: ["Para parecer una persona importante", "Para respetar el tiempo de los demás", "Para poder irse más temprano del compromiso", "Porque el reloj determina lo que hacemos"],
            explanation: "Llegar a tiempo muestra respeto por quienes esperan. Cuando llegamos tarde, los demás pierden tiempo por nuestra culpa.",
          },
          q26: {
            question: "¿Por qué conviene guardar el recibo después de una compra?",
            options: ["Para guardarlo como recuerdo de la compra", "Porque la tienda exige que todo cliente lo guarde", "Para poder cambiar el producto si hay un problema", "Para mostrarles a los amigos lo que compramos"],
            explanation: "El recibo demuestra que compraste el producto en esa tienda, y es lo que se pide para cambiar un producto con defectos. Por eso conviene guardarlo.",
          },
          q27: {
            question: "¿Por qué debemos leer las instrucciones antes de armar un mueble?",
            options: ["Para armarlo correctamente y evitar errores", "Para saber de qué madera está hecho el mueble", "Porque el manual viene dentro de la caja del producto", "Para saber cuánto costó el mueble en la tienda"],
            explanation: "Las instrucciones muestran el orden correcto para armar, lo que evita errores y piezas en el lugar equivocado. Saber la madera o el precio no ayuda a armarlo.",
          },
          q28: {
            question: "¿Por qué debemos pedir disculpas cuando nos equivocamos?",
            options: ["Para terminar pronto una conversación incómoda", "Para pasarle la culpa del error a la otra persona", "Para parecer bien educado y recibir elogios", "Para asumir lo que hicimos y cuidar la relación"],
            explanation: "Pedir disculpas es asumir el propio error y mostrar que la otra persona importa, lo que cuida la relación. No sirve para pasar la culpa a otro ni solo para recibir elogios.",
          },
          q29: {
            question: "¿Por qué deben cumplirse las promesas?",
            options: ["Porque cumplir promesas vuelve más inteligente a la gente", "Porque la confianza entre las personas depende de ello", "Porque es lo que los padres enseñan desde pequeños", "Porque quien no cumple lo prometido termina en la cárcel"],
            explanation: "Quien cumple lo que promete se gana la confianza de los demás, y la convivencia depende de esa confianza. Nadie va a la cárcel por romper una promesa común.",
          },
          q30: {
            question: "¿Por qué el trabajo en equipo suele lograr más que el trabajo individual?",
            options: ["Porque combina habilidades distintas y reparte el esfuerzo", "Porque en grupo nadie tiene que esforzarse de verdad", "Porque en grupo todos piensan exactamente de la misma manera", "Porque en grupo cada uno hace solo la parte que le gusta"],
            explanation: "En equipo, cada persona aporta una habilidad distinta y el esfuerzo se reparte, así que el grupo logra más. Funciona justamente porque no todos piensan igual.",
          },
        },
        patterns: {
          p1: {
            explanation: "El fondo alterna rayitas horizontales y verticales, siempre con la misma separación. La pieza correcta continúa ese patrón sin romper el dibujo.",
          },
          p2: {
            explanation: "El fondo es una trama cruzada en diagonal, fina y regular. La pieza correcta tiene las mismas líneas, con el mismo grosor y la misma separación.",
          },
          p3: {
            explanation: "El fondo es una cuadrícula negra con cuadraditos blancos que lo cubre todo. La pieza correcta continúa la cuadrícula entera, sin partes vacías ni rayas.",
          },
          p4: {
            explanation: "El fondo es una cuadrícula de puntos negros en filas y columnas regulares. La pieza correcta continúa los puntos con el mismo tamaño y separación.",
          },
          p5: {
            explanation: "El fondo repite la misma estrella de cuatro puntas, en filas y columnas con la misma separación. La pieza correcta continúa esa repetición.",
          },
          p6: {
            explanation: "El fondo tiene rayas negras horizontales, todas del mismo grosor y a la misma distancia. La pieza correcta continúa esas rayas sin cambiar el grosor.",
          },
          p7: {
            explanation: "El hueco está donde la franja vertical de la derecha cruza la franja horizontal de abajo. Por eso la pieza correcta muestra una cruz con las dos franjas.",
          },
          p8: {
            explanation: "El hueco está donde la franja vertical doble cruza la franja horizontal doble. Por eso la pieza correcta tiene dos franjas verticales y dos horizontales que se cruzan.",
          },
          p9: {
            explanation: "Las rayas blancas son cada vez más finas de izquierda a derecha. A la altura del hueco ya son muy finas, y la pieza correcta continúa las que se ven arriba y abajo de él.",
          },
          p10: {
            explanation: "Las cuñas negras nacen finas a la izquierda y se ensanchan hacia la derecha. La pieza correcta continúa cada cuña desde donde llega al hueco, cada vez más ancha hacia la derecha.",
          },
          p11: {
            explanation: "Donde dos abanicos de líneas se cruzan, el área del cruce es negra. El hueco cubre el cruce del abanico que baja a la derecha con el abanico de abajo, así que la pieza correcta tiene ese cuadrilátero negro, con líneas del mismo grosor que las demás.",
          },
          p12: {
            explanation: "En la mitad de abajo del dibujo, las franjas gruesas verticales se separan en el medio; en la mitad de la derecha, las líneas horizontales dobles se acercan en el medio. La pieza correcta junta las dos cosas.",
          },
          p13: {
            explanation: "Las tres figuras son la misma flor de lis, del mismo tamaño. La que falta es igual a ellas.",
          },
          p14: {
            explanation: "Las tres figuras son el mismo rectángulo con una cruz negra. La que falta es igual a ellas, con el mismo tamaño y forma.",
          },
          p15: {
            explanation: "En la columna de la izquierda el triángulo apunta a la izquierda, y en la de la derecha, a la derecha. La que falta es el triángulo negro que apunta a la derecha, del mismo tamaño.",
          },
          p16: {
            explanation: "De izquierda a derecha la figura se refleja como en un espejo, y de arriba abajo también. Por eso la que falta tiene el cuarto de círculo negro en la esquina de arriba a la izquierda.",
          },
          p17: {
            explanation: "En la columna de la derecha la franja se refleja y su esquina se vuelve recta; en la fila de abajo queda invertida de arriba abajo. La que falta es la franja de esquina recta que viene de la izquierda y sube por la derecha.",
          },
          p18: {
            explanation: "De izquierda a derecha el triángulo se refleja y pasa de negro a rayado; en la fila de abajo queda invertido de arriba abajo. Por eso la que falta es rayada, en la esquina de abajo a la derecha.",
          },
          p19: {
            explanation: "De izquierda a derecha el triángulo se refleja; en la fila de abajo queda invertido de arriba abajo y rayado. La que falta es el triángulo rayado con el ángulo recto en la esquina de arriba a la izquierda.",
          },
          p20: {
            explanation: "La columna de la izquierda tiene círculos, y la de la derecha, cuadrados; en todas las figuras la mitad de arriba es blanca y la de abajo, negra. La que falta es el cuadrado blanco arriba y negro abajo.",
          },
          p21: {
            explanation: "En la fila de arriba las figuras son rombos, y en la de abajo, cuadrados; la columna de la izquierda es rayada, y la de la derecha, negra. La que falta es el cuadrado todo negro.",
          },
          p22: {
            explanation: "La columna de la derecha cambia el rombo por la estrella de cuatro puntas, y la fila de abajo agrega un punto en el medio. La que falta es la estrella con el punto.",
          },
          p23: {
            explanation: "La fila de arriba tiene rombos, y la de abajo, cuadrados; en la columna de la derecha desaparece la cruz interior. La que falta es el cuadrado vacío.",
          },
          p24: {
            explanation: "Hacia la derecha desaparece el círculo; hacia abajo desaparece el rombo. En la que falta desaparecen los dos y queda solo el cuadrado.",
          },
          p25: {
            explanation: "El número de círculos, uno dentro de otro, es el número de la fila: uno en la primera, dos en la segunda, tres en la tercera. La que falta tiene tres círculos.",
          },
          p26: {
            explanation: "La cruz crece con cada paso hacia la derecha y con cada paso hacia abajo. La que falta es la más grande de todas, todavía con cuatro brazos.",
          },
          p27: {
            explanation: "El número de columnas de puntos sigue la columna de la figura, y el número de filas de puntos sigue su fila. En la última posición son 3 por 3, o sea, 9 puntos.",
          },
          p28: {
            explanation: "El número de rayas horizontales es el número de la columna, y el de rayas verticales es el número de la fila. La que falta tiene tres de cada una.",
          },
          p29: {
            explanation: "Con cada paso hacia la derecha o hacia abajo, la flor gana un pétalo. La que falta tiene cinco pétalos, uno más que sus vecinas.",
          },
          p30: {
            explanation: "Hacia la derecha, el brazo horizontal pierde un cuadrado en cada paso; hacia abajo, el brazo vertical también. En la última posición queda solo el cuadrado de la esquina.",
          },
          p31: {
            explanation: "En cada fila, la flecha gira un cuarto de vuelta en el sentido de las agujas del reloj de una figura a la siguiente. En la última fila apunta hacia abajo, luego a la izquierda y por último hacia arriba.",
          },
          p32: {
            explanation: "En cada fila, la T gira un octavo de vuelta (45°) en el sentido de las agujas del reloj de una figura a la siguiente. La que falta es su vecina de la izquierda girada otros 45°.",
          },
          p33: {
            explanation: "Cada fila y cada columna tienen una, dos y tres flechas, y en cada fila las flechas giran un cuarto de vuelta en el sentido de las agujas del reloj. La que falta tiene una sola flecha, que apunta en diagonal hacia abajo y a la izquierda.",
          },
          p34: {
            explanation: "En cada fila, el punto avanza un cuarto de vuelta en el sentido de las agujas del reloj alrededor del cuadrado. En la última fila pasa de la derecha a abajo y termina a la izquierda.",
          },
          p35: {
            explanation: "En cada fila, el punto avanza un cuarto de vuelta en sentido contrario a las agujas del reloj alrededor del círculo. En la última fila pasa de la parte inferior izquierda a la inferior derecha y termina en la superior derecha.",
          },
          p36: {
            explanation: "Cada fila y cada columna tienen un triángulo, una cruz y una estrella, y un marco cuadrado, uno hexagonal y uno redondo. En la última fila faltan el triángulo y el hexágono.",
          },
          p37: {
            explanation: "En cada fila, la tercera figura conserva solo las rayas que aparecen en una sola de las dos primeras; las que aparecen en las dos desaparecen. En la última fila quedan la raya de la izquierda y la diagonal que baja de izquierda a derecha.",
          },
          p38: {
            explanation: "En cada fila, la tercera figura junta todas las rayas de las dos primeras. En la última fila tiene las rayas de arriba, de la izquierda y de abajo y la diagonal que sube de izquierda a derecha.",
          },
          p39: {
            explanation: "En cada fila, la tercera figura conserva solo los puntos que aparecen en una sola de las dos primeras; los que aparecen en las dos desaparecen. En la última fila quedan el del centro y los dos de arriba.",
          },
          p40: {
            explanation: "En cada fila, la tercera figura junta los puntos de las dos primeras. En la última fila tiene el del centro, el de arriba a la derecha y el de abajo a la izquierda.",
          },
          p41: {
            explanation: "En cada fila el número de figuras aumenta de uno en uno, y cada fila y cada columna tienen un círculo, un cuadrado y un rombo. La que falta tiene cuatro círculos.",
          },
          p42: {
            explanation: "En cada columna el número de triángulos aumenta de uno en uno hacia abajo, y cada fila y cada columna tienen triángulos vacíos, con punto y negros. La que falta tiene tres triángulos con un punto en el medio.",
          },
          p43: {
            explanation: "Cada fila y cada columna tienen un hexágono, un cuadrado y un rombo, y una figura rayada, una vacía y una negra. La que falta es el cuadrado rayado.",
          },
          p44: {
            explanation: "En cada fila el número de flechas aumenta de uno en uno, y de una fila a la otra las flechas giran un cuarto de vuelta en el sentido de las agujas del reloj. La que falta tiene tres flechas que apuntan hacia arriba y a la izquierda, como las otras de su fila.",
          },
          p45: {
            explanation: "En cada fila el número de círculos aumenta de uno en uno, y cada fila y cada columna tienen círculos negros, vacíos y con punto. La que falta tiene cuatro círculos vacíos.",
          },
          p46: {
            explanation: "Cada fila y cada columna tienen rombos, cuadrados y triángulos, y figuras con punto, vacías y negras. La que falta tiene dos rombos vacíos.",
          },
          p47: {
            explanation: "En cada fila la flecha gira un cuarto de vuelta en el sentido de las agujas del reloj, y cada fila y cada columna tienen una flecha rayada, una negra y una vacía. La que falta es rayada y apunta hacia arriba y a la izquierda.",
          },
          p48: {
            explanation: "En cada fila la flecha gira un cuarto de vuelta en el sentido de las agujas del reloj, y cada fila y cada columna tienen un marco redondo, uno hexagonal y uno cuadrado. La que falta tiene marco redondo y la flecha apuntando a la izquierda.",
          },
          p49: {
            explanation: "En cada fila, la tercera figura conserva solo los puntos que aparecen en una sola de las dos primeras, y cada fila y cada columna tienen un marco de cada tipo. La que falta tiene marco cuadrado y los dos puntos de la derecha.",
          },
          p50: {
            explanation: "En cada fila el punto avanza un cuarto de vuelta en el sentido de las agujas del reloj alrededor del marco, y cada fila y cada columna tienen un marco cuadrado, uno redondo y uno en rombo. La que falta tiene marco redondo y el punto a la derecha.",
          },
          p51: {
            explanation: "En cada fila el número de flechas aumenta de uno en uno, y giran un cuarto de vuelta en sentido contrario a las agujas del reloj. La que falta tiene tres flechas que apuntan a la izquierda.",
          },
          p52: {
            explanation: "Cada fila y cada columna tienen una flecha, una T y un círculo sin una porción, y una figura rayada, una negra y una vacía. En cada fila las figuras giran un cuarto de vuelta en el sentido de las agujas del reloj, así que la que falta es la flecha negra que apunta hacia arriba y a la derecha.",
          },
          p53: {
            explanation: "En cada fila, la tercera figura junta los puntos de las dos primeras, y cada fila y cada columna tienen un marco de cada tipo. La que falta tiene marco redondo y los puntos del centro, de arriba a la derecha y de abajo a la izquierda.",
          },
          p54: {
            explanation: "En cada fila la T gira un octavo de vuelta (45°) en el sentido de las agujas del reloj, y cada fila y cada columna tienen una T negra, una vacía y una rayada. La que falta es la T vacía, en posición normal, con la barra arriba.",
          },
        },
      },
    },
    notFound: {
      title: "Página no encontrada",
      message: "Esta pantalla no existe.",
    },
  },
};
