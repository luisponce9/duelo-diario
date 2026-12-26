export function evaluarGanador(reg1, reg2, criterio) {
    if (reg1.completado && !reg2.completado) return reg1.usuarioId;
    if (!reg1.completado && reg2.completado) return reg2.usuarioId;
    if (!reg1.completado && !reg2.completado) return null;
  
    if (reg1.valor === reg2.valor) return 'empate';
  
    if (criterio === 'menor') {
      return reg1.valor < reg2.valor ? reg1.usuarioId : reg2.usuarioId;
    }
  
    return reg1.valor > reg2.valor ? reg1.usuarioId : reg2.usuarioId;
  }