import { Button, Container, Row, Col, Table, Modal, Form } from "react-bootstrap"
import { useState, useContext, useEffect } from "react";

import { juegos } from '../data/juegos';
import { usuarios } from '../data/usuarios'

import { RegistrosContext } from "../context/RegistrosContext";

import { evaluarGanador } from '../assets/js/ranking'
import { extraerValor } from "../assets/js/extraerValor";
import { formatearSegundos } from "../assets/js/formatearSegundos";
import { obtenerComienzoSesion, obtenerEstadoBloqueoJuego } from "../assets/js/sesionDiaria"

import CardJuego from "../components/CardJuego";

const Home = () => {
    const [juegoSeleccionado, setJuegoSeleccionado] = useState(null)
    const [usuarioId, setUsuarioId] = useState(usuarios[0].id)
    const [textoPegado, setTextoPegado] = useState('')

    const { registros, guardarRegistro } = useContext(RegistrosContext)

    const [reloj, setReloj] = useState(new Date())

    useEffect(() => {
        const idReloj = setInterval(() => {
            setReloj(new Date())
        }, 1000)

        return (() => {
            clearInterval(idReloj)
        })
    }, [])

    const abrirModal = (juego) => {
        setJuegoSeleccionado(juego)
        setTextoPegado('')
    }

    const guardar = (e) => {
        e.preventDefault()
        if (!resultadoDetectado) return

        const nuevoRegistro = {
            id: `R-${Date.now()}`,
            fecha: fechaSesion,
            usuarioId,
            juegoId: juegoSeleccionado.id,
            valor: resultadoDetectado.valor,
            completado: resultadoDetectado.completado,
            raw: textoPegado
        }

        guardarRegistro(nuevoRegistro)
        cerrarModal()
    }

    const cerrarModal = () => {
        setJuegoSeleccionado(null)
    }

    const resultadoDetectado = juegoSeleccionado ?
        extraerValor(juegoSeleccionado.id, textoPegado)
        : null;

    const comienzoSesion = obtenerComienzoSesion(reloj)
    const fechaSesion = comienzoSesion.toLocaleDateString('en-CA')
    const registrosHoy = registros.filter((r) => r.fecha === fechaSesion)

    const puntajeTotal = {}
    usuarios.forEach((u) => {
        puntajeTotal[u.id] = 0
    })

    juegos.forEach((juego) => {
        const regLuis = registrosHoy.find((r) => r.juegoId === juego.id && r.usuarioId === usuarios[0].id)
        const regMartina = registrosHoy.find((r) => r.juegoId === juego.id && r.usuarioId === usuarios[1].id)

        if (regLuis && regMartina) {
            const ganadorId = evaluarGanador(regLuis, regMartina, juego.criterio)
            if (puntajeTotal[ganadorId] !== undefined) {
                puntajeTotal[ganadorId] += 1
            }
        }
    })

    return (
        <Container className="my-3">
            <h2 className="text-center my-3">Jueguitos</h2>

            <Row> {/*Cards con la data de cada juego y los botones para abrir y cargar resultados a la pag*/}
                <Col xs={12} lg={8}>
                    <Row xs={1} sm={2}>
                        {juegos.map((juego) => {
                            const estadoTiempo = obtenerEstadoBloqueoJuego(reloj, comienzoSesion, juego.horaReinicio)

                            const registrosDelJuego = registrosHoy.filter((r) => r.juegoId == juego.id)

                            return(
                            <Col key={juego.id}>
                                <CardJuego 
                                juego={juego} 
                                cargarResultado={abrirModal} 
                                tiempoRestante={estadoTiempo.textoTiempo} 
                                estado_bloqueo={registrosDelJuego.length >= usuarios.length || estadoTiempo.bloqueado}/>
                            </Col>)
                        })}
                    </Row>
                </Col>

                <Col xs={12} lg={4}> {/*Tabla ranking*/}

                    <h2 className="text-center my-3">Ranking de hoy</h2>

                    <Table responsive bordered size="sm">
                        <thead>
                            <tr>
                                <th>Juegos</th>
                                {usuarios.map((usuario) => (
                                    <th key={usuario.id} className="text-center">
                                        {usuario.nombre}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {juegos.map((juego) => {
                                const regLuis = registrosHoy.find((r) => r.juegoId === juego.id && r.usuarioId === usuarios[0].id)
                                const regMartina = registrosHoy.find((r) => r.juegoId === juego.id && r.usuarioId === usuarios[1].id)

                                const ganadorId = regLuis && regMartina ? evaluarGanador(regLuis, regMartina, juego.criterio) : null;

                                return (
                                    <tr key={juego.id}>
                                        <td>
                                            {juego.nombre}
                                        </td>
                                        {usuarios.map((usuario) => {
                                            const reg = registrosHoy.find((r) => r.juegoId === juego.id && r.usuarioId === usuario.id)

                                            let claseCelda = 'text-center';
                                            if (ganadorId === usuario.id) {
                                                claseCelda += ' table-success fw-bold';
                                            } else if (ganadorId === 'empate') {
                                                claseCelda += ' table-warning';
                                            }

                                            let textoCelda = '-';
                                            if (reg) {
                                                textoCelda = reg.completado
                                                    ? juego.unidad == 'seg'
                                                        ? formatearSegundos(reg.valor) : reg.valor
                                                    : 'X';
                                            }
                                            return (
                                                <td key={usuario.id} className={claseCelda}>
                                                    {textoCelda}
                                                </td>
                                            )
                                        })}
                                    </tr>
                                )
                            })}
                        </tbody>

                        <tfoot className="table-group-divider fw-bold">
                            <tr>
                                <td>Total</td>
                                {usuarios.map((usuario) => (
                                    <td key={usuario.id} className="text-center">
                                        {puntajeTotal[usuario.id]}
                                    </td>
                                ))}
                            </tr>
                        </tfoot>
                    </Table>
                </Col>
            </Row >

    <Modal show={juegoSeleccionado !== null} onHide={cerrarModal} centered>
        <Modal.Header closeButton>
            <Modal.Title>
                Cargar {juegoSeleccionado?.nombre}
            </Modal.Title>
        </Modal.Header>

        <Form onSubmit={guardar}>
            <Modal.Body>
                <Form.Group className="mb-3">
                    <Form.Label>Jugador</Form.Label>
                    <Form.Select
                        value={usuarioId}
                        onChange={(e) => setUsuarioId(e.target.value)}>
                        {usuarios.map((u) => (
                            <option key={u.id} value={u.id}>
                                {u.nombre}
                            </option>
                        ))}
                    </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Mensaje con el resultado</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={5}
                        placeholder="Wordle Español #N — X/6...."
                        value={textoPegado}
                        onChange={(e) => setTextoPegado(e.target.value)}
                    />
                </Form.Group>

                {textoPegado.trim() !== '' && (
                    <div className={`alert py-2 ${resultadoDetectado ? 'alert-success' : 'alert-danger'}`}>
                        {resultadoDetectado
                            ? resultadoDetectado.completado
                                ? `Detectado: ${resultadoDetectado.valor} ${juegoSeleccionado?.unidad}`
                                : 'Detectado: Partida perdida (X)'
                            : 'No se pudo leer el formato de este juego. Revisá que el texto esté bien y hayas entrado al juego correcto.'}
                    </div>
                )}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={cerrarModal}>
                    Cancelar
                </Button>
                <Button variant="primary" type="submit" disabled={!resultadoDetectado}>
                    Guardar
                </Button>
            </Modal.Footer>
        </Form>
    </Modal>
        </Container >
    )
}

export default Home