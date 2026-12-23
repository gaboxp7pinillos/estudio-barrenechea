/* ==========================================================================
   SEDES (locales) DEL ESTUDIO
   Un bloque por local. Lo que esté en null no se muestra en la tarjeta.
   Para agregar otro local, copie el bloque y cambie los datos: aparece solo
   en la lista y en el mapa.

   Campos: nombre, direccion, distrito, horarios, telefono, imagen y
   coordenadas (latitud y longitud). Además: piso y oficina.
   ========================================================================== */

window.SEDES = [
  {
    id: "principal",
    nombre: "Local Principal",
    direccion: "Lima Norte, Avenida Carlos Izaguirre 142",
    distrito: null,             // PENDIENTE (opcional): si lo confirma, se muestra después de la dirección
    piso: "Segundo piso",
    oficina: "Oficina 203",
    horarios: null,             // PENDIENTE: por ejemplo "Lunes a viernes, 9:00 a 18:00"
    telefono: "997 424 554",
    // Foto del local: el original está en la carpeta /local; esta es la versión optimizada para la web.
    imagen: "assets/img/sede-principal.jpg",
    coordenadas: { latitud: -11.989008061201075, longitud: -77.05859246232197 }
  }
];
