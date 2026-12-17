/* ==========================================================================
   DATOS DEL SITIO — Estudio Jurídico Barrenechea
   Edite este archivo para cambiar servicios, equipo, valores y preguntas.
   No hace falta tocar el HTML ni el CSS.
   ========================================================================== */

window.DATOS = {

  /* ---------- Datos del estudio ---------- */
  estudio: {
    nombre: "Estudio Jurídico Barrenechea",
    ciudad: "Lima, Perú",
    // PENDIENTE: completar el número de WhatsApp.
    // El cliente dictó "997 45 54" (solo 7 dígitos; un celular peruano tiene 9).
    // Cuando tenga los 9 dígitos, escríbalos aquí con el 51 delante y sin espacios.
    // Ejemplo con el formato correcto: "51997455412"
    // Mientras tenga letras, los botones abren WhatsApp para elegir el contacto.
    whatsapp: "519974554XX",
    mensajeBase: "Hola, quisiera consultar sobre un caso con Barrenechea Abogados."
  },

  /* ---------- Servicios (4 por fila en computador) ----------
     imagen: archivo dentro de assets/img/                                   */
  servicios: [
    {
      id: "penal", corto: "Penal", titulo: "Defensa penal",
      resumen: "Le acompañamos desde la primera citación o denuncia hasta el final del proceso, cuidando sus derechos en cada etapa.",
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
      id: "tributario", corto: "Tributario", titulo: "Derecho tributario",
      resumen: "Orientación ante la SUNAT y otras entidades: fiscalizaciones, reclamos y deudas tributarias.",
      temas: ["Fiscalizaciones", "Reclamos y recursos", "Deudas tributarias"],
      imagen: "srv-tributario.jpg",
      alt: "Balanza dorada de la justicia"
    },
    {
      id: "inmobiliario", corto: "Inmobiliario", titulo: "Derecho inmobiliario",
      resumen: "Compra, venta y alquiler de inmuebles con seguridad jurídica, y defensa de su propiedad.",
      temas: ["Compraventa de inmuebles", "Alquileres y desalojos", "Saneamiento de propiedad"],
      imagen: "srv-inmobiliario.jpg",
      alt: "Apretón de manos para cerrar un acuerdo, junto a una estatuilla de la justicia"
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
    },
    {
      id: "notarial", corto: "Notarial", titulo: "Derecho notarial",
      resumen: "Poderes, escrituras y otros actos notariales preparados correctamente desde el inicio.",
      temas: ["Poderes y escrituras", "Testamentos y sucesiones", "Actos notariales"],
      imagen: "srv-notarial.jpg",
      alt: "Documento con sello de cera y mazo de juez"
    },
    {
      id: "registral", corto: "Registral", titulo: "Derecho registral",
      resumen: "Inscripciones y correcciones en Registros Públicos para que sus derechos queden protegidos.",
      temas: ["Inscripción de propiedad", "Rectificación de partidas", "Revisión de títulos"],
      imagen: "srv-registral.jpg",
      alt: "Biblioteca jurídica de madera con libros de leyes"
    },
    {
      id: "constitucional", corto: "Constitucional", titulo: "Derecho constitucional",
      resumen: "Defensa de sus derechos fundamentales frente a abusos o decisiones arbitrarias.",
      temas: ["Amparo", "Hábeas corpus", "Hábeas data"],
      imagen: "srv-constitucional.jpg",
      alt: "Fachada de un edificio de justicia vista desde abajo"
    }
  ],

  /* Tarjeta final de servicios, para quien no sabe qué área necesita */
  servicioDuda: {
    titulo: "Aún no lo sé",
    texto: "Si no sabe qué área corresponde a su situación, no se preocupe. Cuéntenos qué ocurrió y le orientamos.",
    mensaje: "Hola, aún no sé qué tipo de abogado necesito. ¿Me pueden orientar?"
  },

  /* ---------- Equipo ----------
     Para agregar a alguien: copie su foto en la carpeta /equipo con el formato
     "Nombre Apellidos (cargo).png", recórtela a assets/img/ y agregue un bloque aquí.
     foto: ruta de la imagen optimizada (assets/img/...). Si es null, se muestra un monograma.
     rol:  "Abogado principal", "Abogado" o "Asistente legal"                            */
  equipo: [
    {
      nombre: "Héctor Teófilo Barrenechea Rosales",
      corto: "Héctor",
      rol: "Abogado principal",
      cargo: "Dirección del estudio",
      foto: "equipo-hector.jpg",
      descripcion: "Abogado principal del estudio. Atiende de forma directa a sus clientes y define la estrategia de cada caso, con dedicación, claridad y un trato humano, para que siempre sepan en qué punto está su proceso.",
      especialidades: ["Civil", "Penal", "Familia", "Tributario", "Inmobiliario", "Laboral", "Corporativo", "Administrativo", "Notarial", "Registral", "Conciliación", "Constitucional"]
    }
    // Ejemplo de asistente legal (descomente y complete):
    // {
    //   nombre: "Nombre Apellido", corto: "Nombre", rol: "Asistente legal", cargo: "Asistencia legal",
    //   foto: "equipo-nombre.jpg",
    //   descripcion: "Apoya al equipo en la preparación de escritos, el seguimiento de expedientes y la atención a los clientes.",
    //   especialidades: []
    // }
  ],

  /* ---------- Misión y visión ---------- */
  mision: "Defender y asesorar a nuestros clientes con integridad, cercanía y rigor profesional. Queremos que cada persona que llegue a nuestro estudio se sienta escuchada, entienda su situación y tenga a su lado un equipo que busca la mejor solución posible, ya sea por la vía del diálogo y la conciliación o por la defensa decidida de sus derechos.",
  vision: "Ser reconocidos en Lima como un estudio jurídico de confianza, cercano y respetado por la calidad de su trabajo y por el trato humano a sus clientes. Queremos que quienes pasen por nuestras oficinas nos recuerden porque se sintieron acompañados y bien defendidos.",

  /* ---------- Valores (PROPUESTOS: reemplace por los reales del estudio) ---------- */
  valores: [
    { id: "integridad",       titulo: "Integridad",       icono: "escudo",   texto: "Actuamos con honestidad y transparencia. Le decimos la verdad sobre su caso, aun cuando no sea lo que esperaba escuchar." },
    { id: "cercania",         titulo: "Cercanía",         icono: "corazon",  texto: "Escuchamos primero. Tratamos cada caso como lo que es: algo importante en la vida de una persona." },
    { id: "compromiso",       titulo: "Compromiso",       icono: "balanza",  texto: "Defendemos cada asunto con dedicación y entrega, sin importar su tamaño." },
    { id: "claridad",         titulo: "Claridad",         icono: "ojo",      texto: "Explicamos con palabras sencillas, sin tecnicismos innecesarios, para que usted siempre entienda en qué punto está su caso." },
    { id: "confidencialidad", titulo: "Confidencialidad", icono: "candado",  texto: "Lo que usted nos confía se queda con nosotros. El secreto profesional es una responsabilidad que cuidamos siempre." },
    { id: "dialogo",          titulo: "Diálogo",          icono: "personas", texto: "Cuando conviene, buscamos primero el acuerdo y la conciliación. Cuando hace falta, defendemos con firmeza." }
  ],

  /* ---------- Cómo trabajamos ---------- */
  pasos: [
    { titulo: "Nos cuenta su caso",            icono: "mensaje", texto: "Escríbanos por WhatsApp o use el formulario. Con unas pocas líneas basta para empezar." },
    { titulo: "Lo escuchamos y evaluamos",     icono: "buscar",  texto: "Revisamos su situación y le explicamos, en palabras claras, qué opciones tiene." },
    { titulo: "Definimos la mejor vía",        icono: "balanza", texto: "Conciliación cuando conviene, defensa firme cuando hace falta. Usted decide con información." },
    { titulo: "Le acompañamos hasta el final", icono: "escudo",  texto: "Lo mantenemos informado en cada etapa del proceso, sin que tenga que perseguirnos." }
  ],

  /* ---------- Preguntas frecuentes (carrusel) ---------- */
  preguntas: [
    {
      q: "¿Qué debo llevar o enviar en la primera consulta?",
      a: "Lo que tenga a la mano: DNI, citaciones, notificaciones, denuncias, contratos o cualquier documento relacionado con su caso. Si todavía no tiene nada, no se preocupe: cuéntenos qué ocurrió y le indicamos qué reunir."
    },
    {
      q: "Un familiar fue detenido o citado. ¿Qué hago?",
      a: "Mantenga la calma, no declare ni firme documentos sin la presencia de un abogado y escríbanos cuanto antes por WhatsApp con los datos básicos. Le indicaremos los pasos a seguir."
    },
    {
      q: "¿Lo que les cuente es confidencial?",
      a: "Sí. El secreto profesional es una obligación de todo abogado. Lo que usted nos comparta se trata con total reserva."
    },
    {
      q: "¿Qué es la conciliación y cuándo conviene?",
      a: "Es una vía para resolver un conflicto dialogando, con ayuda de un conciliador, sin llegar a juicio. Suele ser más rápida y menos desgastante, y conviene cuando ambas partes están dispuestas a llegar a un acuerdo. Evaluamos con usted si es el mejor camino."
    },
    {
      q: "¿Cuánto cuesta una consulta o un proceso?",
      a: "Depende del tipo de caso y de su complejidad. Cuéntenos su situación y le damos una orientación clara antes de empezar."
    }
  ]
};
