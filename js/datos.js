/* ==========================================================================
   DATOS DEL SITIO — Estudio Jurídico Barrenechea
   Edite este archivo para cambiar servicios, equipo, sedes, reseñas y pasos.
   No hace falta tocar el HTML ni el CSS.
   ========================================================================== */

window.DATOS = {

  /* ---------- Datos del estudio ---------- */
  estudio: {
    nombre: "Estudio Jurídico Barrenechea",
    ciudad: "Lima, Perú",
    // WhatsApp del estudio: solo dígitos, con el 51 de Perú delante y sin espacios.
    whatsapp: "51997424554",
    telefono: "997 424 554",
    mensajeBase: "Hola, quisiera consultar sobre un caso con Barrenechea Abogados."
  },

  /* ---------- Servicios (7) + la tarjeta "Aún no lo sé" ----------
     corto: nombre breve que se usa en las etiquetas del banner
     imagen: archivo dentro de assets/img/                                   */
  servicios: [
    {
      id: "penal", corto: "Penal", titulo: "Defensa penal",
      resumen: "Le acompañamos desde la primera detencion, citación o denuncia hasta el final del proceso, cuidando sus derechos en cada etapa.",
      temas: ["Denuncias e investigaciones", "Audiencias y juicio oral", "Medidas cautelares"],
      imagen: "srv-penal.jpg",
      alt: "Mazo de juez sobre una mesa de madera, junto a un documento que se firma"
    },
    {
      id: "civil", corto: "Civil", titulo: "Derecho civil",
      resumen: "Contratos, propiedad, herencias y obligaciones, con documentos claros y bien respaldados.",
      temas: ["Contratos y obligaciones", "Herencias y sucesiones", "Propiedad y posesión"],
      imagen: "srv-civil.jpg",
      alt: "Una persona firma un contrato con una pluma"
    },
    {
      id: "familia", corto: "Familia", titulo: "Derecho de familia",
      resumen: "Orientación cercana en los asuntos que más importan: alimentos, tenencia, visitas y separación.",
      temas: ["Alimentos y tenencia", "Régimen de visitas", "Divorcio y separación"],
      imagen: "srv-familia.jpg",
      alt: "Figuras de papel de una familia junto a un mazo de juez"
    },
    {
      id: "conciliacion", corto: "Conciliación", titulo: "Conciliación",
      resumen: "Resolvemos conflictos dialogando: un acuerdo justo, más rápido y sin el desgaste de un juicio, cuando el caso lo permite.",
      temas: ["Acuerdos familiares", "Deudas y alquileres", "Actas por escrito"],
      imagen: "srv-conciliacion.jpg",
      alt: "Dos personas se dan la mano en una oficina luminosa"
    },
    {
      id: "laboral", corto: "Laboral", titulo: "Derecho laboral",
      resumen: "Asesoramos a trabajadores y empleadores para que cada relación laboral se resuelva con claridad.",
      temas: ["Despidos y beneficios", "Contratos y liquidaciones", "Procesos laborales"],
      imagen: "srv-laboral.jpg",
      alt: "Estatuilla de la justicia sobre un escritorio mientras un abogado revisa documentos"
    },
    {
      id: "corporativo", corto: "Corporativo", titulo: "Derecho corporativo",
      resumen: "Apoyo legal para empresas y emprendedores: constituir, contratar y resolver conflictos.",
      temas: ["Constitución de empresas", "Contratos comerciales", "Asesoría societaria"],
      imagen: "srv-comercial.jpg",
      alt: "Puerto con grúas y contenedores, símbolo del comercio"
    },
    {
      id: "administrativo", corto: "Administrativo", titulo: "Derecho administrativo",
      resumen: "Reclamos y procedimientos ante entidades públicas, con recursos bien sustentados.",
      temas: ["Recursos y reclamos", "Procedimientos sancionadores", "Trámites ante el Estado"],
      imagen: "srv-administrativo.jpg",
      alt: "Libros de leyes y un mazo junto a un birrete"
    }
  ],

  /* Tarjeta "Aún no lo sé": va como una casilla más de los servicios */
  servicioDuda: {
    titulo: "Aún no lo sé",
    resumen: "¿No sabe qué área corresponde a su situación? Cuéntenos qué ocurrió y le orientamos.",
    texto: "Si no sabe qué área corresponde a su situación, no se preocupe. Cuéntenos qué ocurrió con sus propias palabras y le indicamos qué tipo de abogado necesita y cuáles son sus opciones.",
    mensaje: "Hola, aún no sé qué tipo de abogado necesito. ¿Me pueden orientar?"
  },

  /* ---------- Equipo ----------
     Para agregar a alguien: copie su foto en la carpeta /equipo con el formato
     "Nombre Apellidos (cargo).png", recórtela a assets/img/ y agregue un bloque aquí.
     foto: ruta de la imagen optimizada (assets/img/...). Si es null, se muestra un monograma.
     fotos: (opcional) lista de { archivo, alt } para el carrusel de fotos de la persona.
     rol:  "Abogado principal", "Abogado" o "Asistente legal"
     Los campos formacion, experiencia y colegiatura son opcionales: aparecen en el
     pop-up solo si se completan (ejemplos: "Universidad ...", "15 años de ejercicio",
     "CAL N.° 00000"). No los complete con datos sin confirmar.                       */
  equipo: [
    {
      nombre: "Héctor Teófilo Barrenechea Rosales",
      corto: "Héctor",
      rol: "Abogado principal",
      cargo: "Dirección del estudio",
      foto: "equipo-hector.jpg",
      // Carrusel de fotos (computador y ventana emergente del celular). Las fotos originales están en /equipo;
      // aquí van las versiones recortadas en assets/img/ (4:5, sin el logo de fondo). Si hay una sola o ninguna, no hay carrusel.
      fotos: [
        { archivo: "equipo-hector.jpg",   alt: "Retrato del abogado Héctor Teófilo Barrenechea Rosales" },
        { archivo: "equipo-hector-2.jpg", alt: "El abogado Héctor Teófilo Barrenechea Rosales en su escritorio, con su biblioteca jurídica detrás" },
        { archivo: "equipo-hector-3.jpg", alt: "El abogado Héctor Teófilo Barrenechea Rosales frente a su computadora" },
        { archivo: "equipo-hector-4.jpg", alt: "El abogado Héctor Teófilo Barrenechea Rosales trabajando en su oficina" }
      ],
      descripcion: "Abogado principal del estudio. Atiende de forma directa a sus clientes y define la estrategia de cada caso, con dedicación, claridad y un trato humano, para que siempre sepan en qué punto está su proceso.",
      // Texto breve para la tarjeta del celular
      resumen: "Atiende de forma directa a sus clientes y define la estrategia de cada caso, con claridad y un trato humano.",
      // Descripción completa (computador y ventana emergente)
      descripcionLarga: [
        "Héctor Teófilo Barrenechea Rosales es el abogado principal del estudio. Atiende de forma directa a quienes confían en Barrenechea Abogados y define la estrategia de cada caso, desde la primera conversación hasta el final del proceso.",
        "Su forma de trabajar es simple: escuchar primero, explicar con claridad y proponer el camino que más le conviene a cada persona, ya sea el diálogo y la conciliación o una defensa firme cuando el caso lo exige.",
        "Todo lo que usted le cuente se maneja con reserva absoluta."
      ],
      trabajo: [
        { titulo: "Le escucha primero", icono: "mensaje", texto: "Se toma el tiempo de entender qué ocurrió y qué necesita usted, antes de proponer nada." },
        { titulo: "Le explica con claridad", icono: "buscar", texto: "Le cuenta, en palabras sencillas, en qué punto está su caso y cuáles son sus opciones." },
        { titulo: "Define la mejor vía", icono: "balanza", texto: "Conciliación cuando conviene, defensa firme cuando hace falta, siempre con reserva absoluta." }
      ],
      especialidades: ["Civil", "Penal", "Familia", "Tributario", "Inmobiliario", "Laboral", "Corporativo", "Administrativo", "Notarial", "Registral", "Conciliación", "Constitucional"],
      formacion: null,
      experiencia: null,
      colegiatura: null
    }
  ],

  /* Las sedes (locales) están en js/sedes.js */

  /* ---------- Reseñas ----------
     Solo reseñas REALES, con permiso del cliente. Formato:
     { nombre: "Nombre A.", caso: "Derecho laboral", estrellas: 5, texto: "...", foto: "assets/img/cliente-1.jpg" }
     "foto" es opcional (solo con permiso del cliente); sin foto se muestran sus iniciales.
     Mientras esté vacío, la sección muestra las reseñas de EJEMPLO (resenasEjemplo), cada una
     con la etiqueta "Reseña de ejemplo". En cuanto agregue una real, los ejemplos desaparecen. */
  resenas: [],

  /* Ejemplos para ver el diseño: solo se muestran al abrir la página con ?demo al final
     de la dirección, y llevan la etiqueta "Ejemplo". Nunca se muestran al público. */
  resenasEjemplo: [
    { nombre: "Carolina M.", caso: "Derecho de familia", estrellas: 5, texto: "Llegué muy angustiada. Me escucharon con paciencia y me explicaron cada paso con calma, sin palabras complicadas." },
    { nombre: "Marco T.", caso: "Derecho civil", estrellas: 5, texto: "Necesitaba una orientación confiable sobre un contrato. Me atendieron con puntualidad y me dijeron con claridad cuáles eran mis opciones." },
    { nombre: "Rodrigo S.", caso: "Derecho corporativo", estrellas: 5, texto: "Nos asesoran con los contratos de nuestra empresa. Responden con rapidez y hablan claro, sin enredarnos." },
    { nombre: "Lucía P.", caso: "Conciliación", estrellas: 5, texto: "Pudimos llegar a un acuerdo sin tanto desgaste. En todo momento nos trataron con respeto, a mí y a la otra parte." },
    { nombre: "Jorge A.", caso: "Defensa penal", estrellas: 5, texto: "En un momento de mucho miedo me sentí acompañado. Me mantuvieron informado en cada etapa del proceso." },
    { nombre: "Patricia R.", caso: "Derecho laboral", estrellas: 4, texto: "Me explicaron mis derechos de forma sencilla y me dijeron con honestidad qué se podía hacer y qué no." },
    { nombre: "Víctor H.", caso: "Derecho administrativo", estrellas: 5, texto: "Tenía un trámite que parecía interminable. Me orientaron paso a paso y respondieron todas mis dudas." },
    { nombre: "Rosa C.", caso: "Derecho de familia", estrellas: 5, texto: "Me trataron con mucha calidez. Sentí que mi caso importaba y que no era un expediente más." },
    { nombre: "Diego F.", caso: "Derecho civil", estrellas: 5, texto: "Siempre contestaron mis mensajes y me avisaron de cada novedad. Da tranquilidad saber en qué punto está uno." },
    { nombre: "Mónica L.", caso: "Conciliación", estrellas: 5, texto: "Me propusieron conciliar antes de ir a un juicio largo. Explicaron las ventajas y la decisión fue mía." },
    { nombre: "Andrés V.", caso: "Derecho laboral", estrellas: 5, texto: "Un trato cercano y profesional. Me dieron una explicación clara de mi situación desde la primera reunión." },
    { nombre: "Elena G.", caso: "Defensa penal", estrellas: 5, texto: "Me atendieron con discreción y mucho respeto. Mi familia y yo agradecemos la reserva con la que manejaron todo." },
    { nombre: "Fernando Q.", caso: "Derecho corporativo", estrellas: 4, texto: "Nos ayudaron a ordenar los documentos de nuestro negocio. Explican bien y no complican las cosas." },
    { nombre: "Silvia N.", caso: "Derecho de familia", estrellas: 5, texto: "Me hicieron sentir segura y escuchada. Cada duda que tuve fue respondida con paciencia." },
    { nombre: "Raúl B.", caso: "Derecho administrativo", estrellas: 5, texto: "Me orientaron con un reclamo ante una entidad. Fueron ordenados, claros y puntuales en sus respuestas." },
    { nombre: "Gabriela D.", caso: "Derecho civil", estrellas: 5, texto: "Me explicaron el procedimiento sin tecnicismos y me dijeron qué documentos necesitaba. Todo fue muy ordenado." },
    { nombre: "Luis E.", caso: "Conciliación", estrellas: 5, texto: "Nos ayudaron a conversar y a encontrar un punto medio. Se agradece que primero busquen el diálogo." },
    { nombre: "Teresa O.", caso: "Derecho laboral", estrellas: 5, texto: "Me atendieron un sábado por la mañana, cuando más lo necesitaba. Se nota el compromiso con el cliente." },
    { nombre: "Pedro J.", caso: "Defensa penal", estrellas: 5, texto: "Desde la primera llamada me dieron tranquilidad. Me dijeron con franqueza qué esperar y cómo íbamos a trabajar." },
    { nombre: "Natalia K.", caso: "Derecho de familia", estrellas: 5, texto: "Un trato humano en un tema delicado. Me explicaron mis opciones y respetaron mis tiempos para decidir." }
  ],

  /* ---------- Cómo trabajamos ---------- */
  pasos: [
    { titulo: "Nos cuenta su caso",            icono: "mensaje", texto: "Escríbanos por WhatsApp o use el formulario. Con unas pocas líneas basta para empezar." },
    { titulo: "Lo escuchamos y evaluamos",     icono: "buscar",  texto: "Revisamos su situación y le explicamos, en palabras claras, qué opciones tiene." },
    { titulo: "Definimos la mejor vía",        icono: "balanza", texto: "Conciliación cuando conviene, defensa firme cuando hace falta. Usted decide con información." },
    { titulo: "Le acompañamos hasta el final", icono: "escudo",  texto: "Lo mantenemos informado en cada etapa del proceso, sin que tenga que perseguirnos." }
  ],

  /* ---------- Guardado, sin mostrar por ahora ----------
     Quiénes somos, misión, visión, valores y preguntas frecuentes se quitaron de la
     página a pedido del cliente (2026-12-21). Los textos se conservan por si se
     quieren volver a usar. */
  mision: "Defender y asesorar a nuestros clientes con integridad, cercanía y rigor profesional. Queremos que cada persona que llegue a nuestro estudio se sienta escuchada, entienda su situación y tenga a su lado un equipo que busca la mejor solución posible, ya sea por la vía del diálogo y la conciliación o por la defensa decidida de sus derechos.",
  vision: "Ser reconocidos en Lima como un estudio jurídico de confianza, cercano y respetado por la calidad de su trabajo y por el trato humano a sus clientes. Queremos que quienes pasen por nuestras oficinas nos recuerden porque se sintieron acompañados y bien defendidos.",
  valores: [
    { titulo: "Integridad", texto: "Actuamos con honestidad y transparencia. Le decimos la verdad sobre su caso, aun cuando no sea lo que esperaba escuchar." },
    { titulo: "Cercanía", texto: "Escuchamos primero. Tratamos cada caso como lo que es: algo importante en la vida de una persona." },
    { titulo: "Compromiso", texto: "Defendemos cada asunto con dedicación y entrega, sin importar su tamaño." },
    { titulo: "Claridad", texto: "Explicamos con palabras sencillas, sin tecnicismos innecesarios, para que usted siempre entienda en qué punto está su caso." },
    { titulo: "Confidencialidad", texto: "Lo que usted nos confía se queda con nosotros. El secreto profesional es una responsabilidad que cuidamos siempre." },
    { titulo: "Diálogo", texto: "Cuando conviene, buscamos primero el acuerdo y la conciliación. Cuando hace falta, defendemos con firmeza." }
  ],
  preguntas: [
    { q: "¿Qué debo llevar o enviar en la primera consulta?", a: "Lo que tenga a la mano: DNI, citaciones, notificaciones, denuncias, contratos o cualquier documento relacionado con su caso. Si todavía no tiene nada, no se preocupe: cuéntenos qué ocurrió y le indicamos qué reunir." },
    { q: "Un familiar fue detenido o citado. ¿Qué hago?", a: "Mantenga la calma, no declare ni firme documentos sin la presencia de un abogado y escríbanos cuanto antes por WhatsApp con los datos básicos. Le indicaremos los pasos a seguir." },
    { q: "¿Lo que les cuente es confidencial?", a: "Sí. El secreto profesional es una obligación de todo abogado. Lo que usted nos comparta se trata con total reserva." },
    { q: "¿Qué es la conciliación y cuándo conviene?", a: "Es una vía para resolver un conflicto dialogando, con ayuda de un conciliador, sin llegar a juicio. Suele ser más rápida y menos desgastante, y conviene cuando ambas partes están dispuestas a llegar a un acuerdo." },
    { q: "¿Cuánto cuesta una consulta o un proceso?", a: "Depende del tipo de caso y de su complejidad. Cuéntenos su situación y le damos una orientación clara antes de empezar." }
  ]
};
