export function extraerValor(juegoId, texto) {
    if (!texto || !texto.trim()) return null;
  
    switch (juegoId) {
      // Wordle ES y Wordle EN ("X/6")
      case 'J01':
      case 'J02': {
        const match = texto.match(/([1-6X])\/6/i);
        if (!match) return null;
        const esDerrota = match[1].toUpperCase() === 'X';
        return {
          valor: esDerrota ? null : Number(match[1]),
          completado: !esDerrota,
        };
      }
  
      // Krillion ("Krillion #N 🦐 X")
      case 'J03': {
        const match = texto.match(/Krillion #\d+[^\n]*\n\s*(\d+)/i);
        if (!match) return null;
        return { valor: Number(match[1]), completado: true };
      }
  
      // Huedle ("⭐ X / 1000")
      case 'J04': {
        const match = texto.match(/(\d+)\s*\/\s*1000/);
        if (!match) return null;
        return { valor: Number(match[1]), completado: true };
      }
  
      // Daily Set (toma el último tiempo y lo pasa a segundos)
      case 'J05': {
        const tiempos = [...texto.matchAll(/(\d+):(\d+\.\d+)/g)];
        if (tiempos.length === 0) return null;
        const ultimo = tiempos[tiempos.length - 1];
        const segundos = Number(ultimo[1]) * 60 + Number(ultimo[2]);
        return { valor: Number(segundos.toFixed(3)), completado: true };
      }
  
      // Waffle ("#waffleN X/5")
      case 'J06': {
        const match = texto.match(/([0-5X])\/5/i);
        if (!match) return null;
        const esDerrota = match[1].toUpperCase() === 'X';
        return {
          valor: esDerrota ? null : Number(match[1]),
          completado: !esDerrota,
        };
      }
  
      // Poople ("Poople #N X/5")
      case 'J07': {
        const match = texto.match(/(\d+|X)\/5/i);
        if (!match) return null;
        const esDerrota = match[1].toUpperCase() === 'X';
        return {
          valor: esDerrota ? null : Number(match[1]),
          completado: !esDerrota,
        };
      }
  
      // Perceptle (ej: "Perceptle #N - _ (X)")
      case 'J08': {
        const match = texto.match(/\((\d+)\)/);
        if (!match) return null;
        return { valor: Number(match[1]), completado: true };
      }
  
      default:
        return null;
    }
  }