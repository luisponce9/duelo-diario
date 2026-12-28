export function obtenerComienzoSesion(reloj) {
    let comienzoSesion = new Date(reloj)
    comienzoSesion.setHours(2,0,0,0)

    if (reloj.getHours() < 2){
        comienzoSesion.setDate(comienzoSesion.getDate() - 1)
    }
   
    return comienzoSesion;
}

export function obtenerEstadoBloqueoJuego(reloj, comienzoSesion, horaReinicio){
    let limiteJuego = new Date(comienzoSesion)

    limiteJuego.setHours(horaReinicio, 0,0,0)

    if(limiteJuego <= comienzoSesion){
        limiteJuego.setDate(limiteJuego.getDate() + 1)
    }

    if(limiteJuego <= reloj){
        return{
            bloqueado:true,
            textoTiempo:'Bloqueado por hoy, esperando reset.'
        }
    }

    const diferenciaMs = limiteJuego-reloj
    
    const segundosTotales = Math.floor(diferenciaMs/1000)

    const horas = String(Math.floor(segundosTotales/3600)).padStart(2, '0')

    const minutos = String(Math.floor((segundosTotales%3600)/60)).padStart(2, '0')

    const segundos = String(segundosTotales%60).padStart(2, '0')
    
    const tiempo = String(horas + ':' + minutos + ':' + segundos).padStart(2,'0')

    return{
        bloqueado:false,
        textoTiempo: tiempo
    }
}
