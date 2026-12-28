import { createContext, useState } from "react";
import { registros as registrosIniciales } from '../data/registros';

export const RegistrosContext = createContext()

const RegistrosProvider = ({ children }) => {
    const [registros, setRegistros] = useState(registrosIniciales)

    const guardarRegistro = (nuevoRegistro) => {
        setRegistros((prev) => {
            const sinDuplicado = prev.filter(
                (r) => !(r.fecha === nuevoRegistro.fecha && r.usuarioId === nuevoRegistro.usuarioId && r.juegoId === nuevoRegistro.juegoId)
            )
            return [...sinDuplicado, nuevoRegistro]
        })
    }

    return (
        <RegistrosContext.Provider value={{ registros, guardarRegistro }}>
            {children}
        </RegistrosContext.Provider>
    );
}

export default RegistrosProvider