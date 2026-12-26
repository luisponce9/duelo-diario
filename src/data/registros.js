export const registros = [
    // Caso 1: Ambos jugaron y completaron (se comparan sus valores)
    { 
        id: 'R01', 
        fecha: '2026-12-25', 
        usuarioId: 'U01', 
        juegoId: 'J01', 
        valor: 4, 
        completado: true 
    },
    { 
        id: 'R02', 
        fecha: '2026-12-25', 
        usuarioId: 'U02', 
        juegoId: 'J01', 
        valor: 5, 
        completado: true 
    },
  
    // Caso 2: Uno completó y el otro perdió
    { 
        id: 'R03', 
        fecha: '2026-12-25', 
        usuarioId: 'U01', 
        juegoId: 'J02', 
        valor: 6, 
        completado: true 
    },
    { 
        id: 'R04', 
        fecha: '2026-12-25', 
        usuarioId: 'U02', 
        juegoId: 'J02', 
        valor: 6, 
        completado: true 
    },
  
    // Caso 3: Solo un jugador cargó su resultado todavía
    { 
        id: 'R05', 
        fecha: '2026-12-25', 
        usuarioId: 'U01', 
        juegoId: 'J03', 
        valor: 295, 
        completado: true 
    },
  
    // Caso 4: Registro de otro día (sirve para probar que el filtro de "hoy" funcione)
    { 
        id: 'R06', 
        fecha: '2026-12-24', 
        usuarioId: 'U01', 
        juegoId: 'J01', 
        valor: 3, 
        completado: true 
    },
  ];