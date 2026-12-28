export function formatearSegundos(segundos){
    const minutos = Math.floor(segundos / 60)
    const segundosFormateados = (segundos % 60).toFixed(3).padStart(6,'0')

    return minutos + ':' + segundosFormateados;
}